import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

function readPackageName() {
  const pkgPath = resolve(process.cwd(), 'package.json');
  const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
  return pkg?.name || 'site';
}

function getProjectName() {
  return process.env.CF_PAGES_PROJECT || readPackageName();
}

function getCompatibilityDate() {
  return process.env.CF_COMPAT_DATE || '2025-12-01';
}

function run(command, args, { cwd } = {}) {
  return new Promise((resolvePromise, reject) => {
    const proc = spawn(command, args, {
      cwd,
      stdio: 'inherit',
      shell: false
    });

    proc.on('error', reject);
    proc.on('close', (code) => {
      if (code === 0) resolvePromise();
      else reject(new Error(`${command} ${args.join(' ')} exited with code ${code}`));
    });
  });
}

async function main() {
  const mode = process.argv[2];

  if (!mode || (mode !== 'dev' && mode !== 'deploy')) {
    console.error('Usage: node scripts/cf-pages.mjs <dev|deploy>');
    process.exit(1);
  }

  const wranglerCmd = process.platform === 'win32' ? 'wrangler.cmd' : 'wrangler';
  const projectName = getProjectName();
  const compatibilityDate = getCompatibilityDate();

  if (mode === 'dev') {
    await run(process.platform === 'win32' ? 'pnpm.cmd' : 'pnpm', ['build']);
    await run(wranglerCmd, [
      'pages',
      'dev',
      'dist',
      '--project-name',
      projectName,
      '--compatibility-date',
      compatibilityDate
    ]);
    return;
  }

  if (mode === 'deploy') {
    await run(process.platform === 'win32' ? 'pnpm.cmd' : 'pnpm', ['build']);
    await run(wranglerCmd, [
      'pages',
      'deploy',
      'dist',
      '--project-name',
      projectName,
      '--compatibility-date',
      compatibilityDate
    ]);
  }
}

main().catch((err) => {
  console.error(err?.message || err);
  process.exit(1);
});
