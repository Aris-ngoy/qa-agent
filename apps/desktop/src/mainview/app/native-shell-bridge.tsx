import {
	getDesktopRpc,
	onShellNavigate,
	onShellOpenAddApp,
	onShellSelectApp,
} from "@/app/desktop-rpc";
import { AddApplicationModal } from "@/features/apps/components/add-application-modal";
import { useApps } from "@/features/apps/hooks/use-apps";
import { useActiveRun } from "@/features/runs/hooks/use-active-run";
import { effectiveTheme$ } from "@/features/settings/data/state/theme";
import { useObservable, useValue } from "@legendapp/state/react";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";

/**
 * Keeps the native Electrobun GPU UI shell in sync with the anchored React webview:
 * pushes active route, theme, workspace apps, and live-run badge to Bun, and handles
 * navigation, app selection, and the Add Application modal triggered from the GPU sidebar.
 */
export function NativeShellBridge() {
	const navigate = useNavigate();
	const pathname = useRouterState({ select: (state) => state.location.pathname });
	const { apps, selectedApp, selectApp, addApp } = useApps();
	const { isRunLive } = useActiveRun();
	const theme = useValue(effectiveTheme$);
	const addModalOpen$ = useObservable(false);
	const addModalOpen = useValue(addModalOpen$);

	const activePath = selectedApp ? pathname : "/";

	useEffect(() => {
		const summaries = apps.map((app) => ({ id: app.id, name: app.name }));
		void getDesktopRpc()
			.request.syncShellState({
				activePath,
				theme,
				apps: summaries,
				selectedAppId: selectedApp?.id ?? null,
				isRunLive,
			})
			.catch(() => {
				// Ignore transient RPC startup errors while the view finishes attaching.
			});
	}, [activePath, theme, apps, selectedApp?.id, isRunLive]);

	useEffect(() => {
		const offNavigate = onShellNavigate((to) => {
			void navigate({ to });
		});
		const offSelectApp = onShellSelectApp((appId) => {
			selectApp(appId);
		});
		const offOpenAddApp = onShellOpenAddApp(() => {
			addModalOpen$.set(true);
		});
		return () => {
			offNavigate();
			offSelectApp();
			offOpenAddApp();
		};
	}, [navigate, selectApp, addModalOpen$]);

	return (
		<AddApplicationModal
			onAdd={(name) => {
				void addApp(name);
			}}
			onClose={() => addModalOpen$.set(false)}
			open={addModalOpen}
		/>
	);
}
