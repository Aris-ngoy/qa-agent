import { Electroview } from "electrobun/view";
import type { AndroidToolchainSnapshot } from "../../shared/android-toolchain";
import type {
	CliEnvironmentSnapshot,
	InstallResult,
	InstallSkillResult,
	OpenPathResult,
} from "../../shared/cli-environment";
import type { IosToolchainPreferences, IosToolchainSnapshot } from "../../shared/ios-toolchain";
import type { DesktopRPC, EnsureLocalServicesResult, WindowState } from "../../shared/rpc";
import type { ShellNavPath, ShellSyncState } from "../../shared/shell";
import type {
	YoqaUpdateSettings,
	YoqaUpdateStatus,
	YoqaVersionInfo,
} from "../../shared/yoqa-update";

export type DesktopRpcClient = {
	request: {
		ping: () => Promise<string>;
		getRunnerBaseUrl: () => Promise<string>;
		ensureLocalServices: () => Promise<EnsureLocalServicesResult>;
		stopLocalRunner: () => Promise<{ ok: true }>;
		restartLocalRunner: () => Promise<EnsureLocalServicesResult>;
		getIosToolchain: () => Promise<IosToolchainSnapshot>;
		setIosToolchainSelection: (params: {
			xcodeDeveloperDir?: string | null;
		}) => Promise<IosToolchainPreferences>;
		getAndroidToolchain: () => Promise<AndroidToolchainSnapshot>;
		setAndroidToolchainSelection: (params: {
			sdkRoot?: string | null;
			javaHome?: string | null;
		}) => Promise<AndroidToolchainSnapshot>;
		getCliEnvironment: () => Promise<CliEnvironmentSnapshot>;
		installCli: () => Promise<InstallResult>;
		installSkill: () => Promise<InstallSkillResult>;
		openSkillFolder: () => Promise<OpenPathResult>;
		openExternalUrl: (params: { url: string }) => Promise<{ ok: boolean }>;
		openRemoteDebuggingSetting: (params: { browserId: string }) => Promise<OpenPathResult>;
		bringEverydayBrowserToFront: (params: { browserId: string }) => Promise<OpenPathResult>;
		minimizeWindow: () => Promise<{ ok: true }>;
		toggleMaximizeWindow: () => Promise<WindowState>;
		closeWindow: () => Promise<{ ok: true }>;
		getWindowState: () => Promise<WindowState>;
		getYoqaVersion: () => Promise<YoqaVersionInfo>;
		getYoqaUpdateStatus: () => Promise<YoqaUpdateStatus>;
		checkForYoqaUpdate: () => Promise<YoqaUpdateStatus>;
		restartForYoqaUpdate: () => Promise<{ ok: true }>;
		getYoqaUpdateSettings: () => Promise<YoqaUpdateSettings>;
		setYoqaUpdateSettings: (params: YoqaUpdateSettings) => Promise<YoqaUpdateSettings>;
		syncShellState: (params: ShellSyncState) => Promise<{ ok: true }>;
		toggleNativeSidebar: () => Promise<{ collapsed: boolean }>;
	};
};

/** Open an http(s) URL in the system browser via the Bun host. */
export async function openExternalUrl(url: string): Promise<void> {
	await getDesktopRpc().request.openExternalUrl({ url });
}

const yoqaUpdateListeners = new Set<(status: YoqaUpdateStatus) => void>();
const shellNavigateListeners = new Set<(to: ShellNavPath) => void>();
const shellSelectAppListeners = new Set<(appId: string) => void>();
const shellOpenAddAppListeners = new Set<() => void>();

/** Hear every Yoqa update snapshot the Bun host pushes. Returns the unsubscribe. */
export function onYoqaUpdateStatus(listener: (status: YoqaUpdateStatus) => void): () => void {
	yoqaUpdateListeners.add(listener);
	return () => {
		yoqaUpdateListeners.delete(listener);
	};
}

/** Hear navigation requests from the native Electrobun UI sidebar. */
export function onShellNavigate(listener: (to: ShellNavPath) => void): () => void {
	shellNavigateListeners.add(listener);
	return () => {
		shellNavigateListeners.delete(listener);
	};
}

/** Hear workspace selection changes from the native Electrobun UI sidebar. */
export function onShellSelectApp(listener: (appId: string) => void): () => void {
	shellSelectAppListeners.add(listener);
	return () => {
		shellSelectAppListeners.delete(listener);
	};
}

/** Hear "Add application" clicks from the native Electrobun UI sidebar. */
export function onShellOpenAddApp(listener: () => void): () => void {
	shellOpenAddAppListeners.add(listener);
	return () => {
		shellOpenAddAppListeners.delete(listener);
	};
}

const rpc = Electroview.defineRPC<DesktopRPC>({
	maxRequestTime: 60_000,
	handlers: {
		requests: {},
		messages: {
			yoqaUpdateStatus: (status) => {
				for (const listener of yoqaUpdateListeners) listener(status);
			},
			shellNavigate: ({ to }) => {
				for (const listener of shellNavigateListeners) listener(to);
			},
			shellSelectApp: ({ appId }) => {
				for (const listener of shellSelectAppListeners) listener(appId);
			},
			shellOpenAddApp: () => {
				for (const listener of shellOpenAddAppListeners) listener();
			},
		},
	},
});

const client = rpc as unknown as DesktopRpcClient;

let started = false;

export function initDesktopRpc(): DesktopRpcClient {
	if (!started) {
		new Electroview({ rpc });
		started = true;
	}
	return client;
}

export function getDesktopRpc(): DesktopRpcClient {
	return initDesktopRpc();
}
