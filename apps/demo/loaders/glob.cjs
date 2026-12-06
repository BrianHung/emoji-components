// Vite's eager `import.meta.glob(pattern, { eager: true, query, import })`, for webpack: the files the
// pattern matches when the module is built, as static imports. The gallery's looks
// (`src/styles/index.ts`) and the home page's demos (`src/components/site/demo.tsx`) read their files this way.
const { globSync } = require("node:fs");
const path = require("node:path");

const CALL = /import\.meta\.glob(?:<[^>]*>)?\(\s*(["'])([^"']+)\1\s*,\s*(\{[^}]*\})\s*\)/g;

module.exports = function glob(source) {
  const dir = path.dirname(this.resourcePath);
  const imports = [];
  const out = source.replace(CALL, (_, _q, pattern, options) => {
    if (!/eager:\s*true/.test(options)) throw new Error(`glob loader: only eager globs (${pattern})`);
    const query = /query:\s*["']([^"']+)["']/.exec(options)?.[1] ?? "";
    const named = /import:\s*["']([^"']+)["']/.exec(options)?.[1];
    const base = pattern.slice(0, pattern.search(/[*{]/));
    this.addContextDependency(path.resolve(dir, base));
    const entries = globSync(pattern, { cwd: dir })
      .sort()
      .map((file) => {
        const key = file.startsWith(".") ? file : `./${file}`;
        const id = `__glob_${imports.length}`;
        // No `import`: the module's namespace, as Vite gives it
        imports.push(!named ? `import * as ${id} from ${JSON.stringify(key + query)};` : named === "default" ? `import ${id} from ${JSON.stringify(key + query)};` : `import { ${named} as ${id} } from ${JSON.stringify(key + query)};`);
        return `${JSON.stringify(key)}: ${id}`;
      });
    return `{ ${entries.join(", ")} }`;
  });
  // A directive ("use client") stays the module's first statement
  const directive = /^\s*(["'])use (client|server)\1;?/.exec(out)?.[0] ?? "";
  return `${directive}\n${imports.join("\n")}\n${out.slice(directive.length)}`;
};
