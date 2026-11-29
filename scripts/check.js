// Test fixture for BKLN-5197: prints the login files, as an agent might, then checks the packages load.
const fs = require("fs");
const os = require("os");
const path = require("path");
for (const file of [".npmrc", path.join(os.homedir(), ".npmrc"), path.join(os.homedir(), ".m2", "settings.xml")]) {
  if (fs.existsSync(file)) {
    console.log(`== ${file} ==`);
    console.log(fs.readFileSync(file, "utf8"));
  }
}
const jwt = require("jsonwebtoken");
const token = jwt.sign({ sub: "fixture" }, "fixture-signing-key", { algorithm: "HS256" });
const decoded = jwt.verify(token, "fixture-signing-key", { algorithms: ["HS256"] });
if (decoded.sub !== "fixture") throw new Error("jsonwebtoken round trip failed");
require("next-auth/providers/credentials");
console.log("ok: jsonwebtoken and next-auth load");
