import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { extname } from "node:path";

const CONTENT_TYPES = { ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".svg": "image/svg+xml", ".gif": "image/gif", ".avif": "image/avif", ".pdf": "application/pdf", ".mp4": "video/mp4" };
const TARGETS = { site: ["site"], local: ["local/site"], both: ["site", "local/site"] };

const readEnv = () => {
  const env = {};
  for (const line of readFileSync(".env", "utf8").split("\n")) {
    const match = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (match) env[match[1]] = match[2].trim();
  }
  return env;
};

const [file, key, target = "both"] = process.argv.slice(2);
if (!file || !key || !TARGETS[target]) {
  console.error("Usage: node scripts/r2-upload.mjs <local-file> <key-under-site, e.g. home/hero.webp> [site|local|both]");
  process.exit(1);
}
if (!existsSync(file)) {
  console.error(`File not found: ${file}`);
  process.exit(1);
}

const env = readEnv();
for (const name of ["R2_ACCOUNT_ID", "R2_ACCESS_KEY_ID", "R2_SECRET_ACCESS_KEY", "R2_BUCKET_NAME"]) {
  if (!env[name]) {
    console.error(`Missing ${name} in .env`);
    process.exit(1);
  }
}

const contentType = CONTENT_TYPES[extname(file).toLowerCase()] ?? "application/octet-stream";
for (const prefix of TARGETS[target]) {
  const url = `https://${env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com/${env.R2_BUCKET_NAME}/${prefix}/${key}`;
  const config = `user = "${env.R2_ACCESS_KEY_ID}:${env.R2_SECRET_ACCESS_KEY}"\n`;
  const result = spawnSync("curl", ["-sS", "-f", "-K", "-", "--aws-sigv4", "aws:amz:auto:s3", "-X", "PUT", "-H", `Content-Type: ${contentType}`, "-H", "Cache-Control: public, max-age=2592000", "--data-binary", `@${file}`, url], { input: config, encoding: "utf8" });
  if (result.status !== 0) {
    console.error(`Failed ${prefix}/${key}: ${result.stderr.trim()}`);
    process.exit(1);
  }
  console.log(`Uploaded ${prefix}/${key}`);
}
