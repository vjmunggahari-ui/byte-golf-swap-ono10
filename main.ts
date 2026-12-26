import fs from "node:fs";
const file = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + file, "utf8");
const answer = text.replace(/([^\n])([^\n])/gu, "$2$1");
fs.writeFileSync("/output/" + file.replace(/\.in$/, ".out"), answer);
