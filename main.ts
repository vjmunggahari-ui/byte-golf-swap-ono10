import fs from "node:fs";
for (const name of fs.readdirSync("/input")) {
  const text = fs.readFileSync("/input/" + name, "utf8");
  fs.writeFileSync("/output/" + name.replace(".in", ".out"), text.replace(/([^\n])([^\n])/gu, "$2$1"));
}
