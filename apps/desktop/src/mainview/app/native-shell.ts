/**
 * True when this webview is anchored inside the native Electrobun GPU UI shell
 * (`?shell=native`), which already renders the boot splash, titlebar/Windows controls,
 * collapsible sidebar, and Yoqa update banner.
 */
export function isNativeShell(): boolean {
	if (typeof window === "undefined") return false;
	return new URLSearchParams(window.location.search).get("shell") === "native";
}
