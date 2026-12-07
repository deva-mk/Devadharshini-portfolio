import { spawnSync } from "node:child_process";
import { createInterface } from "node:readline/promises";
import { basename } from "node:path";
import { stdin, stdout } from "node:process";

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    encoding: "utf8",
    stdio: options.silent ? ["ignore", "pipe", "pipe"] : "inherit",
  });

  if (result.error) {
    throw new Error(`Could not run "${command}": ${result.error.message}`);
  }

  if (result.status !== 0 && !options.allowFailure) {
    throw new Error(`"${command} ${args.join(" ")}" failed.`);
  }

  return result;
}

function hasGitRepository() {
  return run("git", ["rev-parse", "--is-inside-work-tree"], {
    silent: true,
    allowFailure: true,
  }).status === 0;
}

function hasCommit() {
  return run("git", ["rev-parse", "--verify", "HEAD"], {
    silent: true,
    allowFailure: true,
  }).status === 0;
}

function hasOrigin() {
  return run("git", ["remote", "get-url", "origin"], {
    silent: true,
    allowFailure: true,
  }).status === 0;
}

async function main() {
  const args = process.argv.slice(2);
  const visibilityFlags = args.filter((arg) => arg === "--public" || arg === "--private");
  const repoName = args.find((arg) => !arg.startsWith("--")) ?? basename(process.cwd());

  if (visibilityFlags.length > 1 || args.some((arg) => arg.startsWith("--") && !visibilityFlags.includes(arg))) {
    throw new Error("Usage: npm run publish:github -- [owner/repository] [--public|--private]");
  }

  if (hasOrigin()) {
    throw new Error('An "origin" remote already exists. Remove or rename it before creating a new repository.');
  }

  run("gh", ["auth", "status"]);

  const visibility = visibilityFlags[0] ?? "--private";
  const readline = createInterface({ input: stdin, output: stdout });
  try {
    const answer = await readline.question(
      `Create ${visibility === "--public" ? "public" : "private"} GitHub repository "${repoName}" and stage/commit all non-ignored project files? (y/N) `,
    );
    if (!["y", "yes"].includes(answer.trim().toLowerCase())) {
      console.log("Cancelled; no files were staged or pushed.");
      return;
    }
  } finally {
    readline.close();
  }

  if (!hasGitRepository()) {
    run("git", ["init", "-b", "main"]);
  }

  run("git", ["add", "-A"]);

  const stagedChanges = run("git", ["diff", "--cached", "--quiet"], {
    silent: true,
    allowFailure: true,
  });
  if (stagedChanges.status === 1) {
    run("git", ["commit", "-m", "Initial commit"]);
  } else if (stagedChanges.status !== 0) {
    throw new Error("Could not check for staged changes.");
  }

  if (!hasCommit()) {
    throw new Error("There are no files to commit; check the project and .gitignore.");
  }

  run("gh", [
    "repo",
    "create",
    repoName,
    visibility,
    "--source=.",
    "--remote=origin",
    "--push",
  ]);
}

main().catch((error) => {
  console.error(`Publish failed: ${error.message}`);
  process.exitCode = 1;
});
