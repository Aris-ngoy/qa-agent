import { describe, expect, test } from "bun:test";
import {
	SHELL_AVATAR_HEX,
	isShellNavActive,
	shellAppAvatarHex,
	shellAppInitials,
	shellUpdateBannerFor,
	splashPresentationFor,
	withNativeShellParam,
} from "./shell-state";

describe("splashPresentationFor", () => {
	test("maps each boot phase to its progress and message", () => {
		expect(splashPresentationFor("starting", null)).toEqual({
			progress: 30,
			statusText: "Starting local services...",
			isError: false,
		});
		expect(splashPresentationFor("checking", null)).toEqual({
			progress: 65,
			statusText: "Checking the local runner...",
			isError: false,
		});
		expect(splashPresentationFor("loading", null)).toEqual({
			progress: 85,
			statusText: "Loading workspace...",
			isError: false,
		});
		expect(splashPresentationFor("ready", null)).toEqual({
			progress: 100,
			statusText: "Ready",
			isError: false,
		});
		expect(splashPresentationFor("error", "Port busy")).toEqual({
			progress: 0,
			statusText: "Port busy",
			isError: true,
		});
	});
});

describe("isShellNavActive", () => {
	test("matches exact routes and nested detail routes", () => {
		expect(isShellNavActive("/test-cases", "/test-cases")).toBe(true);
		expect(isShellNavActive("/test-cases", "/test-cases/42")).toBe(true);
		expect(isShellNavActive("/runs", "/runs/abc")).toBe(true);
		expect(isShellNavActive("/settings", "/test-cases")).toBe(false);
		expect(isShellNavActive("/", "/test-cases")).toBe(false);
	});
});

describe("shellAppInitials", () => {
	test("uses first and last word initials, skipping 'and'", () => {
		expect(shellAppInitials("Yoqa Mobile")).toBe("YM");
		expect(shellAppInitials("Salt and Pepper")).toBe("SP");
		expect(shellAppInitials("Yoqa")).toBe("YO");
		expect(shellAppInitials("")).toBe("Y");
	});
});

describe("shellAppAvatarHex", () => {
	test("assigns distinct stable colors per app id", () => {
		const apps = [{ id: "app-1" }, { id: "app-2" }, { id: "app-3" }];
		const colors = apps.map((app) => shellAppAvatarHex(apps, app.id));
		expect(new Set(colors).size).toBe(3);
		expect(shellAppAvatarHex(apps, null)).toBe(SHELL_AVATAR_HEX[0]);
	});
});

describe("shellUpdateBannerFor", () => {
	test("returns null while idle, checking, or downloading", () => {
		expect(
			shellUpdateBannerFor(
				{
					state: "idle",
					version: null,
					lastCheckedAt: null,
					lastError: null,
					restartHeld: false,
				},
				false,
			),
		).toBeNull();
	});

	test("returns ready banner with hold state", () => {
		expect(
			shellUpdateBannerFor(
				{
					state: "ready",
					version: "1.1.0",
					lastCheckedAt: 100,
					lastError: null,
					restartHeld: true,
				},
				false,
			),
		).toEqual({
			kind: "ready",
			headline: "Yoqa v1.1.0 is ready",
			linkLabel: "What's new",
			linkUrl: "https://github.com/Aris-ngoy/qa-agent/releases/tag/v1.1.0",
			heldReason: "Waiting for the Run to finish",
			restartDisabled: true,
		});
	});

	test("returns failed banner after an apply error", () => {
		expect(
			shellUpdateBannerFor(
				{
					state: "error",
					version: "1.1.0",
					lastCheckedAt: 100,
					lastError: "apply failed",
					restartHeld: false,
				},
				false,
			),
		).toEqual({
			kind: "failed",
			headline: "Yoqa v1.1.0 couldn't be installed, so Yoqa kept the version you had",
			linkLabel: "Download v1.1.0 by hand",
			linkUrl: "https://github.com/Aris-ngoy/qa-agent/releases/tag/v1.1.0",
		});
	});
});

describe("withNativeShellParam", () => {
	test("appends shell=native cleanly to bare and query URLs", () => {
		expect(withNativeShellParam("http://localhost:5173")).toBe(
			"http://localhost:5173?shell=native",
		);
		expect(withNativeShellParam("views://mainview/index.html")).toBe(
			"views://mainview/index.html?shell=native",
		);
		expect(withNativeShellParam("http://localhost:5173?foo=1")).toBe(
			"http://localhost:5173?foo=1&shell=native",
		);
	});
});
