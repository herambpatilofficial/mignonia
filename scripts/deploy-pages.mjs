import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const root = process.cwd();
const output = join(root, "out");

if (!existsSync(join(output, "index.html"))) {
  console.error("out/index.html is missing. Run `npm run build` first.");
  process.exit(1);
}

const remote = execFileSync("git", ["remote", "get-url", "origin"], {
  cwd: root,
  encoding: "utf8",
}).trim();

const deployDir = mkdtempSync(join(tmpdir(), "mignonia-pages-"));

function git(args) {
  execFileSync("git", args, { cwd: deployDir, stdio: "inherit" });
}

try {
  cpSync(output, deployDir, { recursive: true });

  git(["init", "-b", "gh-pages"]);
  git(["add", "-A", "-f"]);
  git([
    "-c",
    "user.name=Mignonia Deploy",
    "-c",
    "user.email=hello@mignonia.com",
    "commit",
    "-m",
    `Deploy ${new Date().toISOString()}`,
  ]);
  git(["remote", "add", "origin", remote]);
  git(["push", "--force", "origin", "gh-pages"]);

  console.log("\nPublished out/ to the gh-pages branch.");
  console.log("GitHub Pages will update at https://mignonia.com/");
} finally {
  rmSync(deployDir, { recursive: true, force: true });
}
