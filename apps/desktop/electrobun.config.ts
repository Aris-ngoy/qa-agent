import type { ElectrobunConfig } from "electrobun";
import { executableFileName } from "./src/bun/features/packaged-resources";
import { YOQA_RELEASES_URL } from "./src/shared/yoqa-update";

const runnerBin = executableFileName("yoqa-runner");
const cliBin = executableFileName("yoqa");

export default {
	app: {
		name: "yoqa",
		identifier: "ai.yoqa.app",
		version: "1.0.10",
	},
	build: {
		mainProcess: "bun",
		bun: {
			entrypoint: "src/bun/index.ts",
			external: [],
		},
		views: {},
		copy: {
			"dist/index.html": "views/mainview/index.html",
			"dist/assets": "views/mainview/assets",
			[`resources/runner/${runnerBin}`]: `runner/${runnerBin}`,
			[`resources/runner/${cliBin}`]: `runner/${cliBin}`,
			"resources/runner/yoqa-runner-src.tar.gz": "runner/yoqa-runner-src.tar.gz",
			"resources/skills/yoqa-testing.tar.gz": "skills/yoqa-testing.tar.gz",
		},
		watchIgnore: ["dist/**", "resources/runner/**", "resources/skills/**", "artifacts/**"],
		mac: {
			codesign: false,
			notarize: false,
			bundleCEF: false,
			bundleWGPU: true,
			entitlements: {},
			icons: "assets/icon.iconset",
		},
		linux: {
			bundleCEF: false,
			bundleWGPU: true,
			icon: "assets/icon.png",
		},
		win: {
			bundleCEF: false,
			bundleWGPU: true,
			// A real multi-size ICO: Hutch embeds it into the Windows binaries and copies it to Resources/app.ico.
			icon: "assets/icon.ico",
		},
	},
	scripts: {
		preBuild: "scripts/build-runner-sidecar.ts",
	},
	// Yoqa updates (ADR-0013): installs check the newest GitHub Release, and each build
	// diffs against it to publish a delta patch from the previous release.
	release: {
		baseUrl: `${YOQA_RELEASES_URL}/latest/download`,
		generatePatch: true,
	},
} satisfies ElectrobunConfig;
