#!/usr/bin/env node

import { execSync } from "node:child_process";
import process from "node:process";
import { getActiveDeployProfile, PRIMARY, resolveActiveDeployKey, setActiveDeployProfile } from "./deploy-targets.mjs";

function run(cmd, env = {}) {
  try {
    return execSync(cmd, { stdio: "pipe", encoding: "utf-8", env: { ...process.env, ...env } }).trim();
  } catch (error) {
    const stderr = error.stderr?.trim() || "";
    const stdout = error.stdout?.trim() || "";
    const message = stderr || stdout || error.message;
    throw new Error(`Command failed: ${cmd}\n${message}`);
  }
}

function getGhToken(user) {
  try {
    return run(`gh auth token --user ${user}`);
  } catch {
    throw new Error(`Could not retrieve GitHub token for account "${user}". Run: gh auth login / gh auth switch -u ${user}`);
  }
}

function ensureGhUser(user) {
  try {
    run(`gh auth switch -u ${user}`);
  } catch (error) {
    throw new Error(`Could not switch gh to "${user}". Run: gh auth login\n${error.message}`);
  }
}

function ghAs(user, ghArgs) {
  ensureGhUser(user);
  const token = getGhToken(user);
  return run(`gh ${ghArgs}`, { GH_TOKEN: token });
}

function checkCleanTree() {
  const status = run("git status --porcelain");
  if (status.length > 0) {
    throw new Error("Working tree has uncommitted changes. Commit or stash before running the pipeline.");
  }
}

function getLatestSemver() {
  const tags = run("git tag -l --sort=-v:refname")
    .split("\n")
    .map((t) => t.trim())
    .filter((t) => /^v?\d+\.\d+\.\d+$/.test(t));

  if (tags.length === 0) return "v1.0.0";
  return tags[0].startsWith("v") ? tags[0] : `v${tags[0]}`;
}

function bumpVersion(currentTag, bumpType = "patch") {
  const match = currentTag.match(/^v?(\d+)\.(\d+)\.(\d+)$/);
  if (!match) throw new Error(`Invalid semver tag: ${currentTag}`);

  let major = parseInt(match[1], 10);
  let minor = parseInt(match[2], 10);
  let patch = parseInt(match[3], 10);

  if (bumpType === "major") {
    major += 1;
    minor = 0;
    patch = 0;
  } else if (bumpType === "minor") {
    minor += 1;
    patch = 0;
  } else {
    patch += 1;
  }

  return `v${major}.${minor}.${patch}`;
}

function remoteExists(name) {
  try {
    run(`git remote get-url ${name}`);
    return true;
  } catch {
    return false;
  }
}

function getPushUrls(remoteName) {
  try {
    return run(`git remote get-url --push --all ${remoteName}`)
      .split("\n")
      .map((u) => u.trim())
      .filter(Boolean);
  } catch {
    return [];
  }
}

function ensureSinglePushUrl(remoteName, url) {
  run(`git remote set-url ${remoteName} ${url}`);
  const pushUrls = getPushUrls(remoteName);
  for (const extra of pushUrls) {
    if (extra === url) continue;
    try {
      run(`git remote set-url --delete --push ${remoteName} ${extra}`);
    } catch {
      // already removed
    }
  }
}

function ensureRemotes() {
  const deploy = getActiveDeployProfile();

  if (!remoteExists(PRIMARY.remote)) {
    run(`git remote add ${PRIMARY.remote} ${PRIMARY.sshUrl}`);
  } else {
    ensureSinglePushUrl(PRIMARY.remote, PRIMARY.sshUrl);
  }

  if (!remoteExists(deploy.remote)) {
    run(`git remote add ${deploy.remote} ${deploy.sshUrl}`);
  } else {
    ensureSinglePushUrl(deploy.remote, deploy.sshUrl);
  }
  return deploy;
}

function authorEnvForDeploy(deploy) {
  return { GIT_AUTHOR_NAME: deploy.authorName, GIT_AUTHOR_EMAIL: deploy.authorEmail, GIT_COMMITTER_NAME: deploy.authorName, GIT_COMMITTER_EMAIL: deploy.authorEmail };
}

function shortSha(refCmd) {
  try {
    return run(refCmd).split(/\s+/)[0].slice(0, 8);
  } catch {
    return "error";
  }
}

function verifySyncStatus() {
  const deploy = ensureRemotes();
  const branches = ["main", "dev"];
  const rows = [];

  for (const branch of branches) {
    let localSha = "";
    try {
      localSha = run(`git rev-parse refs/heads/${branch}`).slice(0, 8);
    } catch {
      localSha = "missing";
    }

    const primarySha = shortSha(`git ls-remote ${PRIMARY.remote} refs/heads/${branch}`);
    const deploySha = shortSha(`git ls-remote ${deploy.remote} refs/heads/${branch}`);

    const inSync = localSha === primarySha && primarySha === deploySha && localSha !== "missing" && primarySha !== "error" && deploySha !== "error";

    rows.push({ branch, local: localSha, [PRIMARY.key]: primarySha, [deploy.key]: deploySha, status: inSync ? "SYNCED" : "OUT OF SYNC" });
  }
}

function syncAll() {
  checkCleanTree();
  const deploy = ensureRemotes();
  run(`git fetch ${PRIMARY.remote}`);
  run(`git fetch ${deploy.remote}`);
  run(`git push ${PRIMARY.remote} --all`);
  run(`git push ${deploy.remote} --all`);
  run(`git push ${PRIMARY.remote} --tags`);
  run(`git push ${deploy.remote} --tags`);

  verifySyncStatus();
}

function release(versionArg, bumpType = "patch") {
  checkCleanTree();
  const deploy = ensureRemotes();

  const currentVersion = getLatestSemver();
  let targetVersion = versionArg;

  if (!targetVersion) {
    targetVersion = bumpVersion(currentVersion, bumpType);
  } else if (!targetVersion.startsWith("v")) {
    targetVersion = `v${targetVersion}`;
  }
  run(`git fetch ${PRIMARY.remote}`);
  run(`git fetch ${deploy.remote}`);
  run("git checkout dev");
  run(`git pull ${PRIMARY.remote} dev`);
  try {
    const _prUrl = ghAs(PRIMARY.user, `pr create -R ${PRIMARY.repo} --base main --head dev --title "Release ${targetVersion}" --body "Release ${targetVersion}"`);
  } catch (err) {
    if (err.message.includes("No commits between") || err.message.includes("already exists")) {
    } else {
      throw err;
    }
  }

  try {
    ghAs(PRIMARY.user, `pr merge dev -R ${PRIMARY.repo} --merge`);
  } catch (_err) {}
  run("git checkout main");
  run(`git pull ${PRIMARY.remote} main`);
  run(`git commit --allow-empty -m "Release ${targetVersion}"`, authorEnvForDeploy(deploy));
  run(`git tag ${targetVersion}`);
  run(`git push ${PRIMARY.remote} main`);
  run(`git push ${deploy.remote} main`);
  run(`git push ${PRIMARY.remote} ${targetVersion}`);
  run(`git push ${deploy.remote} ${targetVersion}`);
  try {
    ghAs(PRIMARY.user, `release create ${targetVersion} -R ${PRIMARY.repo} --title "Release ${targetVersion}" --generate-notes`);
  } catch (_err) {}
  try {
    ghAs(deploy.user, `release create ${targetVersion} -R ${deploy.repo} --title "Release ${targetVersion}" --generate-notes`);
  } catch (_err) {}

  ensureGhUser(PRIMARY.user);
  run("git checkout dev");
  run(`git pull ${PRIMARY.remote} dev`);
  run("git merge main -m 'Merge main into dev after release'");
  run(`git push ${PRIMARY.remote} dev`);
  run(`git push ${deploy.remote} dev`);

  verifySyncStatus();
}

function mergeFeature(branchName) {
  if (!branchName) {
    throw new Error("Usage: node scripts/pipeline.mjs merge-feature <branch-name>");
  }

  checkCleanTree();
  const deploy = ensureRemotes();
  run(`git push ${PRIMARY.remote} ${branchName}`);
  run(`git push ${deploy.remote} ${branchName}`);
  const commitMsg = run(`git log -1 --pretty=%B ${branchName}`).trim().split("\n")[0];
  const prTitle = commitMsg || `Merge ${branchName} into dev`;

  try {
    const _prUrl = ghAs(PRIMARY.user, `pr create -R ${PRIMARY.repo} --base dev --head ${branchName} --title "${prTitle}" --body "${prTitle}"`);
  } catch (_err) {}
  ghAs(PRIMARY.user, `pr merge ${branchName} -R ${PRIMARY.repo} --merge`);
  run("git checkout dev");
  run(`git pull ${PRIMARY.remote} dev`);
  run(`git push ${deploy.remote} dev`);

  verifySyncStatus();
}

function hotfix(branchName) {
  if (!branchName) {
    throw new Error("Usage: node scripts/pipeline.mjs hotfix <branch-name>");
  }

  checkCleanTree();
  const deploy = ensureRemotes();

  const currentVersion = getLatestSemver();
  const nextVersion = bumpVersion(currentVersion, "patch");
  run(`git push ${PRIMARY.remote} ${branchName}`);
  run(`git push ${deploy.remote} ${branchName}`);

  const commitMsg = run(`git log -1 --pretty=%B ${branchName}`).trim().split("\n")[0];
  const hotfixTitle = commitMsg.startsWith("Hotfix") ? commitMsg : `Hotfix ${commitMsg}`;
  ghAs(PRIMARY.user, `pr create -R ${PRIMARY.repo} --base main --head ${branchName} --title "Release ${nextVersion}" --body "${hotfixTitle}"`);
  ghAs(PRIMARY.user, `pr merge ${branchName} -R ${PRIMARY.repo} --merge`);
  ghAs(PRIMARY.user, `pr create -R ${PRIMARY.repo} --base dev --head ${branchName} --title "${hotfixTitle}" --body "${hotfixTitle}"`);
  ghAs(PRIMARY.user, `pr merge ${branchName} -R ${PRIMARY.repo} --merge`);
  run("git checkout main");
  run(`git pull ${PRIMARY.remote} main`);

  run(`git commit --allow-empty -m "Hotfix release ${nextVersion}"`, authorEnvForDeploy(deploy));

  run(`git tag ${nextVersion}`);
  run(`git push ${PRIMARY.remote} main`);
  run(`git push ${deploy.remote} main`);
  run(`git push ${PRIMARY.remote} ${nextVersion}`);
  run(`git push ${deploy.remote} ${nextVersion}`);
  ghAs(PRIMARY.user, `release create ${nextVersion} -R ${PRIMARY.repo} --title "Release ${nextVersion}" --generate-notes`);
  ghAs(deploy.user, `release create ${nextVersion} -R ${deploy.repo} --title "Release ${nextVersion}" --generate-notes`);
  ensureGhUser(PRIMARY.user);
  run("git checkout dev");
  run(`git pull ${PRIMARY.remote} dev`);
  run(`git push ${deploy.remote} dev`);

  verifySyncStatus();
}

function setDeploy(profileKey) {
  if (!profileKey) {
    const _active = resolveActiveDeployKey();
    const _deploy = getActiveDeployProfile();
    return;
  }

  const _deploy = setActiveDeployProfile(profileKey);
  ensureRemotes();
}

function main() {
  const args = process.argv.slice(2);
  const command = args[0] || "help";

  try {
    switch (command) {
      case "sync":
        syncAll();
        break;
      case "status":
        verifySyncStatus();
        break;
      case "set-deploy":
        setDeploy(args[1]);
        break;
      case "release": {
        const typeFlag = args.find((a) => a === "--minor" || a === "--major" || a === "--patch");
        const bumpType = typeFlag ? typeFlag.slice(2) : "patch";
        const explicitVer = args.find((a) => /^v?\d+\.\d+\.\d+$/.test(a));
        release(explicitVer, bumpType);
        break;
      }
      case "merge-feature":
        mergeFeature(args[1]);
        break;
      case "hotfix":
        hotfix(args[1]);
        break;
      default:
        break;
    }
  } catch (err) {
    console.error(`\nError: ${err.message}`);
    process.exit(1);
  }
}

main();
