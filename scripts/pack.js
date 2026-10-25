#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const rootDir = path.resolve(__dirname, '..');
const manifest = JSON.parse(fs.readFileSync(path.join(rootDir, 'manifest.json'), 'utf8'));
const version = manifest.version;
const distDir = path.join(rootDir, 'dist');

if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

const zipName = `note-tab-v${version}.zip`;
const zipPath = path.join(distDir, zipName);

if (fs.existsSync(zipPath)) {
  fs.unlinkSync(zipPath);
}

// Files to include in Chrome Extension bundle
const includeFiles = [
  'manifest.json',
  'popup.html',
  'popup.js',
  'popup.css',
  'newtab.html',
  'script.js',
  'styles.css',
  'options.html',
  'options.js',
  'icon-16.png',
  'icon-48.png',
  'icon-128.png'
];

// Validate files exist
const missingFiles = includeFiles.filter(f => !fs.existsSync(path.join(rootDir, f)));
if (missingFiles.length > 0) {
  console.error('Missing required extension files:', missingFiles);
  process.exit(1);
}

const fileList = includeFiles.map(f => `"${f}"`).join(' ');
execSync(`zip -r "${zipPath}" ${fileList}`, { cwd: rootDir, stdio: 'inherit' });

console.log(`\n🎉 Successfully packed extension: dist/${zipName}`);
