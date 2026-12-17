import { readFileSync, writeFileSync, unlinkSync } from "node:fs";
const page = readFileSync("build/index.html", "utf8").replaceAll(
  "./static/",
  "./build/static/",
);
writeFileSync("index.html", page);
unlinkSync("build/index.html");
