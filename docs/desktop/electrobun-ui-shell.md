# Electrobun GPU UI shell (hybrid anchored webview)

## Goal

Move Yoqa Desktop's window chrome onto **Electrobun UI** (`electrobun/main/ui`, rendered directly to the GPU via Dawn in a `GpuWindow`) while anchoring the existing React page surface (`BrowserView`) inside the main content slot via `ui.anchor()`, so we get native GPU chrome right away and can migrate individual screens off the webview incrementally.

## Plan summary

- **Hybrid GPU shell + anchored `BrowserView`:** `createUIWindow` owns the `GpuWindow` (`titleBarStyle: "hiddenInset"`), the boot splash, the drag titlebar + Windows caption controls, the collapsible sidebar, and the Yoqa update banner. The React content surface loads in a `BrowserView` anchored over `.content-slot` with `ui.anchor(el, contentView)` and `?shell=native`.
- **Zero-duplication webview integration:** when `?shell=native` is present, the React webview skips its own `BootGate`, `SideMenu`, `YoqaUpdateBanner`, and `WindowControls`, keeping `SessionBar`, `<main>` pages, and `AddApplicationModal`. Standalone Chromium / Playwright E2E (`desktop-e2e.yml`) and the `BrowserWindow` fallback (`YOQA_SHELL=webview` or `!isUIAvailable()`) keep the full webview shell unchanged.
- **No overlapping GPU popovers over the `BrowserView`:** native `BrowserView` layers draw above the GPU UI surface, so the expanded workspace switcher uses an engine `<select>` inside the 244 px sidebar, the collapsed icon rail opens a native OS `ContextMenu` (which draws above all views), and the `+` Add Application button triggers the existing validated `AddApplicationModal` in the content webview.
- **Rejected for this step:** a big-bang rewrite of all 255 React/HeroUI/TanStack/CodeMirror files into Warren JSX, because `electrobun/main/ui` is still marked experimental in 2.0.8 and lacks network `<img>` (MJPEG streams) and CodeMirror DOM APIs.

## What shipped

- [`apps/desktop/electrobun.config.ts`](../../apps/desktop/electrobun.config.ts) — enabled `bundleWGPU: true` on `mac`, `win`, and `linux`.
- [`apps/desktop/tsconfig.bun.json`](../../apps/desktop/tsconfig.bun.json) — configured `jsx: "react-jsx"` and `jsxImportSource: "electrobun/main/ui"` (paired with `/** @jsxImportSource electrobun/main/ui */` pragma in `shell.tsx` so Bun bundles main-process JSX with Warren, not React).
- [`apps/desktop/src/shared/shell.ts`](../../apps/desktop/src/shared/shell.ts) & [`apps/desktop/src/shared/rpc.ts`](../../apps/desktop/src/shared/rpc.ts) — `syncShellState` / `toggleNativeSidebar` requests and `shellNavigate` / `shellSelectApp` / `shellOpenAddApp` host → webview messages.
- [`apps/desktop/src/bun/ui/shell.tsx`](../../apps/desktop/src/bun/ui/shell.tsx), [`shell-styles.ts`](../../apps/desktop/src/bun/ui/shell-styles.ts), [`shell-state.ts`](../../apps/desktop/src/bun/ui/shell-state.ts) (tested in [`shell-state.test.ts`](../../apps/desktop/src/bun/ui/shell-state.test.ts)) — native GPU `BootSplash` (runs `ensureLocalServices()` directly in Bun), light/dark theme-synced `Sidebar` (persisting `sidebarCollapsed` in `settings.json`, `⌘B` / `Ctrl+B`), `UpdateBanner` (wired directly to `yoqaUpdates`), Windows caption controls, and `ui.anchor()` for the `BrowserView`.
- [`apps/desktop/src/bun/index.ts`](../../apps/desktop/src/bun/index.ts) — launches the Electrobun GPU UI shell when `isUIAvailable()` is true (unless `YOQA_SHELL=webview`), falling back to `BrowserWindow` otherwise.
- [`apps/desktop/src/mainview/app/native-shell.ts`](../../apps/desktop/src/mainview/app/native-shell.ts), [`native-shell-bridge.tsx`](../../apps/desktop/src/mainview/app/native-shell-bridge.tsx), [`shell.tsx`](../../apps/desktop/src/mainview/app/shell.tsx), [`main.tsx`](../../apps/desktop/src/mainview/main.tsx), and [`e2e/stub-desktop-rpc.ts`](../../apps/desktop/e2e/stub-desktop-rpc.ts).

## How to verify

1. `bun run lint:ci`, `bun run check`, `bun test apps/desktop/src`.
2. `bun run desktop` (or `cd apps/desktop && bun run prepare:electrobun && bunx vite build && bunx electrobun build --env=dev`):
   - Startup log prints `[yoqa desktop] started with Electrobun GPU UI shell`.
   - Native GPU splash appears while the local runner starts, then reveals the GPU sidebar + anchored content webview.
   - Toggling Light/Dark in Settings updates both the GPU shell and the anchored webview; `⌘B` collapses/expands the GPU sidebar and smoothly resizes the anchored webview; clicking nav items, workspace switcher, `+` Add application, and Docs all work.
   - `YOQA_SHELL=webview bun run desktop` falls back to the classic `BrowserWindow`.
3. `cd apps/desktop && bunx vite build --config vite.e2e.config.ts` — verifies Playwright/Yoqa webview E2E builds cleanly with the full webview shell.

## Follow-ups

- Migrate individual low-DOM screens (e.g. Settings, Diagnostics/Doctor, Welcome/Apps) into Electrobun UI views behind the GPU sidebar, keeping `BrowserView` anchored only for browser-heavy pages (Inspector's live MJPEG stream + CodeMirror 6 YAML editor).
- Measure Dawn (`bundleWGPU: true`) installer/delta-patch size impact on the `Release Desktop` PR run across macOS ARM64 and Windows x64.
