import { execFileSync } from 'node:child_process';

function execGit(args, { allowFailure = false } = {}) {
  try {
    return execFileSync('git', args, { stdio: ['ignore', 'pipe', 'pipe'] }).toString('utf8').trim();
  } catch (err) {
    if (allowFailure) return null;
    const stderr = err?.stderr?.toString?.('utf8')?.trim();
    throw new Error(stderr || err?.message || String(err));
  }
}

function parseArgValue(name) {
  const idx = process.argv.indexOf(name);
  if (idx === -1) return null;
  return process.argv[idx + 1] || null;
}

function getRepoSlug() {
  return (
    parseArgValue('--repo') ||
    process.env.GITHUB_REPO ||
    'umindchannel-webs/umindchannel'
  );
}

function getRemoteUrl(repoSlug) {
  if (/^https?:\/\//i.test(repoSlug) || /^git@/i.test(repoSlug)) return repoSlug;
  return `https://github.com/${repoSlug}.git`;
}

function hasGitRepo() {
  const inside = execGit(['rev-parse', '--is-inside-work-tree'], { allowFailure: true });
  return inside === 'true';
}

function remoteExists(name) {
  const remotes = execGit(['remote'], { allowFailure: true });
  if (!remotes) return false;
  return remotes.split(/\r?\n/).includes(name);
}

function main() {
  if (!hasGitRepo()) {
    console.error('Not a git repository. Run `git init` first.');
    process.exit(1);
  }

  const repoSlug = getRepoSlug();
  const url = getRemoteUrl(repoSlug);

  if (remoteExists('origin')) {
    execGit(['remote', 'set-url', 'origin', url]);
    console.log(`Updated origin → ${url}`);
  } else {
    execGit(['remote', 'add', 'origin', url]);
    console.log(`Added origin → ${url}`);
  }

  console.log('Next: `git push -u origin main` (or your default branch)');
}

main();
