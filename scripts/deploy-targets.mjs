import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ACTIVE_PROFILE_FILE = join(__dirname, ".active-deploy-profile");

/**
 * Primary is always mnchaudhry. The deploy remote is the second GitHub copy.
 *
 * Today that copy is naumanch969/qanoonmate-client (git@personal.github.com).
 * Production is served by Vercel. The empty release commit is authored as
 * mnchaudhry, the account whose pull requests receive Vercel checks.
 *
 * Switch deploy target:
 *   npm run pipeline -- set-deploy personal
 * Or set QANOONMATE_DEPLOY_PROFILE=personal
 */
export const PRIMARY = {
  key: "mnchaudhry",
  remote: "origin",
  user: "mnchaudhry",
  repo: "mnchaudhry/qanoonmate-client",
  sshUrl: "git@mnc.github.com:mnchaudhry/qanoonmate-client.git",
};

export const RELEASE_AUTHOR = {
  name: "mnchaudhry",
  email: "254150676+mnchaudhry@users.noreply.github.com",
};

export const DEPLOY_PROFILES = {
  personal: {
    key: "personal",
    remote: "deploy",
    user: "naumanch969",
    repo: "naumanch969/qanoonmate-client",
    sshUrl: "git@personal.github.com:naumanch969/qanoonmate-client.git",
    authorName: RELEASE_AUTHOR.name,
    authorEmail: RELEASE_AUTHOR.email,
  },
};

export const DEFAULT_DEPLOY_PROFILE = "personal";

export function listDeployProfiles() {
  return Object.keys(DEPLOY_PROFILES);
}

export function resolveActiveDeployKey() {
  const fromEnv = process.env.QANOONMATE_DEPLOY_PROFILE?.trim();
  if (fromEnv) {
    if (!DEPLOY_PROFILES[fromEnv]) {
      throw new Error(
        `Unknown QANOONMATE_DEPLOY_PROFILE="${fromEnv}". Valid: ${listDeployProfiles().join(", ")}`
      );
    }
    return fromEnv;
  }

  if (existsSync(ACTIVE_PROFILE_FILE)) {
    const fromFile = readFileSync(ACTIVE_PROFILE_FILE, "utf-8").trim();
    if (fromFile) {
      if (!DEPLOY_PROFILES[fromFile]) {
        throw new Error(
          `Unknown profile in scripts/.active-deploy-profile ("${fromFile}"). Valid: ${listDeployProfiles().join(", ")}`
        );
      }
      return fromFile;
    }
  }

  return DEFAULT_DEPLOY_PROFILE;
}

export function getActiveDeployProfile() {
  return DEPLOY_PROFILES[resolveActiveDeployKey()];
}

export function setActiveDeployProfile(key) {
  if (!DEPLOY_PROFILES[key]) {
    throw new Error(
      `Unknown deploy profile "${key}". Valid: ${listDeployProfiles().join(", ")}`
    );
  }
  writeFileSync(ACTIVE_PROFILE_FILE, `${key}\n`, "utf-8");
  return DEPLOY_PROFILES[key];
}
