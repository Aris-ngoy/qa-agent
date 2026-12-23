import {
	ApplicationMenu,
	BrowserView,
	BrowserWindow,
	type GpuWindow,
	Utils,
} from "electrobun/main";
import { isUIAvailable } from "electrobun/main/ui";
import type { DesktopRPC } from "../shared/rpc";
import type { YoqaUpdateStatus } from "../shared/yoqa-update";
import {
	getAndroidToolchainSnapshot,
	setAndroidToolchainSelection,
} from "./features/android-toolchain";
import { patchStoredSettings, readStoredSettings } from "./features/app-settings/store";
import {
	getCliEnvironmentSnapshot,
	installCli,
	installSkill,
	openSkillFolder,
} from "./features/cli-environment";
import {
	bringEverydayBrowserToFront,
	openRemoteDebuggingSetting,
} from "./features/everyday-browser";
import { getIosToolchainSnapshot, setIosToolchainSelection } from "./features/ios-toolchain";
import {
	ensureLocalServices,
	restartLocalRunner,
	runnerBaseUrl,
	stopLocalRunner,
	stopRunnerSidecar,
} from "./features/runner-sidecar";
import { applyWindowsWindowIcon } from "./features/windows-window-icon";
import {
	createYoqaUpdates,
	getYoqaVersionInfo,
	readYoqaUpdateSettings,
	writeYoqaUpdateSettings,
} from "./features/yoqa-update";
import { type YoqaGpuShellHandle, mountYoqaGpuShell } from "./ui/shell";
import { withNativeShellParam } from "./ui/shell-state";

const DOCS_QUICKSTART_URL = "https://yoqa.arisn.dev/docs/quickstart";

async function getMainViewUrl(): Promise<string> {
	const viteUrl = "http://localhost:5173";
	// Retry briefly so electrobun relaunches still pick up an already-running Vite
	for (let attempt = 0; attempt < 10; attempt++) {
		try {
			const response = await fetch(viteUrl);
			if (response.ok) {
				console.log("[yoqa desktop] loading UI from Vite HMR", viteUrl);
				return viteUrl;
			}
		} catch {
			// Vite HMR server not ready yet
		}
		await Bun.sleep(100);
	}
	console.log("[yoqa desktop] Vite HMR unavailable — using bundled views");
	return "views://mainview/index.html";
}

ApplicationMenu.setApplicationMenu([
	{
		submenu: [
			{ label: "About Yoqa", role: "about" },
			{ type: "separator" },
			{ label: "Quit", role: "quit", accelerator: "q" },
		],
	},
	{
		label: "Edit",
		submenu: [
			{ role: "undo" },
			{ role: "redo" },
			{ type: "separator" },
			{ role: "cut" },
			{ role: "copy" },
			{ role: "paste" },
			{ role: "selectAll" },
		],
	},
	{
		label: "Help",
		submenu: [{ label: "Documentation", action: "open-docs" }],
	},
]);

ApplicationMenu.on("application-menu-clicked", (event) => {
	const clicked = event as { data?: { action?: string } };
	if (clicked.data?.action === "open-docs") {
		Utils.openExternal(DOCS_QUICKSTART_URL);
	}
});

/** Set once the window / GPU shell exists; the controller pushes nothing before `start()`. */
let pushYoqaUpdateStatus: (status: YoqaUpdateStatus) => void = () => {};
const yoqaUpdates = await createYoqaUpdates((status) => pushYoqaUpdateStatus(status));

let activeWindow: BrowserWindow | GpuWindow | null = null;
let gpuShell: YoqaGpuShellHandle | null = null;

const mainRPC = BrowserView.defineRPC<DesktopRPC>({
	maxRequestTime: 60_000,
	handlers: {
		requests: {
			ping: () => "pong",
			getRunnerBaseUrl: () => runnerBaseUrl(),
			ensureLocalServices: () => ensureLocalServices(),
			stopLocalRunner: () => stopLocalRunner(),
			restartLocalRunner: () => restartLocalRunner(),
			getIosToolchain: () => getIosToolchainSnapshot(),
			setIosToolchainSelection: (params) => setIosToolchainSelection(params),
			getAndroidToolchain: () => getAndroidToolchainSnapshot(),
			setAndroidToolchainSelection: (params) => setAndroidToolchainSelection(params),
			getCliEnvironment: () => getCliEnvironmentSnapshot(),
			installCli: () => installCli(),
			installSkill: () => installSkill(),
			openSkillFolder: () => openSkillFolder(),
			openExternalUrl: ({ url }) => {
				let parsed: URL;
				try {
					parsed = new URL(url);
				} catch {
					return { ok: false };
				}
				if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
					return { ok: false };
				}
				return { ok: Utils.openExternal(parsed.toString()) };
			},
			openRemoteDebuggingSetting: ({ browserId }) => openRemoteDebuggingSetting(browserId),
			bringEverydayBrowserToFront: ({ browserId }) => bringEverydayBrowserToFront(browserId),
			minimizeWindow: () => {
				activeWindow?.minimize();
				return { ok: true };
			},
			toggleMaximizeWindow: () => {
				if (!activeWindow) return { maximized: false };
				if (activeWindow.isMaximized()) activeWindow.unmaximize();
				else activeWindow.maximize();
				return { maximized: activeWindow.isMaximized() };
			},
			closeWindow: () => {
				activeWindow?.close();
				return { ok: true };
			},
			getWindowState: () => ({ maximized: activeWindow?.isMaximized() ?? false }),
			getYoqaVersion: () => getYoqaVersionInfo(),
			getYoqaUpdateStatus: () => yoqaUpdates.status(),
			checkForYoqaUpdate: () => {
				// A download can outlast the RPC timeout, so answer now and push the result.
				void yoqaUpdates.checkNow();
				return yoqaUpdates.status();
			},
			restartForYoqaUpdate: () => {
				void yoqaUpdates.restart();
				return { ok: true };
			},
			getYoqaUpdateSettings: () => readYoqaUpdateSettings(),
			setYoqaUpdateSettings: (settings) => writeYoqaUpdateSettings(yoqaUpdates, settings),
			syncShellState: (state) => {
				gpuShell?.applySyncState(state);
				return { ok: true };
			},
			toggleNativeSidebar: () => ({ collapsed: gpuShell?.toggleSidebar() ?? false }),
		},
		messages: {
			log: ({ msg }) => {
				console.log("[webview]", msg);
			},
		},
	},
});

function shutdown(): void {
	stopRunnerSidecar();
	process.exit(0);
}

const mainViewUrl = await getMainViewUrl();
const storedSettings = await readStoredSettings();
const useGpuShell = process.env.YOQA_SHELL !== "webview" && isUIAvailable();

if (useGpuShell) {
	try {
		gpuShell = mountYoqaGpuShell({
			webviewUrl: withNativeShellParam(mainViewUrl),
			rpc: mainRPC,
			docsUrl: DOCS_QUICKSTART_URL,
			initialSidebarCollapsed: storedSettings.sidebarCollapsed === true,
			initialTheme: storedSettings.shellTheme ?? "dark",
			initialUpdateStatus: yoqaUpdates.status(),
			startServices: async () => {
				await ensureLocalServices();
			},
			onPersistSidebarCollapsed: (collapsed) => {
				void patchStoredSettings({ sidebarCollapsed: collapsed });
			},
			onPersistTheme: (shellTheme) => {
				void patchStoredSettings({ shellTheme });
			},
			onNavigate: (to) => {
				try {
					mainRPC.send.shellNavigate({ to });
				} catch {
					// Content webview is still mounting.
				}
			},
			onSelectApp: (appId) => {
				try {
					mainRPC.send.shellSelectApp({ appId });
				} catch {
					// Content webview is still mounting.
				}
			},
			onOpenAddApp: () => {
				try {
					mainRPC.send.shellOpenAddApp({});
				} catch {
					// Content webview is still mounting.
				}
			},
			onRestartForUpdate: () => yoqaUpdates.restart(),
			onClose: shutdown,
		});
		activeWindow = gpuShell.window;
		console.log("[yoqa desktop] started with Electrobun GPU UI shell");
	} catch (error) {
		console.warn(
			"[yoqa desktop] Electrobun GPU UI unavailable, falling back to BrowserWindow:",
			error,
		);
		gpuShell = null;
	}
}

if (!activeWindow) {
	const browserWindow: BrowserWindow = new BrowserWindow({
		title: "Yoqa",
		url: mainViewUrl,
		// Transparent titlebar so the app canvas paints under the traffic lights
		titleBarStyle: "hiddenInset",
		frame: {
			width: 1100,
			height: 720,
			x: 80,
			y: 80,
		},
		rpc: mainRPC,
	});
	browserWindow.on("close", () => {
		shutdown();
	});
	activeWindow = browserWindow;
	console.log("[yoqa desktop] started with BrowserWindow");
}

pushYoqaUpdateStatus = (status) => {
	gpuShell?.setUpdateStatus(status);
	try {
		mainRPC.send.yoqaUpdateStatus(status);
	} catch {
		// The webview isn't listening yet; it reads the snapshot when it mounts.
	}
};
yoqaUpdates.start();

// Windows: electrobun never sets a window icon, so the taskbar shows Bun's. The native
// window can appear a moment after the constructor returns, so retry briefly.
if (process.platform === "win32") {
	void (async () => {
		for (const delayMs of [0, 250, 1000, 3000]) {
			await Bun.sleep(delayMs);
			if ((await applyWindowsWindowIcon()) > 0) return;
		}
	})();
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
