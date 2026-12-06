import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..", "src");

// Files that define the shims themselves - never rewrite
const SKIP = new Set([
    path.resolve(ROOT, "components", "common", "Image.tsx"),
    path.resolve(ROOT, "components", "common", "Link.tsx"),
    path.resolve(ROOT, "util", "dynamic.tsx"),
    path.resolve(ROOT, "util", "navigation.ts"),
]);

async function* walk(dir) {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) yield* walk(full);
        else if (/\.(ts|tsx)$/.test(entry.name)) yield full;
    }
}

function transform(source) {
    let output = source;
    const log = [];

    // Strip `"use client"` or `'use client'` directive at top of file (allowing BOM/whitespace)
    const useClientRegex = /^\uFEFF?\s*(["'])use client\1\s*;?\s*\r?\n/;
    if (useClientRegex.test(output)) {
        output = output.replace(useClientRegex, "");
        log.push("use-client");
    }

    // Rewrite next/image -> @/components/common/Image
    if (/from\s+["']next\/image["']/.test(output)) {
        output = output.replace(/from\s+["']next\/image["']/g, 'from "@/components/common/Image"');
        log.push("next/image");
    }

    // Rewrite next/link -> @/components/common/Link
    if (/from\s+["']next\/link["']/.test(output)) {
        output = output.replace(/from\s+["']next\/link["']/g, 'from "@/components/common/Link"');
        log.push("next/link");
    }

    // Rewrite next/dynamic -> @/util/dynamic
    if (/from\s+["']next\/dynamic["']/.test(output)) {
        output = output.replace(/from\s+["']next\/dynamic["']/g, 'from "@/util/dynamic"');
        log.push("next/dynamic");
    }

    // Rewrite next/navigation -> @/util/navigation
    if (/from\s+["']next\/navigation["']/.test(output)) {
        output = output.replace(/from\s+["']next\/navigation["']/g, 'from "@/util/navigation"');
        log.push("next/navigation");
    }

    // Rewrite next/router (legacy Pages Router) -> @/util/navigation (same shim covers useRouter)
    if (/from\s+["']next\/router["']/.test(output)) {
        output = output.replace(/from\s+["']next\/router["']/g, 'from "@/util/navigation"');
        log.push("next/router");
    }

    // Rewrite absolute CSS imports from /public/... (Next.js style) -> relative /assets path (browsers handle via public/)
    // These are used in layout.tsx style imports; layout.tsx won't be ported, but for safety
    output = output.replace(/from\s+["']\/public\/(.*?)["']/g, 'from "/$1"');

    // Rewrite direct node_modules imports (Next.js-style "@/node_modules/xxx") -> bare package import
    if (/["']@\/node_modules\//.test(output)) {
        output = output.replace(/(["'])@\/node_modules\//g, "$1");
        log.push("node_modules-alias");
    }

    if (/from\s+["']next\/font/.test(output)) log.push("next/font-REMAINING");

    return { output, log };
}

async function main() {
    let touched = 0;
    let total = 0;
    let stripped = 0;
    const problems = [];

    for await (const file of walk(ROOT)) {
        if (SKIP.has(path.resolve(file))) continue;
        total++;
        const src = await fs.readFile(file, "utf8");
        const { output, log } = transform(src);
        if (output !== src) {
            await fs.writeFile(file, output, "utf8");
            touched++;
            if (log.includes("use-client")) stripped++;
        }
        if (log.some((x) => x.includes("REMAINING"))) {
            problems.push({ file: path.relative(ROOT, file), log });
        }
    }

    console.log(`Scanned ${total} files, rewrote ${touched}. Stripped "use client" from ${stripped}.`);
    if (problems.length) {
        console.log("\nRemaining Next.js-specific imports (need manual review):");
        for (const p of problems) console.log(` - ${p.file}: ${p.log.join(", ")}`);
    } else {
        console.log("No remaining Next.js-specific imports.");
    }
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
