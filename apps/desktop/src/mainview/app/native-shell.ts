const NATIVE_SHELL_KEY = "yoqa:native-shell";

function detectNativeShell(): boolean {
	if (typeof window === "undefined") return false;
	const param = new URLSearchParams(window.location.search).get("shell");
	if (param === "native") {
		try {
			window.sessionStorage.setItem(NATIVE_SHELL_KEY, "1");
		} catch {
			// sessionStorage may be restricted; module-level flag still holds for this load.
		}
		return true;
	}
	if (param === "webview") {
		try {
			window.sessionStorage.removeItem(NATIVE_SHELL_KEY);
		} catch {
			// ignore
		}
		return false;
	}
	try {
		return window.sessionStorage.getItem(NATIVE_SHELL_KEY) === "1";
	} catch {
		return false;
	}
}

/**
 * Captured once at module load (and remembered in `sessionStorage` across client-side
 * route navigations and HMR reloads, which drop `?shell=native` from `location.search`).
 */
const nativeShell = detectNativeShell();

/**
 * True when this webview is anchored inside the native Electrobun GPU UI shell
 * (`?shell=native`), which already renders the boot splash, titlebar/Windows controls,
 * collapsible sidebar, and Yoqa update banner.
 */
export function isNativeShell(): boolean {
	return nativeShell;
}
