import type { ShellAppSummary, ShellNavPath } from "../../shared/shell";
import { YOQA_RELEASES_URL, type YoqaUpdateStatus } from "../../shared/yoqa-update";

export type BootPhase = "starting" | "checking" | "loading" | "ready" | "error";

export type SplashPresentation = {
	progress: number;
	statusText: string;
	isError: boolean;
};

export function splashPresentationFor(
	phase: BootPhase,
	message: string | null,
): SplashPresentation {
	switch (phase) {
		case "starting":
			return { progress: 30, statusText: "Starting local services...", isError: false };
		case "checking":
			return { progress: 65, statusText: "Checking the local runner...", isError: false };
		case "loading":
			return { progress: 85, statusText: "Loading workspace...", isError: false };
		case "ready":
			return { progress: 100, statusText: "Ready", isError: false };
		case "error":
			return {
				progress: 0,
				statusText: message ?? "Couldn't finish setup",
				isError: true,
			};
	}
}

export function isShellNavActive(itemTo: ShellNavPath, activePath: string): boolean {
	return (
		itemTo === activePath ||
		(itemTo === "/runs" && activePath.startsWith("/runs")) ||
		(itemTo !== "/" && itemTo !== "/runs" && activePath.startsWith(`${itemTo}/`))
	);
}

/** Two letters for an app's avatar: first and last word, or the first two characters. */
export function shellAppInitials(name: string): string {
	const words = name
		.trim()
		.split(/\s+/)
		.filter((word) => word.length > 0 && word.toLowerCase() !== "and");
	const first = words[0];
	const last = words.length > 1 ? words[words.length - 1] : undefined;
	if (first && last) return `${first[0] ?? ""}${last[0] ?? ""}`.toUpperCase();
	return (first?.slice(0, 2) ?? "Y").toUpperCase();
}

/** Hex palette matching Tailwind's `APP_AVATAR_COLORS` in `app-badge.ts`. */
export const SHELL_AVATAR_HEX = [
	"#2563eb", // blue-600
	"#047857", // emerald-700
	"#7c3aed", // violet-600
	"#c2410c", // orange-700
	"#0e7490", // cyan-700
	"#e11d48", // rose-600
	"#4f46e5", // indigo-600
	"#0f766e", // teal-700
	"#a21caf", // fuchsia-700
	"#b45309", // amber-700
	"#0369a1", // sky-700
	"#dc2626", // red-600
	"#9333ea", // purple-600
	"#be185d", // pink-700
] as const;

function hashAppId(id: string): number {
	let hash = 0x811c9dc5;
	for (let index = 0; index < id.length; index++) {
		hash ^= id.charCodeAt(index);
		hash = Math.imul(hash, 0x01000193);
	}
	return hash >>> 0;
}

/** Deterministic per-app hex background matching `appAvatarColors`. */
export function shellAppAvatarHex(
	apps: readonly Pick<ShellAppSummary, "id">[],
	appId: string | null,
): string {
	if (!appId) return SHELL_AVATAR_HEX[0];
	let used = new Set<number>();
	for (const app of apps) {
		if (used.size === SHELL_AVATAR_HEX.length) used = new Set();
		let slot = hashAppId(app.id) % SHELL_AVATAR_HEX.length;
		while (used.has(slot)) slot = (slot + 1) % SHELL_AVATAR_HEX.length;
		used.add(slot);
		if (app.id === appId) return SHELL_AVATAR_HEX[slot] ?? SHELL_AVATAR_HEX[0];
	}
	return SHELL_AVATAR_HEX[0];
}

export type ShellUpdateBanner =
	| {
			kind: "ready";
			headline: string;
			linkLabel: string;
			linkUrl: string;
			heldReason: string | null;
			restartDisabled: boolean;
	  }
	| {
			kind: "failed";
			headline: string;
			linkLabel: string;
			linkUrl: string;
	  };

export function shellUpdateBannerFor(
	status: YoqaUpdateStatus,
	restarting: boolean,
): ShellUpdateBanner | null {
	if (status.state === "error" && status.version) {
		return {
			kind: "failed",
			headline: `Yoqa v${status.version} couldn't be installed, so Yoqa kept the version you had`,
			linkLabel: `Download v${status.version} by hand`,
			linkUrl: `${YOQA_RELEASES_URL}/tag/v${status.version}`,
		};
	}
	if (status.state === "ready" && status.version) {
		return {
			kind: "ready",
			headline: `Yoqa v${status.version} is ready`,
			linkLabel: "What's new",
			linkUrl: `${YOQA_RELEASES_URL}/tag/v${status.version}`,
			heldReason: status.restartHeld ? "Waiting for the Run to finish" : null,
			restartDisabled: status.restartHeld || restarting,
		};
	}
	return null;
}

/** Append `?shell=native` (or `&shell=native`) to a view URL for the anchored content webview. */
export function withNativeShellParam(url: string): string {
	const sep = url.includes("?") ? "&" : "?";
	return `${url}${sep}shell=native`;
}
