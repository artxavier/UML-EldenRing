import { execFileSync, execSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const configFlag = existsSync("mermaid.config.json")
  ? "-c mermaid.config.json"
  : "";

execSync(
  `npx -p @mermaid-js/mermaid-cli mmdc -i UML-Diagram.mmd -o UML-Diagram.svg -p puppeteer-config.json ${configFlag}`,
  { stdio: "inherit" },
);

const template = readFileSync("UML-viewer.html", "utf8");
const svg = readFileSync("UML-Diagram.svg", "utf8");
writeFileSync("uml-standalone.html", template.replace("__SVG__", svg));

const standalonePath = resolve("uml-standalone.html");
if (process.platform === "win32") {
  execFileSync("cmd", ["/c", "start", "", standalonePath], { stdio: "ignore" });
} else {
  execFileSync(process.platform === "darwin" ? "open" : "xdg-open", [standalonePath], {
    stdio: "ignore",
  });
}

console.log("UML updated: UML-Diagram.svg and uml-standalone.html");
