import fs from "fs";
const [name] = fs.readdirSync("/input");
let text = fs.readFileSync("/input/" + name, "utf8")
  .replace(/[^\n]+/g, (line) => [...line].reverse().join(""));
if (text && !text.endsWith("\n")) text += "\n";
fs.writeFileSync("/output/" + name.replace(".in", ".out"), text);
