#!/usr/bin/env node
/**
 * Cross-platform installer for Addy's Agent Skills for Antigravity.
 *
 * Installs the native Antigravity plugin (all 26 skills, 5 native subagent
 * personas, 8 shared reference checklists, rules, logo, and MIT attribution)
 * into:
 *   ~/.gemini/config/plugins/agent-skills-antigravity
 *
 * Optional flags:
 *   --target <dir>   Custom destination plugin directory
 *   --workspace      Install into ./.agents/plugins/agent-skills-antigravity
 *   --dry-run        Print planned actions without writing files
 *   --force          Overwrite an existing target directory
 */
import { access, cp, mkdir, readdir, rm, stat } from 'node:fs/promises';
import { homedir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PLUGIN_DIR_NAME = 'agent-skills-antigravity';
const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(SCRIPT_DIR, '..');

const ITEMS_TO_COPY = [
  'plugin.json',
  'README.md',
  'CREDITS.md',
  'LICENSE',
  'NOTICE',
  'assets',
  'rules',
  'skills',
  'agents',
  'references',
  'docs',
];

/**
 * Parse supported CLI arguments into an options object.
 * @param {string[]} argv Raw process arguments (excluding node and script path).
 * @returns {{ target: string, dryRun: boolean, force: boolean }}
 */
export function parseArgs(argv) {
  let target = path.join(homedir(), '.gemini', 'config', 'plugins', PLUGIN_DIR_NAME);
  let dryRun = false;
  let force = false;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--workspace') {
      target = path.join(process.cwd(), '.agents', 'plugins', PLUGIN_DIR_NAME);
    } else if (arg === '--target' && argv[i + 1]) {
      target = path.resolve(argv[i + 1]);
      i += 1;
    } else if (arg === '--dry-run') {
      dryRun = true;
    } else if (arg === '--force') {
      force = true;
    } else if (arg === '--help' || arg === '-h') {
      console.log('Usage: node scripts/install.mjs [--workspace] [--target <dir>] [--force] [--dry-run]');
      process.exit(0);
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }

  return { target, dryRun, force };
}

/**
 * Check whether a filesystem path exists.
 * @param {string} targetPath Path to check.
 * @returns {Promise<boolean>}
 */
async function exists(targetPath) {
  try {
    await access(targetPath);
    return true;
  } catch {
    return false;
  }
}

/**
 * Execute plugin installation.
 * @returns {Promise<void>}
 */
async function main() {
  const options = parseArgs(process.argv.slice(2));
  console.log("\nAddy's Agent Skills for Antigravity Installer");
  console.log('Upstream credits: Addy Osmani — https://github.com/addyosmani/agent-skills\n');
  console.log(`Source:      ${REPO_ROOT}`);
  console.log(`Destination: ${options.target}`);

  const targetExists = await exists(options.target);
  if (targetExists && !options.force) {
    const entries = await readdir(options.target);
    if (entries.length > 0 && !options.dryRun) {
      throw new Error(
        `Destination already exists and is not empty: ${options.target}\n` +
        'Re-run with --force to replace it.'
      );
    }
  }

  if (options.dryRun) {
    console.log('\n[dry-run] Would copy:');
    for (const item of ITEMS_TO_COPY) {
      console.log(`  - ${item}`);
    }
    return;
  }

  if (targetExists && options.force) {
    await rm(options.target, { recursive: true, force: true });
  }
  await mkdir(options.target, { recursive: true });

  for (const item of ITEMS_TO_COPY) {
    const src = path.join(REPO_ROOT, item);
    if (!(await exists(src))) {
      throw new Error(`Missing expected package item: ${src}`);
    }
    const dst = path.join(options.target, item);
    const info = await stat(src);
    await cp(src, dst, { recursive: info.isDirectory(), force: true });
  }

  const skillDirs = (await readdir(path.join(options.target, 'skills'), { withFileTypes: true }))
    .filter((entry) => entry.isDirectory()).length;
  const agentFiles = (await readdir(path.join(options.target, 'agents')))
    .filter((name) => name.endsWith('.md')).length;

  console.log(`\nInstalled ${skillDirs} skills and ${agentFiles} subagent personas.`);
  console.log(`Plugin folder: ${options.target}`);
  console.log('\nDone! All skills and subagents are discovered automatically on the next Antigravity turn.');
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirectRun) {
  main().catch((error) => {
    console.error(`\nError: ${error instanceof Error ? error.message : String(error)}`);
    process.exit(1);
  });
}
