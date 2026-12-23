/**
 * Stylesheet for the Electrobun GPU UI shell (`electrobun/main/ui`).
 * Mirrors Yoqa's light & dark palette from `packages/ui/src/styles.css` and
 * `apps/desktop/src/mainview/styles.css`.
 */
export const YOQA_SHELL_CSS = /* css */ `
	:root {
		--bg: #e8ecf6;
		--on-surface: #1a1a1e;
		--sidebar: #1a1a1e;
		--sidebar-fg: #ffffff;
		--sidebar-muted: #8a8a90;
		--sidebar-border: rgba(255, 255, 255, 0.1);
		--sidebar-card: rgba(255, 255, 255, 0.08);
		--sidebar-card-border: rgba(255, 255, 255, 0.15);
		--sidebar-hover: rgba(255, 255, 255, 0.1);
		--sidebar-active: rgba(255, 255, 255, 0.12);
		--violet: #6d4fd8;
		--on-violet: #ffffff;
		--warning: #c4a035;
		--secondary-container: #c5ebe0;
		--on-secondary-container: #1f6b52;
		--error-container: #f9d4d4;
		--on-error-container: #8a2a2a;
		--primary: #1a1a1e;
		--on-primary: #ffffff;
		--danger: #d45a5a;
		--on-danger: #ffffff;
		--splash: #14131c;
		--on-splash: #ffffff;
		--splash-track: #2a2836;
		--splash-accent: #e3dbf7;
		--splash-muted: #8a8792;
		--splash-subtle: #7d7889;
		--splash-faint: #5c5865;
		--radius: 12px;
	}

	* {
		box-sizing: border-box;
	}

	html,
	body {
		margin: 0;
		padding: 0;
		height: 100vh;
		width: 100vw;
		overflow: hidden;
		font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
		color: var(--on-surface);
		background: var(--splash);
	}

	/* Dark theme */
	.shell-root[data-theme="dark"] {
		--bg: #12131a;
		--on-surface: #ececf1;
		--sidebar: #1e2030;
		--sidebar-fg: #ececf1;
		--sidebar-muted: #9a9eab;
		--sidebar-border: rgba(236, 236, 241, 0.1);
		--sidebar-card: rgba(236, 236, 241, 0.08);
		--sidebar-card-border: rgba(236, 236, 241, 0.15);
		--sidebar-hover: rgba(236, 236, 241, 0.1);
		--sidebar-active: rgba(236, 236, 241, 0.12);
		--violet: #9d85f0;
		--on-violet: #14102a;
		--warning: #d4b04a;
		--secondary-container: #1f4a3c;
		--on-secondary-container: #bfe9da;
		--error-container: #4a2323;
		--on-error-container: #f9d4d4;
		--primary: #ececf1;
		--on-primary: #12131a;
		--danger: #e57373;
		--on-danger: #1c0c0c;
	}

	.shell-root {
		position: relative;
		width: 100%;
		height: 100%;
		display: flex;
		flex-direction: column;
		color: var(--on-surface);
		background:
			radial-gradient(ellipse 80% 60% at 20% 10%, rgba(201, 184, 232, 0.35), transparent 55%),
			radial-gradient(ellipse 70% 50% at 85% 20%, rgba(168, 213, 196, 0.28), transparent 50%),
			radial-gradient(ellipse 60% 45% at 60% 90%, rgba(232, 180, 196, 0.22), transparent 45%),
			linear-gradient(160deg, #e4e8f4 0%, #eef0f8 45%, #e8ecf6 100%);
	}

	.shell-root[data-theme="dark"] {
		background:
			radial-gradient(ellipse 80% 60% at 20% 10%, rgba(110, 90, 170, 0.28), transparent 55%),
			radial-gradient(ellipse 70% 50% at 85% 20%, rgba(60, 120, 100, 0.2), transparent 50%),
			radial-gradient(ellipse 60% 45% at 60% 90%, rgba(150, 80, 110, 0.16), transparent 45%),
			linear-gradient(160deg, #101119 0%, #14161f 45%, #12131a 100%);
	}

	/* --- Boot splash --- */
	.splash {
		position: fixed;
		inset: 0;
		display: flex;
		flex-direction: column;
		background: var(--splash);
		color: var(--on-splash);
		padding: 48px 32px 32px;
		-webkit-app-region: drag;
		z-index: 20;
	}

	.splash-center {
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	.splash-card {
		width: 100%;
		max-width: 280px;
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.splash-mark {
		width: 72px;
		height: 72px;
		margin-bottom: 20px;
	}

	.splash-subtitle {
		margin: 0;
		font-size: 14px;
		line-height: 20px;
		color: var(--splash-muted);
		text-align: center;
	}

	.splash-progress-wrap {
		margin-top: 44px;
		width: 100%;
		max-width: 160px;
	}

	.splash-track {
		height: 4px;
		width: 100%;
		border-radius: 4px;
		overflow: hidden;
		background: var(--splash-track);
	}

	.splash-fill {
		height: 100%;
		border-radius: 4px;
		background: var(--splash-accent);
		transition: width 0.45s ease-out;
	}

	.splash-status {
		margin: 14px 0 0;
		font-size: 13px;
		line-height: 18px;
		color: var(--splash-subtle);
		text-align: center;
	}

	.splash-status.is-error {
		color: #e57373;
	}

	.splash-retry-wrap {
		margin-top: 24px;
		-webkit-app-region: no-drag;
	}

	.splash-retry-btn {
		padding: 8px 20px;
		border: none;
		border-radius: 9999px;
		background: var(--splash-accent);
		color: var(--splash);
		font-size: 13px;
		font-weight: 600;
		cursor: pointer;
		&:hover {
			opacity: 0.92;
		}
	}

	.splash-footer {
		margin: 0;
		font-size: 12px;
		color: var(--splash-faint);
		text-align: center;
	}

	/* --- Top drag bar + Windows caption controls --- */
	.titlebar {
		height: 40px;
		flex-shrink: 0;
		display: flex;
		align-items: center;
		justify-content: flex-end;
		-webkit-app-region: drag;
	}

	.win-controls {
		display: flex;
		height: 32px;
		align-self: flex-start;
		-webkit-app-region: no-drag;
	}

	.win-btn {
		width: 46px;
		height: 32px;
		border: none;
		background: transparent;
		color: var(--on-surface);
		display: flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
		transition: background-color 0.12s, color 0.12s;
		&:hover {
			background: rgba(128, 128, 144, 0.16);
		}
	}

	.win-btn.is-close:hover {
		background: var(--danger);
		color: var(--on-danger);
	}

	/* --- Main dashboard layout --- */
	.dashboard {
		flex: 1;
		min-height: 0;
		display: flex;
		gap: 12px;
		padding: 0 12px 12px 12px;
	}

	.dashboard.is-hidden {
		display: none;
	}

	/* --- Floating sidebar card --- */
	.side-menu {
		width: 244px;
		flex-shrink: 0;
		height: 100%;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		border-radius: var(--radius);
		border: 1px solid var(--sidebar-border);
		background: var(--sidebar);
		color: var(--sidebar-fg);
		padding: 14px 12px;
		box-shadow: 0 16px 48px rgba(40, 48, 80, 0.16);
		transition: width 0.18s ease-out;
		-webkit-app-region: no-drag;
	}

	.side-menu.is-collapsed {
		width: 68px;
		padding: 14px 8px;
		align-items: center;
	}

	.brand-row {
		height: 36px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 2px 0 6px;
	}

	.brand-row.is-collapsed {
		height: auto;
		flex-direction: column;
		gap: 6px;
		padding: 0;
		margin-bottom: 4px;
	}

	.brand-id {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.brand-mark {
		width: 32px;
		height: 32px;
		flex-shrink: 0;
	}

	.brand-title {
		font-size: 14px;
		font-weight: 600;
		letter-spacing: -0.01em;
		color: var(--sidebar-fg);
	}

	.icon-btn {
		width: 32px;
		height: 32px;
		flex-shrink: 0;
		border: none;
		border-radius: 8px;
		background: transparent;
		color: var(--sidebar-muted);
		display: flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
		transition: background-color 0.14s, color 0.14s;
		&:hover {
			background: var(--sidebar-hover);
			color: var(--sidebar-fg);
		}
	}

	/* Workspace selector */
	.workspace-btn {
		margin: 14px 0;
		width: 100%;
		padding: 10px 12px;
		border-radius: var(--radius);
		border: 1px solid var(--sidebar-card-border);
		background: var(--sidebar-card);
		color: var(--sidebar-fg);
		display: flex;
		align-items: center;
		gap: 10px;
		text-align: left;
		cursor: pointer;
		transition: background-color 0.14s, border-color 0.14s;
		&:hover {
			background: var(--sidebar-hover);
			border-color: rgba(255, 255, 255, 0.24);
		}
	}

	.workspace-copy {
		flex: 1;
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.workspace-label {
		font-size: 11px;
		line-height: 14px;
		color: var(--sidebar-muted);
	}

	.workspace-name {
		font-size: 13px;
		line-height: 18px;
		font-weight: 500;
		color: var(--sidebar-fg);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.workspace-chevron {
		flex-shrink: 0;
		color: var(--sidebar-muted);
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.workspace-avatar-btn {
		margin: 10px 0;
		width: 34px;
		height: 34px;
		border: none;
		border-radius: 10px;
		color: #ffffff;
		font-size: 12px;
		font-weight: 700;
		display: flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
		transition: opacity 0.14s;
		&:hover {
			opacity: 0.9;
		}
	}

	/* Nav list */
	.nav-list {
		flex: 1;
		min-height: 0;
		display: flex;
		flex-direction: column;
		gap: 4px;
		width: 100%;
	}

	.nav-item {
		height: 44px;
		width: 100%;
		border: none;
		border-radius: var(--radius);
		background: transparent;
		color: var(--sidebar-muted);
		display: flex;
		align-items: center;
		gap: 12px;
		padding: 0 14px;
		font-size: 14px;
		font-weight: 500;
		text-align: left;
		cursor: pointer;
		transition: background-color 0.14s, color 0.14s;
		&:hover {
			background: var(--sidebar-hover);
			color: var(--sidebar-fg);
		}
	}

	.nav-item.is-collapsed {
		width: 52px;
		padding: 0;
		margin: 0 auto;
		justify-content: center;
	}

	.nav-item.is-active {
		background: var(--sidebar-active);
		color: var(--sidebar-fg);
	}

	.nav-icon-wrap {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.nav-item.is-active .nav-icon-wrap {
		color: var(--violet);
	}

	.nav-label {
		flex: 1;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.nav-badge {
		width: 20px;
		height: 20px;
		border-radius: 9999px;
		background: var(--violet);
		color: var(--on-violet);
		font-size: 10px;
		font-weight: 700;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.nav-dot {
		position: absolute;
		top: -2px;
		right: -2px;
		width: 8px;
		height: 8px;
		border-radius: 9999px;
		background: var(--violet);
		border: 2px solid var(--sidebar);
	}

	/* Bottom sidebar actions */
	.side-footer {
		margin-top: 12px;
		display: flex;
		flex-direction: column;
		gap: 8px;
		width: 100%;
	}

	.side-footer.is-collapsed {
		align-items: center;
	}

	.add-app-ring {
		width: 46px;
		height: 46px;
		align-self: center;
		margin-bottom: 4px;
		border-radius: 9999px;
		border: 1px dashed rgba(255, 255, 255, 0.3);
		background: transparent;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 0;
		cursor: pointer;
		transition: border-color 0.14s;
		&:hover {
			border-color: rgba(255, 255, 255, 0.55);
		}
	}

	.add-app-dot {
		width: 34px;
		height: 34px;
		border-radius: 9999px;
		background: var(--sidebar-fg);
		color: var(--sidebar);
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.docs-btn {
		border: none;
		border-radius: var(--radius);
		background: transparent;
		color: var(--sidebar-muted);
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 6px 8px;
		font-size: 13px;
		cursor: pointer;
		transition: background-color 0.14s, color 0.14s;
		&:hover {
			color: var(--sidebar-fg);
		}
	}

	.docs-btn.is-collapsed {
		width: 52px;
		height: 44px;
		padding: 0;
		justify-content: center;
		&:hover {
			background: var(--sidebar-hover);
		}
	}

	.phase-row {
		display: flex;
		align-items: center;
		gap: 6px;
		padding: 0 8px;
		font-size: 11px;
		color: var(--sidebar-muted);
	}

	.phase-dot {
		width: 6px;
		height: 6px;
		border-radius: 9999px;
		background: var(--warning);
		flex-shrink: 0;
	}

	/* --- Right column: update banner + anchored BrowserView --- */
	.main-column {
		flex: 1;
		min-width: 0;
		min-height: 0;
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.update-banner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		padding: 10px 16px;
		border-radius: 14px;
		box-shadow: 0 4px 20px rgba(40, 48, 80, 0.08);
		-webkit-app-region: no-drag;
	}

	.update-banner.is-ready {
		background: var(--secondary-container);
		color: var(--on-secondary-container);
	}

	.update-banner.is-failed {
		background: var(--error-container);
		color: var(--on-error-container);
	}

	.update-copy {
		display: flex;
		align-items: center;
		gap: 12px;
		font-size: 14px;
		line-height: 20px;
	}

	.update-headline {
		font-weight: 600;
	}

	.update-link {
		border: none;
		background: transparent;
		color: inherit;
		font-size: 13px;
		font-weight: 500;
		padding: 0;
		text-decoration: underline;
		cursor: pointer;
	}

	.update-actions {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.update-held {
		font-size: 13px;
	}

	.update-restart-btn {
		padding: 6px 14px;
		border: none;
		border-radius: 9999px;
		background: var(--primary);
		color: var(--on-primary);
		font-size: 13px;
		font-weight: 600;
		cursor: pointer;
		&:hover {
			opacity: 0.9;
		}
		&:disabled {
			opacity: 0.5;
			cursor: default;
		}
	}

	/* Anchored BrowserView container */
	.content-slot {
		flex: 1;
		min-width: 0;
		min-height: 0;
		border-radius: var(--radius);
		overflow: hidden;
	}
`;
