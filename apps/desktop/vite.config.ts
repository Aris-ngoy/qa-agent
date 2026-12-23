import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { type Alias, type Plugin, defineConfig } from "vite";

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const workspacePackages = path.resolve(rootDir, "../../packages");
const devkitDir = path.resolve(rootDir, ".hutch/devkit");

/**
 * Map Electrobun 2.x SDK specifiers to the Hutch-projected `.hutch/devkit` sysroot.
 * Returns `[]` when the devkit is absent (for example in the stubbed Playwright e2e job,
 * which replaces `@/app/desktop-rpc` and never imports `electrobun/view`).
 */
function electrobunDevkitAliases(devkitRoot: string): Alias[] {
	const packagePath = path.resolve(devkitRoot, "package.json");
	if (!existsSync(packagePath)) return [];
	const apiRoot = path.resolve(devkitRoot, "api");
	const manifest = JSON.parse(readFileSync(packagePath, "utf8")) as {
		exports?: Record<string, unknown>;
	};
	if (!manifest.exports || Array.isArray(manifest.exports)) return [];

	const aliases: Alias[] = [];
	for (const [subpath, target] of Object.entries(manifest.exports)) {
		if ((subpath !== "." && !subpath.startsWith("./")) || typeof target !== "string") continue;
		if (!target.startsWith("./api/")) continue;
		const replacement = path.resolve(devkitRoot, target);
		const rel = path.relative(apiRoot, replacement);
		if (rel === ".." || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel)) continue;
		const specifier = subpath === "." ? "electrobun" : `electrobun/${subpath.slice(2)}`;
		aliases.push({
			find: new RegExp(`^${specifier.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`),
			replacement,
		});
	}
	return aliases;
}

/** Dev only: print the webview's `devLog`/`devError` lines (sent over the HMR socket) here. */
function webviewDevLog(): Plugin {
	return {
		name: "yoqa-webview-dev-log",
		apply: "serve",
		configureServer(server) {
			server.ws.on(
				"yoqa:dev-log",
				(payload: { level?: string; message?: string; data?: unknown }) => {
					const data =
						payload.data === undefined ? "" : ` ${JSON.stringify(payload.data, null, 2)}`;
					const line = `[yoqa:webview] ${payload.message ?? ""}${data}`;
					if (payload.level === "error") console.error(line);
					else console.log(line);
				},
			);
		},
	};
}

export default defineConfig({
	plugins: [
		// React Compiler memoizes components and hooks at build time (React 19 target).
		react({ babel: { plugins: ["babel-plugin-react-compiler"] } }),
		tailwindcss(),
		webviewDevLog(),
	],
	base: "./",
	resolve: {
		// Point at package sources so HMR watches them (not node_modules symlinks),
		// and map Electrobun 2.x SDK imports to the Hutch-projected `.hutch/devkit`.
		alias: [
			...electrobunDevkitAliases(devkitDir),
			{ find: "@", replacement: path.resolve(rootDir, "src/mainview") },
			{
				find: "@yoqa/ui/styles.css",
				replacement: path.resolve(workspacePackages, "ui/src/styles.css"),
			},
			{ find: "@yoqa/ui", replacement: path.resolve(workspacePackages, "ui/src") },
			{
				find: "@yoqa/runner-client",
				replacement: path.resolve(workspacePackages, "runner-client/src"),
			},
		],
	},
	build: {
		outDir: "dist",
		emptyOutDir: true,
	},
	server: {
		port: 5173,
		strictPort: true,
		watch: {
			// electrobun writes temp `.bun-build` files and its build output next to this config;
			// Windows locks them while they are written, and watching them crashes Vite with EBUSY.
			ignored: ["**/*.bun-build", "**/build/**", "**/.hutch/**", "**/.cottontail-tmp/**"],
		},
		fs: {
			// Monorepo: deps are hoisted to the repo root node_modules
			allow: [rootDir, workspacePackages, path.resolve(rootDir, "../..")],
		},
	},
});
