/** Top-level desktop routes selectable from the Electrobun GPU shell sidebar. */
export type ShellNavPath =
	| "/"
	| "/test-cases"
	| "/runs"
	| "/auto"
	| "/inspector"
	| "/configuration"
	| "/settings";

export type ShellTheme = "light" | "dark";

export type ShellAppSummary = {
	id: string;
	name: string;
};

/**
 * Snapshot pushed from the anchored React content webview to the native Electrobun UI shell
 * so the GPU sidebar and theme stay synchronized without duplicating runner queries.
 */
export type ShellSyncState = {
	activePath: string;
	theme: ShellTheme;
	apps: ShellAppSummary[];
	selectedAppId: string | null;
	isRunLive: boolean;
};
