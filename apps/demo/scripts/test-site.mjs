import { execFileSync, spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));

export async function startSite({ port, build = false }) {
  const env = { ...process.env, E2E_BUILD: "1" };
  let command;
  if (build) {
    execFileSync("npm", ["run", "build"], { cwd: root, stdio: "inherit", env });
    command = `npx --no docs-ui-serve ${port}`;
  } else command = `npx tsx scripts/routes.ts --e2e && npx tsx scripts/assets.ts && npx next dev --webpack -p ${port}`;
  const child = spawn("sh", ["-c", command], { cwd: root, env, stdio: "inherit", detached: true });
  const url = `http://localhost:${port}`;
  for (let i = 0; ; i++) {
    if (child.exitCode !== null) throw new Error(`the site exited (${child.exitCode})`);
    if (
      await fetch(url).then(
        (r) => r.ok,
        () => false,
      )
    )
      break;
    if (i > 600) throw new Error(`no answer on ${url}`);
    await new Promise((r) => setTimeout(r, 200));
  }
  return { url, close: () => process.kill(-child.pid) };
}
