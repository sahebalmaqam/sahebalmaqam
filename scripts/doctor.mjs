#!/usr/bin/env node
/**
 * Doctor - Comprehensive Project Health Check for Saheb AlMaqam
 * ==============================================================
 *
 * A surgical diagnostic tool that runs diagnostic commands across 8 sections
 * to verify project integrity, detect issues, and optionally fix them.
 *
 * Usage:
 *   node scripts/doctor.mjs                    # Run all sections
 *   node scripts/doctor.mjs --section 1        # Run only section 1
 *   node scripts/doctor.mjs --dry-run          # Show commands without executing
 *   node scripts/doctor.mjs --verbose          # Show full output for each command
 *   node scripts/doctor.mjs --fix              # Run fix/destructive commands
 *   node scripts/doctor.mjs --json             # Output as JSON
 *   node scripts/doctor.mjs --section 1-3      # Run sections 1 through 3
 *
 * Sections:
 *   1. Infrastructure & Dependencies
 *   2. Next.js
 *   3. TypeScript
 *   4. Tailwind CSS
 *   5. Prisma
 *   6. ESLint
 *   7. Vitest
 *   8. React & React Hooks
 */

import { execSync } from "node:child_process";
// fs is available via require('fs') in inline shell commands — no ESM import needed
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");

// ============================================================
// ANSI Colors
// ============================================================
const C = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  dim: "\x1b[2m",
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  cyan: "\x1b[36m",
  gray: "\x1b[90m",
};
const NO_C = Object.fromEntries(Object.keys(C).map((k) => [k, ""]));

const ICONS = { pass: "OK", fail: "FAIL", warn: "WARN", skip: "SKIP" };

// ============================================================
// Section Builder
// ============================================================

function buildSections() {
  const s = [];

  // Section 1: Infrastructure & Dependencies
  s.push({
    number: 1,
    name: "Infrastructure & Dependencies",
    desc: "Project foundation, npm, Node.js, and dependency health",
    commands: [
      { id: 1, desc: "Node.js version", shell: "node --version" },
      { id: 2, desc: "Project metadata", shell: "node -e \"const p=require('./package.json');console.log(p.name+'@'+p.version)\"" },
      { id: 3, desc: "Core dependency versions", shell: "npm list next react react-dom --depth=0 2>&1 || true" },
      { id: 4, desc: "Installed Next.js version", shell: "npx next --version 2>&1 || true" },
      { id: 5, desc: "Essential config files", shell: "node -e \"['next.config.ts','tsconfig.json'].forEach(f=>{try{require('fs').accessSync(f);console.log('OK: '+f)}catch{console.log('MISSING: '+f)}})\"" },
      { id: 6, desc: "TypeScript check", shell: "npx tsc --noEmit 2>&1 || true", optional: true },
      { id: 7, desc: "ESLint check", shell: "npx next lint 2>&1 || true", optional: true },
      { id: 8, desc: "npm audit", shell: "npm audit --omit=dev 2>&1 || true", optional: true },
      { id: 9, desc: "Outdated dependencies", shell: "npm outdated --depth=0 2>&1 || true", optional: true },
      { id: 10, desc: "Direct prod dependencies", shell: "npm ls --depth=0 --prod 2>&1 || true" },
      { id: 11, desc: "Direct dev dependencies", shell: "npm ls --depth=0 --dev 2>&1 || true" },
      { id: 12, desc: "next-auth", shell: "npm ls next-auth --depth=0 2>&1 || true" },
      { id: 13, desc: "@prisma/client", shell: "npm ls @prisma/client --depth=0 2>&1 || true" },
      { id: 14, desc: "framer-motion", shell: "npm ls framer-motion --depth=0 2>&1 || true" },
      { id: 15, desc: "tailwindcss", shell: "npm ls tailwindcss --depth=0 2>&1 || true" },
      { id: 16, desc: "npm registry", shell: "npm config get registry 2>&1 || true" },
    ],
  });

  // Section 2: Next.js
  s.push({
    number: 2,
    name: "Next.js",
    desc: "Build, dev server, configuration, and Next.js health",
    commands: [
      { id: 51, desc: "Next.js build", shell: "npx next build 2>&1 || true", destructive: true, optional: true },
      { id: 52, desc: "Next.js info", shell: "npx next info 2>&1 || true" },
      { id: 53, desc: "Telemetry status", shell: "npx next telemetry status 2>&1 || true" },
      { id: 54, desc: "Config content", shell: "node -e \"try{const c=require('fs').readFileSync('next.config.ts','utf8');console.log(c.substring(0,200)+'...')}catch(e){console.log('error: '+e.message)}\"" },
      { id: 55, desc: "Output mode", shell: "node -e \"try{const c=require('fs').readFileSync('next.config.ts','utf8');const m=c.match(/output:\\s*['\\\"]([^'\\\"]+)/);console.log(m?'output: '+m[1]:'no explicit output mode')}catch{console.log('check failed')}\"" },
      { id: 56, desc: "Images config", shell: "node -e \"try{const c=require('fs').readFileSync('next.config.ts','utf8');console.log(c.includes('images')?'images config found':'no images config')}catch{console.log('check failed')}\"" },
      { id: 57, desc: "i18n config", shell: "node -e \"try{const c=require('fs').readFileSync('next.config.ts','utf8');console.log(c.includes('i18n')?'i18n config found':'no i18n config')}catch{console.log('check failed')}\"" },
      { id: 58, desc: "Rewrites config", shell: "node -e \"try{const c=require('fs').readFileSync('next.config.ts','utf8');console.log(c.includes('rewrites')?'rewrites found':'no rewrites')}catch{console.log('check failed')}\"" },
      { id: 59, desc: "Headers config", shell: "node -e \"try{const c=require('fs').readFileSync('next.config.ts','utf8');console.log(c.includes('headers')?'headers found':'no headers')}catch{console.log('check failed')}\"" },
      { id: 60, desc: "Build output (.next)", shell: "node -e \"try{require('fs').accessSync('.next');console.log('.next directory exists')}catch{console.log('.next directory not found')}\"" },
      { id: 61, desc: "Build log analysis", shell: "node -e \"try{if(!require('fs').existsSync('build.log')){console.log('no build.log');process.exit(0)}const c=require('fs').readFileSync('build.log','utf8');const e=c.match(/error/gi);const w=c.match(/warning/gi);console.log('errors: '+(e?e.length:0)+' warnings: '+(w?w.length:0))}catch{console.log('check failed')}\"", optional: true },
    ],
  });

  // Section 3: TypeScript
  s.push({
    number: 3,
    name: "TypeScript",
    desc: "TypeScript compiler checks and configuration",
    commands: [
      { id: 121, desc: "TypeScript version", shell: "npx tsc --version 2>&1" },
      { id: 122, desc: "TypeScript check (noEmit)", shell: "npx tsc --noEmit 2>&1 || true" },
      { id: 123, desc: "TypeScript showConfig", shell: "npx tsc --showConfig 2>&1 || true", optional: true },
      { id: 124, desc: "strict mode", shell: "node -e \"const c=require('./tsconfig.json');console.log('strict: '+(c.compilerOptions?.strict!==false?'enabled':'disabled'))\"" },
      { id: 125, desc: "strictNullChecks", shell: "node -e \"const c=require('./tsconfig.json');console.log('strictNullChecks: '+(c.compilerOptions?.strictNullChecks!==false?'enabled':'disabled'))\"" },
      { id: 126, desc: "noImplicitAny", shell: "node -e \"const c=require('./tsconfig.json');console.log('noImplicitAny: '+(c.compilerOptions?.noImplicitAny!==false?'enabled':'disabled'))\"" },
      { id: 127, desc: "noUncheckedIndexedAccess", shell: "node -e \"const c=require('./tsconfig.json');console.log('noUncheckedIndexedAccess: '+(c.compilerOptions?.noUncheckedIndexedAccess?'enabled':'disabled'))\"" },
      { id: 128, desc: "moduleResolution", shell: "node -e \"const c=require('./tsconfig.json');console.log('moduleResolution: '+(c.compilerOptions?.moduleResolution||'not set'))\"" },
      { id: 129, desc: "jsx setting", shell: "node -e \"const c=require('./tsconfig.json');console.log('jsx: '+(c.compilerOptions?.jsx||'not set'))\"" },
      { id: 130, desc: "incremental", shell: "node -e \"const c=require('./tsconfig.json');console.log('incremental: '+(c.compilerOptions?.incremental?'enabled':'disabled'))\"" },
      { id: 131, desc: "paths alias", shell: "node -e \"const c=require('./tsconfig.json');console.log('paths: '+JSON.stringify(c.compilerOptions?.paths||{}))\"" },
      { id: 132, desc: "diagnostics", shell: "npx tsc --noEmit --diagnostics 2>&1 || true", optional: true },
    ],
  });

  // Section 4: Tailwind CSS
  s.push({
    number: 4,
    name: "Tailwind CSS",
    desc: "Tailwind CSS configuration and build",
    commands: [
      { id: 181, desc: "Tailwind version check", shell: "node -e \"try{const p=require('tailwindcss/package.json');console.log('tailwindcss: '+p.version)}catch{console.log('tailwindcss not directly importable')}\n\"" },
      { id: 182, desc: "Tailwind v4 import", shell: "node -e \"try{const c=require('fs').readFileSync('src/app/globals.css','utf8');console.log(c.includes('@import \\\"tailwindcss\\\"')?'v4 import found':'v4 import NOT found')}catch{console.log('check failed')}\"" },
      { id: 183, desc: "PostCSS config", shell: "node -e \"try{const c=require('fs').readFileSync('postcss.config.mjs','utf8');console.log('PostCSS config found: '+c.trim().substring(0,80))}catch{console.log('PostCSS config not found')}\"" },
      { id: 184, desc: "RTL variant", shell: "node -e \"try{const c=require('fs').readFileSync('src/app/globals.css','utf8');console.log(c.includes('@custom-variant rtl')?'RTL variant found':'RTL variant NOT found')}catch{console.log('check failed')}\"" },
      { id: 185, desc: "Dark mode variant", shell: "node -e \"try{const c=require('fs').readFileSync('src/app/globals.css','utf8');console.log(c.includes('@custom-variant dark')?'dark variant found':'dark variant NOT found')}catch{console.log('check failed')}\"" },
      { id: 186, desc: "Theme variables", shell: "node -e \"try{const c=require('fs').readFileSync('src/app/globals.css','utf8');const m=c.match(/@theme\\s+inline/);console.log(m?'@theme inline block found':'@theme inline NOT found')}catch{console.log('check failed')}\"" },
    ],
  });

  // Section 5: Prisma
  s.push({
    number: 5,
    name: "Prisma",
    desc: "Prisma ORM schema, migrations, and database health",
    commands: [
      { id: 241, desc: "Prisma version", shell: "npx prisma --version 2>&1 || true" },
      { id: 242, desc: "Schema exists", shell: "node -e \"try{require('fs').accessSync('prisma/schema.prisma');console.log('schema exists')}catch{console.log('MISSING: prisma/schema.prisma')}\"" },
      { id: 243, desc: "Prisma validate", shell: "npx prisma validate 2>&1 || true" },
      { id: 244, desc: "Prisma format check", shell: "npx prisma format --check 2>&1 || true", optional: true },
      { id: 245, desc: "Prisma generate", shell: "npx prisma generate 2>&1 || true", optional: true },
      { id: 246, desc: "Migrations count", shell: "node -e \"try{const fs=require('fs');const p='prisma/migrations';if(!fs.existsSync(p)){console.log('no migrations directory');process.exit(0)}const m=fs.readdirSync(p).filter(f=>fs.statSync(p+'/'+f).isDirectory());console.log('total migrations: '+m.length);if(m.length>0)console.log('latest: '+m[m.length-1])}catch(e){console.log('error: '+e.message)}\"" },
      { id: 247, desc: "Datasource provider", shell: "node -e \"try{const c=require('fs').readFileSync('prisma/schema.prisma','utf8');const m=c.match(/provider\\s*=\\s*\\\"([^\\\"]+)/);console.log('provider: '+(m?m[1]:'unknown'))}catch(e){console.log('error: '+e.message)}\"" },
      { id: 248, desc: "DATABASE_URL set", shell: "node -e \"console.log(process.env.DATABASE_URL?'DATABASE_URL is set':'DATABASE_URL is NOT set')\"" },
    ],
  });

  // Section 6: ESLint
  s.push({
    number: 6,
    name: "ESLint",
    desc: "ESLint configuration and code quality",
    commands: [
      { id: 301, desc: "ESLint version", shell: "npx eslint --version 2>&1 || true" },
      { id: 302, desc: "ESLint config exists", shell: "node -e \"try{require('fs').accessSync('eslint.config.mjs');console.log('eslint.config.mjs exists')}catch{console.log('ESLint config NOT found')}\"" },
      { id: 303, desc: "core-web-vitals plugin", shell: "node -e \"try{const c=require('fs').readFileSync('eslint.config.mjs','utf8');console.log(c.includes('core-web-vitals')?'core-web-vitals found':'core-web-vitals NOT found')}catch{console.log('check failed')}\"" },
      { id: 304, desc: "typescript plugin", shell: "node -e \"try{const c=require('fs').readFileSync('eslint.config.mjs','utf8');console.log(c.includes('typescript')?'typescript config found':'typescript config NOT found')}catch{console.log('check failed')}\"" },
      { id: 305, desc: "ignores configured", shell: "node -e \"try{const c=require('fs').readFileSync('eslint.config.mjs','utf8');console.log(c.includes('ignores')?'ignores configured':'no ignores configured')}catch{console.log('check failed')}\"" },
    ],
  });

  // Section 7: Vitest
  s.push({
    number: 7,
    name: "Vitest",
    desc: "Test framework, configuration, and coverage",
    commands: [
      { id: 361, desc: "Vitest version", shell: "npx vitest --version 2>&1 || true" },
      { id: 362, desc: "Config exists", shell: "node -e \"try{require('fs').accessSync('vitest.config.ts');console.log('vitest.config.ts exists')}catch{console.log('vitest.config.ts NOT found')}\"" },
      { id: 363, desc: "Environment", shell: "node -e \"try{const c=require('fs').readFileSync('vitest.config.ts','utf8');const m=c.match(/environment:\\s*['\\\"]([^'\\\"]+)/);console.log('environment: '+(m?m[1]:'not set'))}catch{console.log('check failed')}\"" },
      { id: 364, desc: "Setup files", shell: "node -e \"try{const c=require('fs').readFileSync('vitest.config.ts','utf8');console.log(c.includes('setupFiles')?'setup files configured':'no setup files')}catch{console.log('check failed')}\"" },
      { id: 365, desc: "Coverage config", shell: "node -e \"try{const c=require('fs').readFileSync('vitest.config.ts','utf8');console.log(c.includes('coverage')?'coverage configured':'no coverage config')}catch{console.log('check failed')}\"" },
      { id: 366, desc: "Test files exist", shell: "node -e \"const fs=require('fs');const p='__tests__';if(!fs.existsSync(p)){console.log('no __tests__ directory');process.exit(0)}const f=fs.readdirSync(p).filter(x=>x.endsWith('.test.ts')||x.endsWith('.test.tsx'));console.log('test files: '+f.length);f.forEach(x=>console.log('  - '+x))\"" },
      { id: 367, desc: "Setup file", shell: "node -e \"try{require('fs').accessSync('__tests__/setup.ts');console.log('setup.ts exists')}catch{console.log('setup.ts NOT found')}\"" },
      { id: 368, desc: "Run tests", shell: "npx vitest run 2>&1 || true", destructive: true, optional: true },
    ],
  });

  // Section 8: React & React Hooks
  s.push({
    number: 8,
    name: "React & React Hooks",
    desc: "React ecosystem and hooks validation",
    commands: [
      { id: 421, desc: "React version", shell: "npm ls react --depth=0 2>&1 || true" },
      { id: 422, desc: "React DOM version", shell: "npm ls react-dom --depth=0 2>&1 || true" },
      { id: 423, desc: "@types/react", shell: "npm ls @types/react --depth=0 2>&1 || true" },
      { id: 424, desc: "@types/react-dom", shell: "npm ls @types/react-dom --depth=0 2>&1 || true" },
      { id: 425, desc: "react-hook-form", shell: "npm ls react-hook-form --depth=0 2>&1 || true" },
      { id: 426, desc: "@hookform/resolvers", shell: "npm ls @hookform/resolvers --depth=0 2>&1 || true" },
      { id: 427, desc: "zod", shell: "npm ls zod --depth=0 2>&1 || true" },
      { id: 428, desc: "framer-motion", shell: "npm ls framer-motion --depth=0 2>&1 || true" },
      { id: 429, desc: "@tanstack/react-query", shell: "npm ls @tanstack/react-query --depth=0 2>&1 || true" },
    ],
  });

  return s;
}

// ============================================================
// Runner
// ============================================================

function runCommand(cmd, { verbose: _verbose, dryRun }) {
  if (dryRun) {
    return { cmd, status: "skip", output: `[DRY RUN] ${cmd.shell}`, duration: 0 };
  }

  const start = performance.now();
  try {
    const output = execSync(cmd.shell, {
      cwd: ROOT,
      encoding: "utf8",
      timeout: 120_000,
      stdio: ["pipe", "pipe", "pipe"],
      env: { ...process.env, NODE_NO_WARNINGS: "1" },
    }).trim();
    const duration = (performance.now() - start) / 1000;
    return { cmd, status: "pass", output, duration };
  } catch (err) {
    const duration = (performance.now() - start) / 1000;
    const output = ((err.stdout || "") + (err.stderr || "")).trim();
    if (err.killed) {
      return { cmd, status: "fail", output, duration, error: "timeout (120s)" };
    }
    return { cmd, status: output ? "warn" : "fail", output, duration, error: err.message?.split("\n")[0] || "" };
  }
}

function parseSections(spec) {
  const result = [];
  for (const part of spec.split(",")) {
    const trimmed = part.trim();
    if (trimmed.includes("-")) {
      const [lo, hi] = trimmed.split("-").map(Number);
      for (let i = lo; i <= hi; i++) result.push(i);
    } else {
      result.push(Number(trimmed));
    }
  }
  return result;
}

// ============================================================
// Output Formatters
// ============================================================

function formatResult(r, { colored, verbose }) {
  const c = colored ? C : NO_C;
  const icon = ICONS[r.status];
  const statusColor = { pass: c.green, fail: c.red, warn: c.yellow, skip: c.gray }[r.status];

  let line = `  ${statusColor}[${icon}]${c.reset} #${String(r.cmd.id).padStart(3, "0")} ${r.cmd.desc}`;
  if (r.duration > 0) {
    line += ` ${c.dim}(${r.duration.toFixed(1)}s)${c.reset}`;
  }

  if ((verbose || r.status === "fail") && r.output) {
    const lines = r.output.split("\n");
    const show = verbose ? lines : lines.length > 5 ? [...lines.slice(0, 3), `  ... (${lines.length - 5} more)`, ...lines.slice(-2)] : lines;
    for (const ol of show) {
      line += `\n      ${c.dim}${ol}${c.reset}`;
    }
  }
  if (r.error) {
    line += `\n      ${statusColor}error: ${r.error}${c.reset}`;
  }

  return line;
}

function printSummary(results, colored) {
  const counts = { pass: 0, fail: 0, warn: 0, skip: 0 };
  for (const r of results) counts[r.status]++;

  const c = colored ? C : NO_C;
  const total = results.length;

  console.log();
  console.log(`  ${"=".repeat(50)}`);
  console.log(`  Summary: ${total} commands executed`);
  console.log(`    ${c.green}PASS: ${counts.pass}${c.reset}`);
  if (counts.fail) console.log(`    ${c.red}FAIL: ${counts.fail}${c.reset}`);
  if (counts.warn) console.log(`    ${c.yellow}WARN: ${counts.warn}${c.reset}`);
  if (counts.skip) console.log(`    ${c.gray}SKIP: ${counts.skip}${c.reset}`);
  console.log(`  ${"=".repeat(50)}`);

  if (counts.fail > 0) {
    console.log();
    console.log("  Failed commands:");
    for (const r of results) {
      if (r.status === "fail") {
        console.log(`    #${String(r.cmd.id).padStart(3, "0")} ${r.cmd.desc}`);
        if (r.error) console.log(`          ${r.error}`);
      }
    }
  }

  process.exitCode = counts.fail > 0 ? 1 : 0;
}

// ============================================================
// CLI
// ============================================================

function main() {
  const args = process.argv.slice(2);

  const flags = {
    section: null,
    dryRun: args.includes("--dry-run") || args.includes("-n"),
    verbose: args.includes("--verbose") || args.includes("-v"),
    fix: args.includes("--fix"),
    json: args.includes("--json"),
    noColor: args.includes("--no-color"),
  };

  const sectionIdx = args.indexOf("--section");
  if (sectionIdx !== -1 && args[sectionIdx + 1]) {
    flags.section = args[sectionIdx + 1];
  }
  const sIdx = args.indexOf("-s");
  if (sIdx !== -1 && args[sIdx + 1]) {
    flags.section = args[sIdx + 1];
  }

  const colored = !flags.noColor && !flags.json && process.stdout.isTTY;

  const allSections = buildSections();
  let selected = allSections;

  if (flags.section) {
    const nums = parseSections(flags.section);
    selected = allSections.filter((s) => nums.includes(s.number));
  }

  if (selected.length === 0) {
    console.error("No matching sections found.");
    process.exit(1);
  }

  const results = [];

  for (const section of selected) {
    const c = colored ? C : NO_C;
    if (flags.json) {
      // no header
    } else {
      console.log(`\n${c.bold}${"=".repeat(60)}`);
      console.log(`  Section ${section.number}: ${section.name}`);
      console.log(`  ${section.desc}`);
      console.log(`${"=".repeat(60)}${c.reset}`);
    }

    for (const cmd of section.commands) {
      if (cmd.destructive && !flags.fix && !flags.dryRun) {
        results.push({
          cmd,
          status: "skip",
          output: "[SKIPPED] Destructive command (use --fix to enable)",
          duration: 0,
        });
      } else {
        results.push(runCommand(cmd, { verbose: flags.verbose, dryRun: flags.dryRun }));
      }

      if (!flags.json) {
        console.log(formatResult(results[results.length - 1], { colored, verbose: flags.verbose }));
      }
    }
  }

  if (flags.json) {
    const data = results.map((r) => ({
      id: r.cmd.id,
      desc: r.cmd.desc,
      status: r.status,
      duration: Math.round(r.duration * 100) / 100,
      output: r.output ? r.output.substring(0, 500) : null,
      error: r.error || null,
    }));
    console.log(JSON.stringify(data, null, 2));
    process.exitCode = data.some((d) => d.status === "fail") ? 1 : 0;
  } else {
    printSummary(results, colored);
  }
}

main();
