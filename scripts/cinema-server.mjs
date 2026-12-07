#!/usr/bin/env node

/**
 * Local server for the Elden Ring main runtime viewer.
 *
 * Uso:
 *   npm run cinema
 *   npm run cinema -- --no-open
 *   PORT=5173 npm run cinema
 *
 * Keep this script at <project-root>/scripts/cinema-server.mjs.
 * No external dependencies are required; this uses only Node.js built-in modules.
 */

import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(SCRIPT_DIR, "..");
const ENTRY_FILE = "mainViewer.html";
const MAIN_FILE = path.join(PROJECT_ROOT, "dist", "main.js");
const HOST = process.env.HOST || "127.0.0.1";
const PORT = Number.parseInt(process.env.PORT || "4173", 10);
const MAX_OUTPUT_BUFFER = 1024 * 1024;
const eventStreams = new Set();
let activeMain = null;
let currentRunId = 0;
let outputBuffer = "";
let lastCompletion = null;

const SHOULD_OPEN_BROWSER =
  !process.argv.includes("--no-open") && process.env.CI !== "true";

const MIME_TYPES = new Map([
  [".html", "text/html; charset=utf-8"],
  [".htm", "text/html; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".mjs", "text/javascript; charset=utf-8"],
  [".cjs", "text/javascript; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".map", "application/json; charset=utf-8"],
  [".svg", "image/svg+xml"],
  [".png", "image/png"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".gif", "image/gif"],
  [".webp", "image/webp"],
  [".ico", "image/x-icon"],
  [".txt", "text/plain; charset=utf-8"],
  [".xml", "application/xml"],
  [".wasm", "application/wasm"],
  [".woff", "font/woff"],
  [".woff2", "font/woff2"],
  [".ttf", "font/ttf"],
  [".otf", "font/otf"],
]);

// ============================================================================
// HTTP HELPERS
// ============================================================================

function sendText(response, statusCode, message) {
  response.writeHead(statusCode, {
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  });

  response.end(`${message}\n`);
}

function sendEvent(response, eventName, data) {
  if (!response.destroyed) {
    response.write(`event: ${eventName}\ndata: ${JSON.stringify(data)}\n\n`);
  }
}

function publishEvent(eventName, data) {
  for (const response of eventStreams) {
    sendEvent(response, eventName, data);
  }
}

function streamMainOutput(text, runId) {
  if (runId !== currentRunId) {
    return;
  }

  outputBuffer = (outputBuffer + text).slice(-MAX_OUTPUT_BUFFER);
  publishEvent("output", { text });
}

function startMain(response) {
  if (activeMain) {
    activeMain.kill("SIGTERM");
    activeMain = null;
  }

  const runId = ++currentRunId;
  outputBuffer = "";
  lastCompletion = null;

  let child;
  try {
    child = spawn(process.execPath, [MAIN_FILE], {
      cwd: PROJECT_ROOT,
      env: process.env,
      stdio: ["ignore", "pipe", "pipe"],
    });
  } catch (error) {
    sendText(response, 500, `Could not start the main process: ${error.message}`);
    return;
  }

  activeMain = child;
  publishEvent("started", { pid: child.pid });

  child.stdout.on("data", (chunk) => {
    streamMainOutput(chunk.toString(), runId);
  });
  child.stderr.on("data", (chunk) => {
    streamMainOutput(chunk.toString(), runId);
  });
  child.once("error", (error) => {
    if (runId === currentRunId) {
      publishEvent("run-error", { message: error.message });
    }
  });
  child.once("close", (code, signal) => {
    if (runId !== currentRunId) {
      return;
    }

    activeMain = null;
    lastCompletion = { code, signal };
    publishEvent("complete", lastCompletion);
  });

  response.writeHead(202, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  });
  response.end(JSON.stringify({ pid: child.pid }));
}

function openEventStream(request, response) {
  response.writeHead(200, {
    "Content-Type": "text/event-stream; charset=utf-8",
    "Cache-Control": "no-cache, no-transform",
    Connection: "keep-alive",
    "X-Content-Type-Options": "nosniff",
  });
  response.flushHeaders();
  eventStreams.add(response);
  sendEvent(response, "connected", {});

  if (outputBuffer) {
    sendEvent(response, "output", { text: outputBuffer });
  }
  if (activeMain) {
    sendEvent(response, "started", { pid: activeMain.pid });
  } else if (lastCompletion) {
    sendEvent(response, "complete", lastCompletion);
  }

  const keepAlive = setInterval(() => {
    if (!response.destroyed) {
      response.write(": keep-alive\n\n");
    }
  }, 20_000);

  const cleanup = () => {
    clearInterval(keepAlive);
    eventStreams.delete(response);
  };
  response.once("close", cleanup);
}

// ============================================================================
// PATH RESOLUTION
// ============================================================================

function resolveRequestPath(urlPathname) {
  let decodedPath;

  try {
    decodedPath = decodeURIComponent(urlPathname);
  } catch {
    return null;
  }

  // Resolve URLs relative to the project root.
  const relativePath = decodedPath.replace(/^\/+/, "");

  const absolutePath = path.resolve(
    PROJECT_ROOT,
    relativePath,
  );

  const pathFromRoot = path.relative(
    PROJECT_ROOT,
    absolutePath,
  );

  // Prevent directory traversal attacks.
  if (
    pathFromRoot === ".." ||
    pathFromRoot.startsWith(`..${path.sep}`) ||
    path.isAbsolute(pathFromRoot)
  ) {
    return null;
  }

  return absolutePath;
}

// ============================================================================
// REQUEST HANDLER
// ============================================================================

async function handleRequest(request, response) {
  let requestUrl;

  try {
    requestUrl = new URL(
      request.url || "/",
      `http://${HOST}:${PORT}`,
    );
  } catch {
    sendText(response, 400, "Invalid request.");
    return;
  }

  if (requestUrl.pathname === "/api/run") {
    if (request.method !== "POST") {
      response.setHeader("Allow", "POST");
      sendText(response, 405, "Method not allowed. Use POST.");
      return;
    }

    const origin = request.headers.origin;
    const isCrossSite = request.headers["sec-fetch-site"] === "cross-site";
    if (
      isCrossSite ||
      (origin && new URL(origin).host !== request.headers.host)
    ) {
      sendText(response, 403, "Cross-origin run requests are not allowed.");
      return;
    }

    startMain(response);
    return;
  }

  if (requestUrl.pathname === "/api/stream") {
    if (request.method !== "GET") {
      response.setHeader("Allow", "GET");
      sendText(response, 405, "Method not allowed. Use GET.");
      return;
    }

    openEventStream(request, response);
    return;
  }

  if (
    request.method !== "GET" &&
    request.method !== "HEAD"
  ) {
    response.setHeader("Allow", "GET, HEAD");
    sendText(response, 405, "Method not allowed. Use GET or HEAD.");
    return;
  }

  let pathname = requestUrl.pathname;

  // Default route.
  if (pathname === "/" || pathname === "") {
    pathname = `/${ENTRY_FILE}`;
  }

  const filePath = resolveRequestPath(pathname);

  if (!filePath) {
    sendText(
      response,
      403,
      "Access to the requested path is not allowed.",
    );

    return;
  }

  // Check whether the requested file exists.
  let fileInfo;

  try {
    fileInfo = await stat(filePath);
  } catch (error) {
    if (
      error &&
      (
        error.code === "ENOENT" ||
        error.code === "ENOTDIR"
      )
    ) {
      sendText(
        response,
        404,
        `File not found: ${pathname}`,
      );

      return;
    }

    console.error("Error checking file:", error);

    sendText(
      response,
      500,
      "Internal error while checking the file.",
    );

    return;
  }

  if (!fileInfo.isFile()) {
    sendText(
      response,
      404,
      "The requested path is not a file.",
    );

    return;
  }

  // Determine MIME type.
  const extension = path.extname(filePath).toLowerCase();

  const contentType =
    MIME_TYPES.get(extension) ||
    "application/octet-stream";

  response.writeHead(200, {
    "Content-Type": contentType,
    "Content-Length": fileInfo.size,
    "Cache-Control": "no-cache",
    "X-Content-Type-Options": "nosniff",
  });

  // HEAD requests return headers without the file content.
  if (request.method === "HEAD") {
    response.end();
    return;
  }

  // Stream the requested file.
  const stream = createReadStream(filePath);

  stream.on("error", (error) => {
    console.error(
      `Error streaming ${pathname}:`,
      error,
    );

    if (!response.headersSent) {
      sendText(
        response,
        500,
        "Error streaming the file.",
      );
    } else {
      response.destroy(error);
    }
  });

  stream.pipe(response);
}

// ============================================================================
// BROWSER LAUNCHER
// ============================================================================

function openBrowser(url) {
  let command;
  let args;

  if (process.platform === "win32") {
    command = "cmd";
    args = ["/c", "start", "", url];
  } else if (process.platform === "darwin") {
    command = "open";
    args = [url];
  } else {
    command = "xdg-open";
    args = [url];
  }

  try {
    const child = spawn(command, args, {
      detached: true,
      stdio: "ignore",
    });

    child.once("error", () => {
      console.warn(
        "Could not open the browser automatically. " +
        "Open the URL shown above.",
      );
    });

    child.unref();
  } catch {
    console.warn(
      "Could not open the browser automatically. " +
      "Open the URL shown above.",
    );
  }
}

// ============================================================================
// SERVER INITIALIZATION
// ============================================================================

async function startServer() {
  if (
    !Number.isInteger(PORT) ||
    PORT < 1 ||
    PORT > 65535
  ) {
    throw new Error(
      `Invalid PORT value: ${process.env.PORT}`,
    );
  }

  // Ensure mainViewer.html exists.
  const entryPath = path.join(
    PROJECT_ROOT,
    ENTRY_FILE,
  );

  try {
    const entryInfo = await stat(entryPath);

    if (!entryInfo.isFile()) {
      throw new Error(`${ENTRY_FILE} is not a file.`);
    }
  } catch {
    throw new Error(
      `Could not find ${ENTRY_FILE} at the project root: ${PROJECT_ROOT}\n` +
      `Place mainViewer.html in the root, next to package.json.`,
    );
  }

  // Create HTTP server.
  const server = createServer(
    (request, response) => {
      void handleRequest(request, response).catch(
        (error) => {
          console.error(
            "Unexpected error while processing request:",
            error,
          );

          if (!response.headersSent) {
            sendText(
              response,
              500,
              "Internal server error.",
            );
          } else {
            response.destroy(error);
          }
        },
      );
    },
  );

  // Handle server errors.
  server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
      console.error(
        `Port ${PORT} is already in use.`,
      );

      console.error(
        `Use another port, for example: PORT=5173 npm run cinema`,
      );
    } else {
      console.error(
        "HTTP server failure:",
        error,
      );
    }

    process.exitCode = 1;
  });

  // Start listening.
  server.listen(PORT, HOST, () => {
    const urlHost = HOST.includes(":")
      ? `[${HOST}]`
      : HOST;

    const url =
      `http://${urlHost}:${PORT}/${ENTRY_FILE}`;

    console.log("\n============================================");
    console.log("       ELDEN RING — MAIN CINEMA SERVER");
    console.log("============================================");
    console.log(`Project: ${PROJECT_ROOT}`);
    console.log(`Viewer: ${url}`);
    console.log("\nPress Ctrl+C to stop the server.");
    console.log("============================================\n");

    if (SHOULD_OPEN_BROWSER) {
      openBrowser(url);
    }
  });

  // Graceful shutdown.
  const shutdown = (signal) => {
    console.log(
      `\n${signal} received. Shutting down the server...`,
    );

    activeMain?.kill("SIGTERM");
    for (const stream of eventStreams) {
      stream.end();
    }
    eventStreams.clear();
    server.close((error) => {
      if (error) {
        console.error(
          "Error shutting down the server:",
          error,
        );

        process.exitCode = 1;
      }

      process.exit();
    });
  };

  process.once("SIGINT", () => shutdown("SIGINT"));
  process.once("SIGTERM", () => shutdown("SIGTERM"));
}

// ============================================================================
// ENTRY POINT
// ============================================================================

startServer().catch((error) => {
  console.error(
    "Could not start the Cinema Server:",
  );

  console.error(error.message);

  process.exitCode = 1;
});