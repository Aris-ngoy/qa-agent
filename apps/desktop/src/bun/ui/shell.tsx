/** @jsxImportSource electrobun/main/ui */
import { BrowserView, ContextMenu, type GpuWindow, Utils } from "electrobun/main";
import {
	Show,
	type UI,
	type UIEvent,
	type UINode,
	createUIWindow,
	live,
	memo,
	signal,
} from "electrobun/main/ui";
import type { ShellNavPath, ShellSyncState, ShellTheme } from "../../shared/shell";
import type { YoqaUpdateStatus } from "../../shared/yoqa-update";
import {
	type BootPhase,
	isShellNavActive,
	shellAppAvatarHex,
	shellAppInitials,
	shellUpdateBannerFor,
	splashPresentationFor,
} from "./shell-state";
import { YOQA_SHELL_CSS } from "./shell-styles";

const CONTEXT_SELECT_PREFIX = "yoqa-shell-select-app:";
const CONTEXT_ADD_APP_ACTION = "yoqa-shell-add-app";

type NavItemSpec = {
	label: string;
	to: ShellNavPath;
};

const NAV_ITEMS: readonly NavItemSpec[] = [
	{ label: "Test Cases", to: "/test-cases" },
	{ label: "Runs", to: "/runs" },
	{ label: "Auto", to: "/auto" },
	{ label: "Inspector", to: "/inspector" },
	{ label: "Configuration", to: "/configuration" },
	{ label: "Settings", to: "/settings" },
];

function YoqaMarkSvg(props: { class: string }) {
	return (
		<svg aria-label="Yoqa" class={props.class} role="img" viewBox="0 0 120 120">
			<path
				d="M30,25 L58,58"
				fill="none"
				stroke="#e3dbf7"
				stroke-linecap="round"
				stroke-width="26"
			/>
			<path
				d="M90,25 L58,58"
				fill="none"
				stroke="#e3dbf7"
				stroke-linecap="round"
				stroke-width="26"
			/>
			<path
				d="M58,55 L62,100"
				fill="none"
				stroke="#e3dbf7"
				stroke-linecap="round"
				stroke-width="26"
			/>
			<line stroke="#14131c" stroke-width="3" x1="35.6" x2="44" y1="31.6" y2="41.5" />
			<line stroke="#14131c" stroke-width="3" x1="44" x2="52.4" y1="41.5" y2="51.6" />
			<line stroke="#14131c" stroke-width="3" x1="52.4" x2="58" y1="51.6" y2="58" />
			<line stroke="#14131c" stroke-width="3" x1="83.6" x2="74" y1="31.6" y2="41.5" />
			<line stroke="#14131c" stroke-width="3" x1="74" x2="65.6" y1="41.5" y2="51.6" />
			<line stroke="#14131c" stroke-width="3" x1="65.6" x2="58" y1="51.6" y2="58" />
			<line stroke="#14131c" stroke-width="3" x1="58" x2="59.2" y1="58" y2="68.5" />
			<line stroke="#14131c" stroke-width="3" x1="59.2" x2="60.8" y1="68.5" y2="86.5" />
			<circle cx="35.6" cy="31.6" fill="#14131c" r="5" />
			<circle cx="44" cy="41.5" fill="#14131c" r="5" />
			<circle cx="52.4" cy="51.6" fill="#14131c" r="5" />
			<circle cx="83.6" cy="31.6" fill="#14131c" r="5" />
			<circle cx="74" cy="41.5" fill="#14131c" r="5" />
			<circle cx="65.6" cy="51.6" fill="#14131c" r="5" />
			<circle cx="58" cy="58" fill="#14131c" r="6" />
			<circle cx="59.2" cy="68.5" fill="#14131c" r="5" />
			<circle cx="60.8" cy="86.5" fill="#14131c" r="5" />
		</svg>
	);
}

function NavIconSvg(props: { to: ShellNavPath }) {
	switch (props.to) {
		case "/test-cases":
			return (
				<svg
					aria-hidden="true"
					fill="none"
					height="16"
					stroke="currentColor"
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="1.8"
					viewBox="0 0 24 24"
					width="16"
				>
					<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01" />
				</svg>
			);
		case "/runs":
			return (
				<svg
					aria-hidden="true"
					fill="none"
					height="16"
					stroke="currentColor"
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="1.8"
					viewBox="0 0 24 24"
					width="16"
				>
					<path d="M7 4.5v15l12-7.5z" />
				</svg>
			);
		case "/auto":
			return (
				<svg
					aria-hidden="true"
					fill="none"
					height="16"
					stroke="currentColor"
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="1.8"
					viewBox="0 0 24 24"
					width="16"
				>
					<path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l.9-4.4A8 8 0 1 1 20 12z" />
					<path d="M9 12h.01M12 12h.01M15 12h.01" />
				</svg>
			);
		case "/inspector":
			return (
				<svg
					aria-hidden="true"
					fill="none"
					height="16"
					stroke="currentColor"
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="1.8"
					viewBox="0 0 24 24"
					width="16"
				>
					<path d="M12 3l9 9-9 9-9-9z" />
					<circle cx="12" cy="12" r="2.5" />
				</svg>
			);
		case "/configuration":
			return (
				<svg
					aria-hidden="true"
					fill="none"
					height="16"
					stroke="currentColor"
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="1.8"
					viewBox="0 0 24 24"
					width="16"
				>
					<path d="M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4" />
				</svg>
			);
		default:
			return (
				<svg
					aria-hidden="true"
					fill="none"
					height="16"
					stroke="currentColor"
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="1.8"
					viewBox="0 0 24 24"
					width="16"
				>
					<path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" />
					<path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9c.2.6.7 1.1 1.5 1.1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" />
				</svg>
			);
	}
}

export type YoqaGpuShellOptions = {
	webviewUrl: string;
	rpc: NonNullable<ConstructorParameters<typeof BrowserView>[0]>["rpc"];
	docsUrl: string;
	initialSidebarCollapsed: boolean;
	initialTheme: ShellTheme;
	initialUpdateStatus: YoqaUpdateStatus;
	startServices: () => Promise<void>;
	onPersistSidebarCollapsed: (collapsed: boolean) => void;
	onPersistTheme: (theme: ShellTheme) => void;
	onNavigate: (to: ShellNavPath) => void;
	onSelectApp: (appId: string) => void;
	onOpenAddApp: () => void;
	onRestartForUpdate: () => Promise<void>;
	onClose: () => void;
};

export type YoqaGpuShellHandle = {
	window: GpuWindow;
	ui: UI;
	applySyncState: (state: ShellSyncState) => void;
	setUpdateStatus: (status: YoqaUpdateStatus) => void;
	toggleSidebar: () => boolean;
	dispose: () => void;
};

/**
 * Mount the native Electrobun GPU UI shell (`GpuWindow` + `electrobun/main/ui`) with the
 * React page surface anchored inside its main content slot via `ui.anchor()`.
 */
export function mountYoqaGpuShell(options: YoqaGpuShellOptions): YoqaGpuShellHandle {
	const [bootPhase, setBootPhase] = signal<BootPhase>("starting");
	const [bootError, setBootError] = signal<string | null>(null);
	const [bootReady, setBootReady] = signal(false);

	const [collapsed, setCollapsed] = signal(options.initialSidebarCollapsed);
	const [syncState, setSyncState] = signal<ShellSyncState>({
		activePath: "/",
		theme: options.initialTheme,
		apps: [],
		selectedAppId: null,
		isRunLive: false,
	});
	const [updateStatus, setUpdateStatus] = signal<YoqaUpdateStatus>(options.initialUpdateStatus);
	const [restartingUpdate, setRestartingUpdate] = signal(false);
	const [maximized, setMaximized] = signal(false);

	const splash = memo(() => splashPresentationFor(bootPhase(), bootError()));
	const banner = memo(() => shellUpdateBannerFor(updateStatus(), restartingUpdate()));
	const selectedApp = memo(() => {
		const state = syncState();
		return state.apps.find((app) => app.id === state.selectedAppId) ?? null;
	});
	const appLabel = memo(() => selectedApp()?.name ?? "Yoqa");
	const appColor = memo(() => {
		const state = syncState();
		return shellAppAvatarHex(state.apps, state.selectedAppId);
	});
	const appInitials = memo(() => shellAppInitials(appLabel()));

	let contentSlotEl: UINode | null = null;
	let contentView: BrowserView | null = null;
	let stopAnchor: (() => void) | null = null;
	let resolveWebviewReady: (() => void) | null = null;
	let webviewReadyResolved = false;
	const markWebviewReady = () => {
		if (webviewReadyResolved) return;
		webviewReadyResolved = true;
		resolveWebviewReady?.();
		resolveWebviewReady = null;
	};
	const webviewReady = new Promise<void>((resolve) => {
		resolveWebviewReady = resolve;
	});

	const uiWindow = createUIWindow({
		title: "Yoqa",
		width: 1100,
		height: 720,
		x: 80,
		y: 80,
		titleBarStyle: "hiddenInset",
		background: "#14131c",
		dark: options.initialTheme === "dark",
		css: YOQA_SHELL_CSS,
	});

	const { window: gpuWindow, ui } = uiWindow;

	const toggleSidebar = (): boolean => {
		const next = !collapsed();
		setCollapsed(next);
		options.onPersistSidebarCollapsed(next);
		return next;
	};

	const openWorkspaceContextMenu = () => {
		if (process.platform === "linux") {
			if (collapsed()) toggleSidebar();
			return;
		}
		const state = syncState();
		const items =
			state.apps.length > 0
				? state.apps.map((app) => ({
						type: "normal" as const,
						label: app.name,
						action: `${CONTEXT_SELECT_PREFIX}${app.id}`,
						checked: app.id === state.selectedAppId,
					}))
				: [{ type: "normal" as const, label: "No applications yet", enabled: false }];
		ContextMenu.showContextMenu([
			...items,
			{ type: "separator" },
			{ type: "normal", label: "Add application...", action: CONTEXT_ADD_APP_ACTION },
		]);
	};

	ContextMenu.on("context-menu-clicked", (event) => {
		const clicked = event as { data?: { action?: string } };
		const action = clicked.data?.action;
		if (!action) return;
		if (action === CONTEXT_ADD_APP_ACTION) {
			options.onOpenAddApp();
		} else if (action.startsWith(CONTEXT_SELECT_PREFIX)) {
			options.onSelectApp(action.slice(CONTEXT_SELECT_PREFIX.length));
		}
	});

	const ensureContentViewMounted = () => {
		if (!contentView) {
			contentView = new BrowserView({
				windowId: gpuWindow.id,
				url: options.webviewUrl,
				frame: { x: -10, y: -10, width: 1, height: 1 },
				autoResize: false,
				rpc: options.rpc,
			});
			contentView.on("dom-ready", () => {
				// Fallback if RPC takes longer than DOM load so splash never stalls.
				setTimeout(markWebviewReady, 400);
			});
		}
		if (contentSlotEl && !stopAnchor) {
			stopAnchor = ui.anchor(contentSlotEl, contentView);
		}
	};

	let bootToken = 0;
	const runBoot = () => {
		const token = ++bootToken;
		setBootError(null);
		setBootPhase("starting");
		void (async () => {
			try {
				await options.startServices();
				if (token !== bootToken) return;
				setBootPhase("loading");
				ensureContentViewMounted();
				// Keep the GPU splash visible while the hidden BrowserView loads Vite/React
				// so the user never sees a blank white WKWebView flash.
				await Promise.race([webviewReady, Bun.sleep(4_000)]);
				if (token !== bootToken) return;
				setBootPhase("ready");
				await Bun.sleep(150);
				if (token !== bootToken) return;
				setBootReady(true);
			} catch (error) {
				if (token !== bootToken) return;
				setBootPhase("error");
				setBootError(error instanceof Error ? error.message : "Boot checks failed.");
			}
		})();
	};

	const attachContentView = (el: UINode) => {
		contentSlotEl = el;
		if (contentView && !stopAnchor) {
			stopAnchor = ui.anchor(el, contentView);
		}
	};

	const handleRestartUpdate = () => {
		if (restartingUpdate()) return;
		setRestartingUpdate(true);
		void options.onRestartForUpdate().finally(() => setRestartingUpdate(false));
	};

	const isWindows = process.platform === "win32";

	function WindowsCaptionControls() {
		return (
			<div class="win-controls">
				<button
					aria-label="Minimize"
					class="win-btn"
					onClick={() => gpuWindow.minimize()}
					title="Minimize"
					type="button"
				>
					<svg
						aria-hidden="true"
						fill="none"
						height="10"
						stroke="currentColor"
						stroke-width="1"
						viewBox="0 0 10 10"
						width="10"
					>
						<path d="M0 5.5h10" />
					</svg>
				</button>
				<button
					aria-label={live(() => (maximized() ? "Restore" : "Maximize"))}
					class="win-btn"
					onClick={() => {
						if (gpuWindow.isMaximized()) gpuWindow.unmaximize();
						else gpuWindow.maximize();
						setMaximized(gpuWindow.isMaximized());
					}}
					title={live(() => (maximized() ? "Restore" : "Maximize"))}
					type="button"
				>
					<Show
						fallback={
							<svg
								aria-hidden="true"
								fill="none"
								height="10"
								stroke="currentColor"
								stroke-width="1"
								viewBox="0 0 10 10"
								width="10"
							>
								<rect height="9" width="9" x="0.5" y="0.5" />
							</svg>
						}
						when={live(maximized)}
					>
						<svg
							aria-hidden="true"
							fill="none"
							height="10"
							stroke="currentColor"
							stroke-width="1"
							viewBox="0 0 10 10"
							width="10"
						>
							<path d="M2.5 2.5V.5h7v7h-2" />
							<rect height="7" width="7" x="0.5" y="2.5" />
						</svg>
					</Show>
				</button>
				<button
					aria-label="Close"
					class="win-btn is-close"
					onClick={() => gpuWindow.close()}
					title="Close"
					type="button"
				>
					<svg
						aria-hidden="true"
						fill="none"
						height="10"
						stroke="currentColor"
						stroke-width="1"
						viewBox="0 0 10 10"
						width="10"
					>
						<path d="M.5.5l9 9M9.5.5l-9 9" />
					</svg>
				</button>
			</div>
		);
	}

	function BootSplash() {
		return (
			<div class="splash">
				<div class="splash-center">
					<div class="splash-card">
						<YoqaMarkSvg class="splash-mark" />
						<p class="splash-subtitle">Local QA host · Workspace</p>

						<div class="splash-progress-wrap">
							<div class="splash-track">
								<div class="splash-fill" style={live(() => `width: ${splash().progress}%`)} />
							</div>
							<p
								class={live(() => (splash().isError ? "splash-status is-error" : "splash-status"))}
							>
								{live(() => splash().statusText)}
							</p>
						</div>

						<Show when={live(() => splash().isError)}>
							<div class="splash-retry-wrap">
								<button class="splash-retry-btn" onClick={runBoot} type="button">
									Retry
								</button>
							</div>
						</Show>
					</div>
				</div>
				<p class="splash-footer">Phase 1 · local only</p>
			</div>
		);
	}

	function UpdateBanner() {
		return (
			<Show when={live(() => banner() !== null)}>
				<div
					class={live(() =>
						banner()?.kind === "failed" ? "update-banner is-failed" : "update-banner is-ready",
					)}
				>
					<div class="update-copy">
						<span class="update-headline">{live(() => banner()?.headline ?? "")}</span>
						<button
							class="update-link"
							onClick={() => {
								const url = banner()?.linkUrl;
								if (url) Utils.openExternal(url);
							}}
							type="button"
						>
							{live(() => banner()?.linkLabel ?? "")}
						</button>
					</div>
					<Show when={live(() => banner()?.kind === "ready")}>
						<div class="update-actions">
							<Show
								when={live(() => {
									const current = banner();
									return current?.kind === "ready" && current.heldReason !== null;
								})}
							>
								<span class="update-held">
									{live(() => {
										const current = banner();
										return current?.kind === "ready" ? (current.heldReason ?? "") : "";
									})}
								</span>
							</Show>
							<button
								class="update-restart-btn"
								disabled={live(() => {
									const current = banner();
									return current?.kind === "ready" ? current.restartDisabled : true;
								})}
								onClick={handleRestartUpdate}
								type="button"
							>
								{live(() => (restartingUpdate() ? "Restarting..." : "Restart"))}
							</button>
						</div>
					</Show>
				</div>
			</Show>
		);
	}

	function Sidebar() {
		return (
			<aside class={live(() => (collapsed() ? "side-menu is-collapsed" : "side-menu"))}>
				<div class={live(() => (collapsed() ? "brand-row is-collapsed" : "brand-row"))}>
					<div class="brand-id">
						<YoqaMarkSvg class="brand-mark" />
						<Show when={live(() => !collapsed())}>
							<span class="brand-title">Yoqa</span>
						</Show>
					</div>
					<button
						aria-label={live(() => (collapsed() ? "Expand side menu" : "Collapse side menu"))}
						class="icon-btn"
						onClick={toggleSidebar}
						title={live(() => (collapsed() ? "Expand side menu (⌘B)" : "Collapse side menu (⌘B)"))}
						type="button"
					>
						<svg
							aria-hidden="true"
							fill="none"
							height="16"
							stroke="currentColor"
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="1.8"
							viewBox="0 0 24 24"
							width="16"
						>
							<rect height="16" rx="3" width="18" x="3" y="4" />
							<path d="M9 4v16" />
						</svg>
					</button>
				</div>

				<Show
					fallback={
						<button
							aria-label={live(() => `Workspace: ${appLabel()}. Switch application`)}
							class="workspace-btn"
							onClick={openWorkspaceContextMenu}
							type="button"
						>
							<span class="workspace-copy">
								<span class="workspace-label">Workspace</span>
								<span class="workspace-name">{live(appLabel)}</span>
							</span>
							<span class="workspace-chevron">
								<svg
									aria-hidden="true"
									fill="none"
									height="16"
									stroke="currentColor"
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="1.75"
									viewBox="0 0 24 24"
									width="16"
								>
									<path d="M8 9l4-4 4 4M8 15l4 4 4-4" />
								</svg>
							</span>
						</button>
					}
					when={live(collapsed)}
				>
					<button
						aria-label={live(() => `Workspace: ${appLabel()}. Switch application`)}
						class="workspace-avatar-btn"
						onClick={openWorkspaceContextMenu}
						style={live(() => `background: ${appColor()}`)}
						title={live(() => appLabel())}
						type="button"
					>
						{live(appInitials)}
					</button>
				</Show>

				<nav class="nav-list">
					{NAV_ITEMS.map((item) => {
						const isActive = memo(() => isShellNavActive(item.to, syncState().activePath));
						const showLiveBadge = memo(() => item.to === "/runs" && syncState().isRunLive);
						return (
							<button
								aria-label={item.label}
								class={live(() => {
									const classes = ["nav-item"];
									if (collapsed()) classes.push("is-collapsed");
									if (isActive()) classes.push("is-active");
									return classes.join(" ");
								})}
								key={item.to}
								onClick={() => options.onNavigate(item.to)}
								title={item.label}
								type="button"
							>
								<span class="nav-icon-wrap">
									<NavIconSvg to={item.to} />
									<Show when={live(() => collapsed() && showLiveBadge())}>
										<span class="nav-dot" />
									</Show>
								</span>
								<Show when={live(() => !collapsed())}>
									<span class="nav-label">{item.label}</span>
								</Show>
								<Show when={live(() => !collapsed() && showLiveBadge())}>
									<span class="nav-badge">1</span>
								</Show>
							</button>
						);
					})}
				</nav>

				<div class={live(() => (collapsed() ? "side-footer is-collapsed" : "side-footer"))}>
					<button
						aria-label="Add application"
						class="add-app-ring"
						onClick={() => options.onOpenAddApp()}
						title="Add application"
						type="button"
					>
						<span class="add-app-dot">
							<svg
								aria-hidden="true"
								fill="none"
								height="16"
								stroke="currentColor"
								stroke-linecap="round"
								stroke-width="2.4"
								viewBox="0 0 24 24"
								width="16"
							>
								<path d="M12 5v14M5 12h14" />
							</svg>
						</span>
					</button>

					<button
						aria-label="Docs"
						class={live(() => (collapsed() ? "docs-btn is-collapsed" : "docs-btn"))}
						onClick={() => Utils.openExternal(options.docsUrl)}
						title="Docs"
						type="button"
					>
						<svg
							aria-hidden="true"
							fill="none"
							height="16"
							stroke="currentColor"
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="1.8"
							viewBox="0 0 24 24"
							width="16"
						>
							<path d="M4 4h10l6 6v10H4z" />
							<path d="M14 4v6h6" />
						</svg>
						<Show when={live(() => !collapsed())}>
							<span>Docs</span>
						</Show>
					</button>

					<Show
						fallback={
							<div class="phase-row">
								<span class="phase-dot" />
								<span>Phase 1 · local only</span>
							</div>
						}
						when={live(collapsed)}
					>
						<span class="phase-dot" title="Phase 1 · local only" />
					</Show>
				</div>
			</aside>
		);
	}

	function App() {
		return (
			<div class="shell-root" data-theme={live(() => syncState().theme)}>
				<div class="titlebar">
					<Show when={isWindows}>
						<WindowsCaptionControls />
					</Show>
				</div>

				<Show when={live(() => !bootReady())}>
					<BootSplash />
				</Show>

				<div class={live(() => (bootReady() ? "dashboard" : "dashboard is-hidden"))}>
					<Sidebar />
					<div class="main-column">
						<UpdateBanner />
						<div class="content-slot" ref={attachContentView} />
					</div>
				</div>
			</div>
		);
	}

	ui.render(App);

	// ⌘B / Ctrl+B collapses the native sidebar when focus is in the GPU shell.
	ui.body.addEventListener("keydown", (event: UIEvent) => {
		const key = (event.key ?? "").toLowerCase();
		if (key === "b" && (event.metaKey || event.ctrlKey) && !event.shiftKey && !event.altKey) {
			toggleSidebar();
		}
	});

	gpuWindow.on("close", () => {
		stopAnchor?.();
		stopAnchor = null;
		options.onClose();
	});

	runBoot();

	return {
		window: gpuWindow,
		ui,
		applySyncState: (next) => {
			const prevTheme = syncState().theme;
			setSyncState(next);
			ui.setDark(next.theme === "dark");
			if (next.theme !== prevTheme) {
				options.onPersistTheme(next.theme);
			}
			markWebviewReady();
		},
		setUpdateStatus: (status) => {
			setUpdateStatus(status);
		},
		toggleSidebar,
		dispose: () => {
			stopAnchor?.();
			stopAnchor = null;
			uiWindow.dispose();
		},
	};
}
