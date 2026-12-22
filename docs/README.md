# Docs

Build notes and feature write-ups produced after **plan → build** work.

**Public product docs (Mintlify):** [`apps/docs`](../apps/docs) — run `bun run docs` (preview at http://localhost:3000). Hosted target: `https://yoqa.arisn.dev`.

| Folder | Use for |
|--------|---------|
| `architecture/` | Cross-cutting design and system layout |
| `adr/` | Architecture Decision Records (short why) |
| `sessions/` | Dated one-off build logs (`YYYY-MM-DD-slug.md`) |
| `<area>/` | Durable docs for a domain (e.g. `providers/`, `runner/`, `desktop/`, `runs/`) |

Domain glossary: [`CONTEXT.md`](../CONTEXT.md). See [AGENTS.md](../AGENTS.md) for when and how agents should add entries, and for the contribution gates (PR-only `main`, required checks, owner bypass).

## Index

| Doc | Topic |
|-----|--------|
| [architecture/current-layout.md](./architecture/current-layout.md) | Runner domain layout + config stores |
| [architecture/deepening.md](./architecture/deepening.md) | Device Session / Provider / Case executor deepen |
| [architecture/deepen-phases-3-5.md](./architecture/deepen-phases-3-5.md) | Provider catalog, case executor, script parse unify |
| [architecture/classify-browser-device.md](./architecture/classify-browser-device.md) | One `webDeviceOf` classifier for launched / Everyday / port / unsupported web ids |
| [architecture/web-browser-connection.md](./architecture/web-browser-connection.md) | Web Direct lane: a browser connection with launched / Everyday / port adapters, and the Screen reader as its own module |
| [architecture/narrow-device-session.md](./architecture/narrow-device-session.md) | One shared Device Session above a per-Lane driver, with a declared capabilities record instead of optional members |
| [architecture/one-case-script-replay.md](./architecture/one-case-script-replay.md) | One Case Script walker (`replayCaseScript`) with a port; the Case executor and `runCaseScript` are its adapters; typed Run step `action` |
| [architecture/one-act-and-settle.md](./architecture/one-act-and-settle.md) | One act-and-Settle module (`actAndSettle`) for the connector, the agent loop and Case Script replay; one "screen unchanged" (`screenChanged`); no 800ms sleep |
| [architecture/thin-execute-run.md](./architecture/thin-execute-run.md) | `executeRun` back to load → acquire → Case executor per case → persist → release; `executeCase` owns case dispatch and the learned script; `run-setup.ts`; each Case Script parsed once |
| [architecture/collapse-lane-plumbing.md](./architecture/collapse-lane-plumbing.md) | Direct-only Lane: no chooser, one Lane factory, Dead Session by type |
| [architecture/unit-test-speed.md](./architecture/unit-test-speed.md) | Unit suite 63s → 38s: faked Android capture idle, Run-service settle override, shorter yoqa-sim fakes |
| [adr/0001-device-session-ownership.md](./adr/0001-device-session-ownership.md) | Device Session under `devices/`, exclusive per device |
| [adr/0002-provider-vision-capability.md](./adr/0002-provider-vision-capability.md) | Provider adapters + runner catalog |
| [adr/0003-case-executor-test-seam.md](./adr/0003-case-executor-test-seam.md) | Case executor as Run test seam |
| [adr/0006-case-script-file-yaml.md](./adr/0006-case-script-file-yaml.md) | A Case Script file is YAML; no separate Flow model |
| [adr/0007-web-direct-lane-over-cdp.md](./adr/0007-web-direct-lane-over-cdp.md) | Web is a Direct lane over CDP to a Chromium browser |
| [adr/0008-case-script-branches.md](./adr/0008-case-script-branches.md) | A Case Script's action list is recursive: a Branch holds more steps |
| [adr/0009-everyday-browser-consent-attach.md](./adr/0009-everyday-browser-consent-attach.md) | Attach to the everyday browser by consent; attach by port is CLI/CI only |
| [adr/0010-no-firefox-or-safari-browser-device.md](./adr/0010-no-firefox-or-safari-browser-device.md) | No Firefox or Safari Browser device yet: no BiDi tree with boxes; Safari can't keep logins |
| [adr/0011-web-testing-on-macos.md](./adr/0011-web-testing-on-macos.md) | Web on macOS: Kept profile by default, any installed Chromium browser, a screencast Inspector, one shared Screen |
| [adr/0012-auto-chat-agent-harness.md](./adr/0012-auto-chat-agent-harness.md) | Auto chat runs on the Claude Agent SDK with Yoqa-only tools; the Case executor still drives the device (partly superseded by 0014) |
| [adr/0013-yoqa-updates-from-github-releases.md](./adr/0013-yoqa-updates-from-github-releases.md) | Yoqa updates are served from GitHub Releases `latest/download`: N-1 patches, no prerelease channel, roll forward |
| [adr/0014-auto-chat-on-any-chat-capable-provider.md](./adr/0014-auto-chat-on-any-chat-capable-provider.md) | Auto chat runs on any Chat-capable Provider: Claude Agent SDK for Claude, a Yoqa-owned AI SDK loop for the rest |
| [auto/auto-chat.md](./auto/auto-chat.md) | Auto screen design: chat agent, Ask / Run / Explore modes, Case draft applied after a passing Run, Take over, Device / Test / History tabs |
| [devices/web-attach-by-port.md](./devices/web-attach-by-port.md) | Web tracer bullet: attach a user-started Chromium by port, screenshot/tap/input/open-url |
| [devices/web-screen.md](./devices/web-screen.md) | Web Screen: cleaned accessibility tree with 0–1000 bounds, raw `--full` tree, Tree assist on web roles, iframe content, an open JavaScript dialog as a `modal` |
| [devices/web-gestures-alerts-lifecycle.md](./devices/web-gestures-alerts-lifecycle.md) | Web swipe (wheel), drag, JavaScript dialogs as alerts, and app lifecycle on the Web URL |
| [devices/web-reload-page.md](./devices/web-reload-page.md) | Reload (a page) on a Browser device: `reload-page` over `Page.reload`, web only, Inspector button with F5 / ⌘R |
| [devices/reset-app.md](./devices/reset-app.md) | Reset (an App): `reset-app` ends an App and clears its data without reinstalling, lists what it cleared and kept; a cabled iPhone and the Everyday browser refuse; agents never pick it |
| [devices/key-action.md](./devices/key-action.md) | `key` Action on every platform: named keys and modifiers, declared per Lane |
| [devices/web-installed-browsers.md](./devices/web-installed-browsers.md) | Installed Chrome/Edge/Brave/Chromium as web devices, launched as Yoqa-owned instances |
| [devices/web-supported-browsers.md](./devices/web-supported-browsers.md) | Which browsers are web devices (Chromium only), and the clear error for a Firefox or Safari device id |
| [devices/web-kept-profile.md](./devices/web-kept-profile.md) | A launched browser keeps its profile per App and browser under `~/.yoqa/browser-profiles/`, or a clean one on request; lock rules |
| [devices/web-everyday-browser.md](./devices/web-everyday-browser.md) | Connect to the user's Everyday browser by consent (one 60 s Allow wait), drive a page in Yoqa's own window; discovery, Deny/timeout, profile name |
| [devices/web-restored-session.md](./devices/web-restored-session.md) | Web: a command to a page that closes fails at once, and a connect picks again when Dia's restored session closes the page it was attaching |
| [devices/web-popups.md](./devices/web-popups.md) | Web: the session follows a popup the page opens and returns to the opener when it closes |
| [devices/web-viewport-presets.md](./devices/web-viewport-presets.md) | Web Viewport presets: desktop or mobile (touch, mobile user agent) at connect, stored on the Run |
| [devices/web-screencast-feed.md](./devices/web-screencast-feed.md) | Web Frame Feed: a `Page.startScreencast` Stream on `/stream.mjpeg` while the Inspector watches, sized to the Viewport preset |
| [devices/expo-demo-web-e2e.md](./devices/expo-demo-web-e2e.md) | Demo Expo E2E web job: the Expo demo's web export on headless Chrome, attached by port at the mobile preset |
| [runs/web-runs.md](./runs/web-runs.md) | Web URL on the App; a Run on web opens it, and its report names the browser |
| [devices/web-skill-and-docs.md](./devices/web-skill-and-docs.md) | Web and the `key` Action in the `yoqa-testing` skill and the public docs, guarded by `skill-docs.test.ts` |
| [runs/selection-and-runs-mvp.md](./runs/selection-and-runs-mvp.md) | Test case selection + local `POST /runs` MVP |
| [runs/ai-sdk-vision.md](./runs/ai-sdk-vision.md) | Vision decide + grounding via Vercel AI SDK |
| [runs/cursor-vision-cli.md](./runs/cursor-vision-cli.md) | Cursor Agent CLI vision decide + grounding |
| [runs/run-ui-and-cancel.md](./runs/run-ui-and-cancel.md) | Run list + detail, play→cancel, cancel/delete APIs |
| [runs/runs-list-layout.md](./runs/runs-list-layout.md) | Runs list: status dot, result chip, Passed / Failed filters |
| [runs/run-details-layout.md](./runs/run-details-layout.md) | Run details: status chip, device meta line, numbered steps, phone screenshot |
| [runs/run-detail-thoughts.md](./runs/run-detail-thoughts.md) | Case/device labels + per-step expandable AI thoughts |
| [providers/opencode-model-selection.md](./providers/opencode-model-selection.md) | OpenCode Free/Paid model picker + free default |
| [providers/ai-sdk-settings-providers.md](./providers/ai-sdk-settings-providers.md) | Groq / Google / Vertex / Antigravity + Codex vision |
| [providers/cursor-grok-custom-settings.md](./providers/cursor-grok-custom-settings.md) | Cursor Agent, xAI Grok, Custom OpenAI-compatible |
| [providers/groq-action-family-parity.md](./providers/groq-action-family-parity.md) | Groq decide compatibility + Action-family parity at the vision seam |
| [providers/prompt-cache.md](./providers/prompt-cache.md) | Prompt cache-friendly Decide/verify order, Anthropic breakpoints, per-step Call usage |
| [providers/vision-provider-fallback.md](./providers/vision-provider-fallback.md) | Runs fall back to a Vision-capable Provider when the default (Claude) cannot see |
| [cli/npm-publish.md](./cli/npm-publish.md) | Public `@yoqa/cli` npm package + release workflow |
| [desktop/windows-release.md](./desktop/windows-release.md) | Experimental Windows x64 installer built next to the macOS DMG in one Release Desktop workflow |
| [desktop/release-notes.md](./desktop/release-notes.md) | GitHub Release body: install boilerplate + auto-generated PR changelog |
| [desktop/yoqa-update.md](./desktop/yoqa-update.md) | Yoqa updates: the update controller, the "Yoqa vX is ready — Restart" banner, Settings › Updates |
| [desktop/electrobun-ui-shell.md](./desktop/electrobun-ui-shell.md) | Hybrid Electrobun GPU UI shell (splash, sidebar, update banner, Windows controls) with anchored React `BrowserView` |
| [cli/github-actions.md](./cli/github-actions.md) | `yoqa report` + composite actions for GitHub Actions HTML reports |
| [cli/github-actions-expo.md](./cli/github-actions-expo.md) | Expo demo app + GitHub Actions device smoke for `@yoqa/cli` |
| [cli/expo-e2e-catalog-report.md](./cli/expo-e2e-catalog-report.md) | Catalog script smoke + HTML artifacts + iOS WDA timeout |
| [cli/headless-runner.md](./cli/headless-runner.md) | Headless `yoqa serve` / auto-start for CI |
| [cli/agent-output.md](./cli/agent-output.md) | One CLI **Agent output** seam; `yoqa screen` capped at the Decide loop's row limit, `--limit`, compact JSON, Emitted usage, budget warning, stdout guard, the skill's context budget (#435) |
| [desktop/cli-and-agents.md](./desktop/cli-and-agents.md) | Settings CLI/skill install + full `yoqa` agent CLI |
| [desktop/servers-and-doctor.md](./desktop/servers-and-doctor.md) | Servers panel + `yoqa doctor` diagnostics |
| [desktop/manual-inspector.md](./desktop/manual-inspector.md) | Script-first Manual Inspector (select → Case Script file → run) |
| [runs/case-script-yaml.md](./runs/case-script-yaml.md) | Case Script files: YAML default import/export, `yoqa script validate/run/export`, shared replay |
| [runs/branch.md](./runs/branch.md) | Branch: `- if:` in a Case Script checks the Screen for a text and runs `then` or `else`; Run timeline shows which side ran |
| [desktop/inspector-manual-connect.md](./desktop/inspector-manual-connect.md) | Inspector attaches only on Connect; flicker-free frames; React Compiler + Legend State feed store |
| [inspector/legend-state.md](./inspector/legend-state.md) | Inspector folder layout: components, runner API, Legend-State atoms, query hooks, utils |
| [inspector/tree-source.md](./inspector/tree-source.md) | Inspector Device panel says which app the tree came from; "No target app" state with the app selector, SpringBoard's elements behind a toggle |
| [inspector/scroll-pad.md](./inspector/scroll-pad.md) | Inspector pad is Scroll: an arrow points at the content to reveal and writes the opposite finger swipe; step list says "Scroll up" |
| [inspector/yaml-editor.md](./inspector/yaml-editor.md) | Inspector YAML tab is a CodeMirror Case Script editor: colours by meaning (Actions, Branch keywords, keys, values, comments), line numbers, error marks |
| [architecture/desktop-feature-layout.md](./architecture/desktop-feature-layout.md) | Every desktop feature in the Inspector's layout; Legend-State in place of `useState` and contexts |
| [desktop/webview-e2e.md](./desktop/webview-e2e.md) | Playwright e2e of the desktop webview on Vite with a stubbed host RPC and a seeded runner; guards the top bar title |
| [desktop/webview-yoqa-e2e.md](./desktop/webview-yoqa-e2e.md) | Yoqa tests its own desktop webview: CaseScripts on the web Direct lane against the same stubbed-host harness |
| [desktop/session-bar.md](./desktop/session-bar.md) | Top bar manages the shared Active Session on every page: connect-first Run, Run chip, WDA rebuild on Restart, app switch retargets |
| [desktop/web-devices.md](./desktop/web-devices.md) | Web in the desktop app: launched browsers and the Everyday browser in the picker, a Viewport preset on connect, Inspector by Screenshot Poll, browser/viewport/Lane in run details |
| [desktop/resizable-device-panels.md](./desktop/resizable-device-panels.md) | Drag-resizable Inspector Device and Run Screenshot panels; Run frame shaped to the screenshot; zoom/pan/rotate screenshot viewer |
| [desktop/motion-system.md](./desktop/motion-system.md) | CSS View Transitions + shell/list motion polish |
| [desktop/react-hook-form.md](./desktop/react-hook-form.md) | RHF + HeroUI form helpers for all data-entry forms |
| [desktop/error-toast.md](./desktop/error-toast.md) | HeroUI danger toasts with summarized run errors |
| [desktop/ui-preferences.md](./desktop/ui-preferences.md) | Storage-backed theme mode + sidebar-collapsed preferences module |
| [desktop/dark-theme.md](./desktop/dark-theme.md) | Dark theme: data-theme tokens, pre-paint script, Settings → Appearance |
| [desktop/collapsible-side-menu.md](./desktop/collapsible-side-menu.md) | Side menu collapses to an icon rail via top-bar toggle or ⌘B |
| [desktop/app-avatars-and-platforms.md](./desktop/app-avatars-and-platforms.md) | Workspace picker: a distinct, stable color per app and web/Android/iOS platform icons |
| [desktop/list-pagination.md](./desktop/list-pagination.md) | Runs and Test cases lists paged client-side, 20 rows by default (20/50/100) |
| [desktop/dark-mode-coverage.md](./desktop/dark-mode-coverage.md) | Hardcoded colors migrated to tokens + a guard test |
| [desktop/theme-and-collapsible-sidebar.md](./desktop/theme-and-collapsible-sidebar.md) | Dark sidebar card styling + overview of the theme/side-menu feature set |
| [runs/wda-rebuild-skip.md](./runs/wda-rebuild-skip.md) | Runs panel Skip/Rebuild → iOS WDA `--force` |
| [agents/sandcastle.md](./agents/sandcastle.md) | Sandcastle AFK agents on `ready-for-agent` tickets, landing on an integration branch |
| [runs/vision-no-screenshot-fail.md](./runs/vision-no-screenshot-fail.md) | Harden agent against “no screenshot” hallucinations |
| [runs/vision-first-screen-mode.md](./runs/vision-first-screen-mode.md) | Run agent decides from the screenshot and `x,y`; tree is opt-in (`screenMode`) |
| [runs/game-tap-grid.md](./runs/game-tap-grid.md) | Coordinate grid so game taps use the screenshot point |
| [runs/run-recording.md](./runs/run-recording.md) | Opt-in per-Test-Case screen video, shown after the Run finishes |
| [runs/action-result-screenshot.md](./runs/action-result-screenshot.md) | `yoqa action --screenshot`: settle, result screenshot, tap marker for games |
| [runs/android-permission-alerts.md](./runs/android-permission-alerts.md) | Android Allow / permission dialog taps and agent alerts |
| [devices/xml-entity-labels.md](./devices/xml-entity-labels.md) | Decode `&amp;` in screen labels so tap-by-label matches |
| [devices/text-input.md](./devices/text-input.md) | WDA-safe typing via `mobile: type` + paired keyDown/keyUp |
| [devices/device-session-lane-seam.md](./devices/device-session-lane-seam.md) | `DeviceSession` is a lane-neutral interface; Appium is one Lane behind it |
| [devices/connector-speed.md](./devices/connector-speed.md) | Lane selection, Agent image, `yoqa action batch` |
| [devices/benchmark.md](./devices/benchmark.md) | Yoqa vs Argent latency + accuracy harness |
| [devices/appium-lane-wins.md](./devices/appium-lane-wins.md) | Adaptive Settle, cached window size, connector phases |
| [devices/android-direct-lane.md](./devices/android-direct-lane.md) | Android Direct lane over adb |
| [devices/device-lanes-foundation.md](./devices/device-lanes-foundation.md) | Lane contract suite, capability-pinned adoption, Direct implementations, wired iPhones |
| [devices/no-appium-acquire.md](./devices/no-appium-acquire.md) | Session acquire never opens the Appium lane: Direct, or the connect fails |
| [catalog/no-appium-capabilities.md](./catalog/no-appium-capabilities.md) | Apps and Cases no longer carry Appium capabilities |
| [devices/remove-appium-lane.md](./devices/remove-appium-lane.md) | The Appium lane, server, and runtime are removed: a Lane is Direct only ([ADR-0005](./adr/0005-direct-only-lane.md)) |
| [devices/android-latest-frame.md](./devices/android-latest-frame.md) | `device-android`: capture-frame from a background `screencap` loop (opt-in) |
| [devices/ios-sim-promotion.md](./devices/ios-sim-promotion.md) | `device-sim` (yoqa-sim + yoqa-ax) is the iOS-simulator Direct default, benchmarked against idb_companion |
| [devices/yoqa-ax-alerts.md](./devices/yoqa-ax-alerts.md) | `yoqa-ax` reads SpringBoard dialogs; accept and dismiss tap them through `yoqa-sim` (default since #245) |
| [devices/yoqa-runner-status.md](./devices/yoqa-runner-status.md) | `YoqaRunner` (physical iOS): XCUITest runner signs with the newest Apple Development team, builds once per source/Xcode/team, answers `status` on the phone |
| [devices/ios-signing-team.md](./devices/ios-signing-team.md) | The physical-iOS signing team is one runner setting: `yoqa signing` / Settings › iOS choose it, `yoqa signing check` / **Check** sign for a cabled iPhone; `YOQA_IOS_TEAM_ID` still wins |
| [devices/ios-device-usbmux.md](./devices/ios-device-usbmux.md) | `device-ios`: an explicit `direct` request on a cabled iPhone reaches `YoqaRunner` over usbmuxd; `status` must cross the cable first; `auto` picks it (promoted in #251) |
| [devices/runner-stop-quits-sessions.md](./devices/runner-stop-quits-sessions.md) | On SIGINT/SIGTERM the runner cancels a Run in progress and quits every Device Session, capped at 5 s, so no launched browser keeps its Kept profile locked |
| [devices/inspector-session.md](./devices/inspector-session.md) | Cabled iPhone: frame and tree reads use their own link and do not end the Device Session |
| [devices/ios-device-actions.md](./devices/ios-device-actions.md) | `device-ios`: tap, long-press, drag and screenshot over `YoqaRunner`; gestures journaled (64), a lost reply resolved by `status`, never resent |
| [devices/ios-device-observation.md](./devices/ios-device-observation.md) | `device-ios`: the Screen tree, typing and hardware buttons; `APP_BACKGROUNDED` and `RUNNER_WEDGED` (the main-thread gate) |
| [devices/screen-source.md](./devices/screen-source.md) | The Screen's `source`: which app a tree was read from (target app, foreground app, or SpringBoard); `device-ios` reports it, `yoqa screen` leads with it |
| [devices/foreground-app.md](./devices/foreground-app.md) | `device-ios` with no target app reads the app in the foreground: the phone's user apps, listed once per Device Session, go to `snapshot` as `candidates` |
| [devices/ios-device-terminate.md](./devices/ios-device-terminate.md) | `device-ios` terminates and restarts an App through `devicectl`: bundle id to pid, SIGTERM, SIGKILL after a wait; a restart keeps the App's data |
| [devices/system-element-tap.md](./devices/system-element-tap.md) | `device-ios` with no target app: a tap by id on a SpringBoard element fails clearly, naming the id, instead of tapping the system |
| [devices/ios-device-benchmark.md](./devices/ios-device-benchmark.md) | `device-ios` vs Appium on a cabled iPhone: about 2.4x faster per tap once the snapshot is one read; promoted: `auto` picks it |
| [devices/ios-device-default.md](./devices/ios-device-default.md) | `device-ios` becomes the `auto` lane on a cabled iPhone; the `directIsAutomatic` gate is removed |
| [devices/yoqa-ax-describe.md](./devices/yoqa-ax-describe.md) | `yoqa-ax` reads the accessibility tree inside the simulator; the Screen comes from it, cached by frame hash (default since #245) |
| [devices/yoqa-ax-connect.md](./devices/yoqa-ax-connect.md) | `yoqa-ax` runs inside the simulator and connects back to the runner over a Unix socket; `ping` (default since #245) |
| [devices/yoqa-sim-framebuffer-hid.md](./devices/yoqa-sim-framebuffer-hid.md) | `yoqa-sim` reads the framebuffer and sends Indigo HID touches: tap, swipe, Home (default since #245) |
| [devices/yoqa-sim-spawn.md](./devices/yoqa-sim-spawn.md) | `device-sim`: the resident `yoqa-sim` process, spawned per simulator, serving screenshots (default since #245) |
| [devices/yoqa-sim-stream.md](./devices/yoqa-sim-stream.md) | `yoqa-sim` serves an MJPEG live stream that the Inspector shows through `/stream.mjpeg` (default since #245) |
| [devices/android-instrumentation-tree.md](./devices/android-instrumentation-tree.md) | `device-android`: Screen from the `yoqa.android.devtools` helper, `uiautomator dump` fallback (opt-in) |
| [devices/runner-app-icons.md](./devices/runner-app-icons.md) | `YoqaRunnerUITests-Runner` (re-signed after build), `YoqaRunner` and the Android devtools helper carry the Yoqa logo from `bun run icons` |
| [devices/android-direct-tree-settle.md](./devices/android-direct-tree-settle.md) | Direct system-wide tree, Settle, vs-Argent gate |
| [devices/hybrid-screen-arm.md](./devices/hybrid-screen-arm.md) | Screenshot + tree every Agent step as a benchmark arm |
| [devices/idb-companion-spike.md](./devices/idb-companion-spike.md) | idb_companion vs WDA on one simulator; adopt for iOS Direct |
| [devices/ios-direct-lane.md](./devices/ios-direct-lane.md) | iOS-simulator Direct lane over idb_companion |
| [devices/ios-direct-tree-settle.md](./devices/ios-direct-tree-settle.md) | iOS Direct axbridge Screen, system modal, Settle |
| [devices/explicit-platform-branches.md](./devices/explicit-platform-branches.md) | Every platform branch is exhaustive over `DevicePlatform`; `appStartTarget` resolves an App's start target for Runs and the desktop |
| [runs/saved-scripts.md](./runs/saved-scripts.md) | Save script after pass; script vs AI run prompt |
| [runs/report-export.md](./runs/report-export.md) | HTML/Markdown E2E report export (runs + inspector) |
| [runs/agent-step-latency-and-knowledge.md](./runs/agent-step-latency-and-knowledge.md) | Decide latency, per-phase step timing, App Knowledge, retention |
| [ios/wda-reuse-on-select.md](./ios/wda-reuse-on-select.md) | Skip/rebuild WebDriverAgent on physical iOS select |
| [sessions/2026-07-24-yoqa-testing-skill.md](./sessions/2026-07-24-yoqa-testing-skill.md) | Copied/rebranded `yoqa-testing` agent skill |
| [sessions/2026-07-27-mintlify-docs-site.md](./sessions/2026-07-27-mintlify-docs-site.md) | Public Mintlify docs site at `apps/docs` |
| [sessions/2026-09-25-android-emulator-sdk-setup.md](./sessions/2026-09-25-android-emulator-sdk-setup.md) | Android E2E `tools` package fix; job was never green |
| [sessions/2026-10-11-runner-tunnel-retry.md](./sessions/2026-10-11-runner-tunnel-retry.md) | iPhone tunnel retry, Unreachable Session (503) and Frame Feed (`streamState`) |
| [sessions/2026-10-18-buy-me-a-coffee.md](./sessions/2026-10-18-buy-me-a-coffee.md) | Buy Me a Coffee badge/QR on README + Mintlify widget/footer |
| [sessions/2026-11-01-ios-foreground-tree.md](./sessions/2026-11-01-ios-foreground-tree.md) | Cabled-iPhone Inspector reads the foreground app, labels the tree source (#390) |
