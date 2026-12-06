import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const APP_DIR = path.join(ROOT, "..", "eventify_nextjs", "app");
const PAGES_OUT = path.join(ROOT, "src", "pages");

const toPascal = (s) =>
    s
        .split(/[-_]/)
        .filter(Boolean)
        .map((w) => w[0].toUpperCase() + w.slice(1))
        .join("");

const ensureDir = (p) => fs.mkdir(p, { recursive: true });
const exists = async (p) => {
    try {
        await fs.access(p);
        return true;
    } catch {
        return false;
    }
};

async function main() {
    await ensureDir(PAGES_OUT);
    const routes = [];

    // Root page -> Home.tsx at "/"
    const rootPage = path.join(APP_DIR, "page.tsx");
    if (await exists(rootPage)) {
        await fs.writeFile(
            path.join(PAGES_OUT, "Home.tsx"),
            await fs.readFile(rootPage, "utf8")
        );
        routes.push({ path: "/", importName: "Home", filename: "Home" });
    }

    // not-found.tsx -> NotFound.tsx
    const nfPath = path.join(APP_DIR, "not-found.tsx");
    if (await exists(nfPath)) {
        await fs.writeFile(
            path.join(PAGES_OUT, "NotFound.tsx"),
            await fs.readFile(nfPath, "utf8")
        );
    } else {
        // Write a minimal NotFound if not present
        await fs.writeFile(
            path.join(PAGES_OUT, "NotFound.tsx"),
            `import Link from "@/components/common/Link";

export default function NotFound() {
    return (
        <div style={{ padding: "120px 20px", textAlign: "center" }}>
            <h1>404</h1>
            <p>Page not found.</p>
            <Link href="/">Go home</Link>
        </div>
    );
}
`
        );
    }

    // loading.tsx -> PageLoader.tsx
    const loadingPath = path.join(APP_DIR, "loading.tsx");
    if (await exists(loadingPath)) {
        const src = await fs.readFile(loadingPath, "utf8");
        // Rename default export function name to PageLoader for clarity
        const renamed = src
            .replace(/export default function\s+\w+\s*\(/, "export default function PageLoader(")
            .replace(/export default function\s*\(/, "export default function PageLoader(");
        await fs.writeFile(path.join(PAGES_OUT, "PageLoader.tsx"), renamed);
    }

    const entries = await fs.readdir(APP_DIR, { withFileTypes: true });
    for (const e of entries) {
        if (!e.isDirectory()) continue;
        const pageFile = path.join(APP_DIR, e.name, "page.tsx");
        if (!(await exists(pageFile))) continue;
        const filename = toPascal(e.name);
        await fs.writeFile(
            path.join(PAGES_OUT, `${filename}.tsx`),
            await fs.readFile(pageFile, "utf8")
        );
        routes.push({ path: `/${e.name}`, importName: filename, filename });
    }

    routes.sort((a, b) => a.path.localeCompare(b.path));

    const imports = routes
        .map((r) => `import ${r.importName} from "@/pages/${r.filename}";`)
        .join("\n");
    const entriesCode = routes
        .map((r) => `    { path: ${JSON.stringify(r.path)}, element: <${r.importName} /> },`)
        .join("\n");

    const routerTsx = `import { createBrowserRouter } from "react-router-dom";
import NotFound from "@/pages/NotFound";
${imports}

export const router = createBrowserRouter([
${entriesCode}
    { path: "*", element: <NotFound /> },
]);
`;
    await fs.writeFile(path.join(ROOT, "src", "router.tsx"), routerTsx);
    console.log(
        `Generated ${routes.length} pages + NotFound + PageLoader; router.tsx written.`
    );
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
