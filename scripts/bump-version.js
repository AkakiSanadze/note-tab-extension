#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const rootDir = path.resolve(__dirname, '..');
const manifestPath = path.join(rootDir, 'manifest.json');
const packagePath = path.join(rootDir, 'package.json');

function parseVersion(versionStr) {
  const parts = versionStr.split('.').map(n => parseInt(n, 10));
  while (parts.length < 3) {
    parts.push(0);
  }
  return {
    major: isNaN(parts[0]) ? 1 : parts[0],
    minor: isNaN(parts[1]) ? 0 : parts[1],
    patch: isNaN(parts[2]) ? 0 : parts[2],
  };
}

function stringifyVersion({ major, minor, patch }) {
  return `${major}.${minor}.${patch}`;
}

function bump(versionStr, type = 'patch') {
  const parsed = parseVersion(versionStr);
  if (type === 'major') {
    parsed.major += 1;
    parsed.minor = 0;
    parsed.patch = 0;
  } else if (type === 'minor') {
    parsed.minor += 1;
    parsed.patch = 0;
  } else if (type === 'patch') {
    parsed.patch += 1;
  } else if (/^\d+\.\d+(\.\d+)?$/.test(type)) {
    return stringifyVersion(parseVersion(type));
  } else {
    throw new Error(`Unknown bump type: ${type}`);
  }
  return stringifyVersion(parsed);
}

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function writeJson(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function runGit(cmd) {
  try {
    return execSync(cmd, { cwd: rootDir, encoding: 'utf8', stdio: ['pipe', 'pipe', 'ignore'] }).trim();
  } catch {
    return null;
  }
}

function handlePreCommit() {
  // If initial commit (no HEAD yet), do not bump initial version
  const hasHead = runGit('git rev-parse --verify HEAD') !== null;
  if (!hasHead) {
    console.log('[auto-version] Initial commit detected: preserving version.');
    return;
  }

  // Check staged files
  const stagedFiles = (runGit('git diff --cached --name-only') || '').split('\n').filter(Boolean);
  if (stagedFiles.length === 0) {
    return;
  }

  // Check if this is an automated bump commit already or if skip flag is set
  if (process.env.SKIP_VERSION_BUMP) {
    return;
  }

  const manifest = readJson(manifestPath);
  const currentVersion = manifest.version;

  // Check if manifest is staged and version already changed compared to HEAD
  let userAlreadyBumped = false;
  if (stagedFiles.includes('manifest.json')) {
    const headManifestRaw = runGit('git show HEAD:manifest.json');
    if (headManifestRaw) {
      try {
        const headManifest = JSON.parse(headManifestRaw);
        if (headManifest.version !== currentVersion) {
          userAlreadyBumped = true;
        }
      } catch {
        // ignore parse error
      }
    }
  }

  if (userAlreadyBumped) {
    console.log(`[auto-version] Manual version change detected (${currentVersion}). Syncing package.json...`);
    if (fs.existsSync(packagePath)) {
      const pkg = readJson(packagePath);
      pkg.version = currentVersion;
      writeJson(packagePath, pkg);
      runGit('git add package.json');
    }
    return;
  }

  // Auto-bump patch version
  const newVersion = bump(currentVersion, 'patch');
  manifest.version = newVersion;
  writeJson(manifestPath, manifest);

  if (fs.existsSync(packagePath)) {
    const pkg = readJson(packagePath);
    pkg.version = newVersion;
    writeJson(packagePath, pkg);
  }

  runGit('git add manifest.json package.json');
  console.log(`[auto-version] 🚀 Bumped version from ${currentVersion} to ${newVersion}`);
}

function handleManualBump(type) {
  const manifest = readJson(manifestPath);
  const oldVersion = manifest.version;
  const newVersion = bump(oldVersion, type);

  manifest.version = newVersion;
  writeJson(manifestPath, manifest);

  if (fs.existsSync(packagePath)) {
    const pkg = readJson(packagePath);
    pkg.version = newVersion;
    writeJson(packagePath, pkg);
  }

  console.log(`Version updated: ${oldVersion} -> ${newVersion}`);
  return newVersion;
}

const arg = process.argv[2] || 'patch';

if (arg === 'precommit') {
  handlePreCommit();
} else {
  handleManualBump(arg);
}
