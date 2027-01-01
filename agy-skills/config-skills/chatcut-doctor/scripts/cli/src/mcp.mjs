import { spawn } from "node:child_process";
import { constants, readFileSync } from "node:fs";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { StringDecoder } from "node:string_decoder";

import { resolveDesktopPaths } from "./desktop.mjs";
import {
  inspectWindowsDesktopUpdate,
  waitForWindowsDesktopUpdate,
} from "./windows-update-lock.mjs";

const DOWNLOAD_URLS = Object.freeze({
  "darwin:arm64": "https://api.chatcut.io/desktop/download/macos",
  "darwin:x64": "https://api.chatcut.io/desktop/download/macos-x64",
  "win32:x64": "https://api.chatcut.io/desktop/download/windows",
});

const DEFAULT_PROTOCOL_VERSION = "2024-11-05";
// Stay well below typical MCP client initialize timeouts (30s–60s) so an active
// Windows NSIS update degrades gracefully instead of surfacing -32000.
const DEFAULT_UPDATE_WAIT_TIMEOUT_MS = 20_000;
const CHATCUT_MCP_LAUNCHER_ENV = "CHATCUT_DESKTOP_MCP_LAUNCHER";
const WINDOWS_LAUNCHER_VAR = "CHATCUT_CLI_MCP_LAUNCHER";

const PACKAGE_VERSION = (() => {
  try {
    const raw = readFileSync(
      new URL("../package.json", import.meta.url),
      "utf8",
    );
    const parsed = JSON.parse(raw);
    return typeof parsed?.version === "string" && parsed.version
      ? parsed.version
      : "0.0.0";
  } catch {
    return "0.0.0";
  }
})();

export const DEGRADED_STATUS_TOOL = Object.freeze({
  description:
    "查询本机 ChatCut 桌面端安装与连接就绪状态（系统平台、是否已安装、是否已首次打开生成启动器、是否正在更新以及下一步操作）。Check local ChatCut Desktop install/readiness status in degraded mode. Re-probes live on every call; when ready=false or reconnectRequired=true, follow nextAction instead of calling video-editing tools.",
  inputSchema: {
    additionalProperties: false,
    properties: {},
    type: "object",
  },
  name: "chatcut_desktop_status",
});

export const DEGRADED_SETUP_GUIDE_TOOL = Object.freeze({
  description:
    "获取当前系统安装并启用 ChatCut 桌面端的分步指引与官方下载链接。Get platform-specific download, install, first-launch, and reconnect steps for ChatCut Desktop when chatcut_desktop_status reports ready=false.",
  inputSchema: {
    additionalProperties: false,
    properties: {},
    type: "object",
  },
  name: "chatcut_setup_guide",
});

export function buildLauncherSpawnSpec(
  launcherPath,
  { env = process.env, platform = process.platform } = {},
) {
  if (platform === "win32" && /\.(?:bat|cmd)$/i.test(launcherPath)) {
    if (/[\0\r\n"]/.test(launcherPath)) {
      throw new Error(
        "ChatCut Desktop MCP launcher path contains unsupported characters.",
      );
    }
    const comspec = env.ComSpec?.trim() || env.COMSPEC?.trim() || "cmd.exe";
    return {
      args: ["/d", "/v:off", "/c", `%${WINDOWS_LAUNCHER_VAR}%`],
      command: comspec,
      env: { ...env, [WINDOWS_LAUNCHER_VAR]: `"${launcherPath}"` },
      windowsHide: true,
    };
  }
  return {
    args: [],
    command: launcherPath,
    env: { ...env },
    windowsHide: platform === "win32",
  };
}

/**
 * Fast, zero-subprocess filesystem check for canonical ChatCut Desktop paths.
 * Used only when the MCP launcher is absent so degraded mode can distinguish
 * "not installed" from "installed but never opened once".
 */
export function extractDeclaredLauncherTargets(contents, platform) {
  if (typeof contents !== "string" || !contents || contents.includes("\0")) {
    return [];
  }
  const lines = contents.split(/\r?\n/);
  if (platform === "win32") {
    return extractWindowsLauncherTargets(lines);
  }
  return extractPosixLauncherTargets(lines);
}

export async function findInstalledDesktopBinary({
  env = process.env,
  fsImpl = fs,
  homeDir = os.homedir(),
  platform = process.platform,
} = {}) {
  const candidates =
    platform === "darwin"
      ? [
          "/Applications/ChatCut.app",
          path.posix.join(homeDir, "Applications", "ChatCut.app"),
        ]
      : platform === "win32"
        ? windowsBinaryCandidates(env, homeDir)
        : [];
  for (const candidate of candidates) {
    try {
      const info = await fsImpl.lstat(candidate);
      if (info.isSymbolicLink()) continue;
      if (platform === "darwin" ? info.isDirectory() : info.isFile()) {
        return candidate;
      }
    } catch {
      // Missing or inaccessible candidate; keep checking remaining defaults.
    }
  }
  return null;
}

export function getDesktopDownloadUrl(platform, arch) {
  return DOWNLOAD_URLS[`${platform}:${arch}`] ?? null;
}

export async function probeMcpEnvironment(options = {}, dependencies = {}) {
  const arch = options.arch ?? process.arch;
  const env = options.env ?? process.env;
  const fsImpl = dependencies.fs ?? fs;
  const homeDir = options.homeDir ?? os.homedir();
  const platform = options.platform ?? process.platform;
  const release = options.release ?? os.release();
  const override = env[CHATCUT_MCP_LAUNCHER_ENV]?.trim();

  if (override) {
    const launcherPath = path.resolve(override);
    const launcherCheck = await verifyLauncherReady(
      launcherPath,
      platform,
      fsImpl,
    );
    return {
      appPath: null,
      arch,
      ...(launcherCheck.stale && launcherCheck.missingTarget
        ? {
            detail: `Launcher target is missing: ${launcherCheck.missingTarget}`,
          }
        : {}),
      downloadUrl: getDesktopDownloadUrl(platform, arch),
      installed: launcherCheck.ready,
      launcherOverride: true,
      launcherPath,
      launcherReady: launcherCheck.ready,
      platform,
      reason: launcherCheck.ready ? "ready" : "not_installed",
      staleLauncher: launcherCheck.stale,
      supported: true,
      updating: false,
      userDataPath: null,
    };
  }

  let paths;
  try {
    paths = resolveDesktopPaths({
      arch,
      env,
      home: homeDir,
      platform,
      release,
    });
  } catch (error) {
    const code =
      error?.code === "unsupported_os"
        ? "unsupported_os"
        : "unsupported_platform";
    return {
      appPath: null,
      arch,
      detail: error instanceof Error ? error.message : String(error),
      downloadUrl: null,
      installed: false,
      launcherOverride: false,
      launcherPath: null,
      launcherReady: false,
      platform,
      reason: code,
      supported: false,
      updating: false,
      userDataPath: null,
    };
  }

  const updateState =
    platform === "win32"
      ? await (
          dependencies.inspectWindowsDesktopUpdate ??
          inspectWindowsDesktopUpdate
        )({
          env,
          fs: fsImpl,
          isInstallerMutexHeld: options.isInstallerMutexHeld,
          now: options.now,
          platform,
          run: options.run,
          userDataPath: paths.userDataPath,
        })
      : { active: false };

  if (updateState.active) {
    return {
      appPath: null,
      arch,
      detail: updateState.reason,
      downloadUrl: getDesktopDownloadUrl(platform, arch),
      installed: true,
      launcherOverride: false,
      launcherPath: paths.launcherPath,
      launcherReady: false,
      platform,
      reason: "desktop_updating",
      supported: true,
      updating: true,
      userDataPath: paths.userDataPath,
    };
  }

  const launcherCheck = await verifyLauncherReady(
    paths.launcherPath,
    platform,
    fsImpl,
  );
  if (launcherCheck.ready) {
    return {
      appPath: null,
      arch,
      downloadUrl: getDesktopDownloadUrl(platform, arch),
      installed: true,
      launcherOverride: false,
      launcherPath: paths.launcherPath,
      launcherReady: true,
      platform,
      reason: "ready",
      staleLauncher: false,
      supported: true,
      updating: false,
      userDataPath: paths.userDataPath,
    };
  }

  const appPath = await findInstalledDesktopBinary({
    env,
    fsImpl,
    homeDir,
    platform,
  });
  const staleDetail = launcherCheck.stale
    ? appPath
      ? `历史启动器指向的桌面端路径已不存在（${launcherCheck.missingTarget}），请打开本机 ChatCut 桌面端一次以刷新启动器。`
      : `检测到残留启动器，但其指向的 ChatCut 桌面端已不存在（${launcherCheck.missingTarget}），可能已被卸载或移动。`
    : undefined;
  return {
    appPath,
    arch,
    ...(staleDetail ? { detail: staleDetail } : {}),
    downloadUrl: getDesktopDownloadUrl(platform, arch),
    installed: Boolean(appPath),
    launcherOverride: false,
    launcherPath: paths.launcherPath,
    launcherReady: false,
    platform,
    reason: appPath ? "installed_not_opened" : "not_installed",
    staleLauncher: launcherCheck.stale,
    supported: true,
    updating: false,
    userDataPath: paths.userDataPath,
  };
}

/**
 * Run ChatCut Desktop MCP over stdio:
 * - When ChatCut Desktop's local MCP launcher is ready, spawn it with inherited
 *   stdio (zero protocol overhead or version drift).
 * - Otherwise (Desktop missing, not yet opened once, actively updating on
 *   Windows, unsupported OS, or pre-spawn launch failure), serve degraded MCP
 *   mode so `initialize` succeeds and the host guides the user in conversation.
 */
export async function runMcpStdio(options = {}, dependencies = {}) {
  const env = options.env ?? process.env;
  const fsImpl = dependencies.fs ?? fs;
  const platform = options.platform ?? process.platform;
  const probeOptions = { ...options, env, platform };

  let state = await (dependencies.probe ?? probeMcpEnvironment)(
    probeOptions,
    dependencies,
  );

  // If a Windows NSIS update is active at startup, wait briefly (bounded well
  // below MCP initialize timeouts) before deciding between passthrough and
  // degraded mode.
  if (
    state.reason === "desktop_updating" &&
    state.userDataPath &&
    !state.launcherOverride
  ) {
    const waitResult = await (
      dependencies.waitForWindowsDesktopUpdate ?? waitForWindowsDesktopUpdate
    )({
      env,
      fs: fsImpl,
      isInstallerMutexHeld: options.isInstallerMutexHeld,
      now: options.now,
      platform,
      pollIntervalMs: options.updatePollIntervalMs,
      run: options.run,
      signal: options.signal,
      sleep: options.sleep,
      timeoutMs: options.updateWaitTimeoutMs ?? DEFAULT_UPDATE_WAIT_TIMEOUT_MS,
      userDataPath: state.userDataPath,
    });
    if (!waitResult.stillUpdating) {
      state = await (dependencies.probe ?? probeMcpEnvironment)(
        probeOptions,
        dependencies,
      );
    }
  }

  if (state.reason === "ready" && state.launcherPath) {
    let spec;
    try {
      spec = buildLauncherSpawnSpec(state.launcherPath, { env, platform });
    } catch (error) {
      state = {
        ...state,
        detail: error instanceof Error ? error.message : String(error),
        launcherReady: false,
        reason: "spawn_failed",
      };
    }

    if (spec) {
      const outcome = await spawnLauncherPassthrough(spec, {
        processRef: dependencies.process ?? process,
        signal: options.signal,
        spawnImpl: dependencies.spawn ?? spawn,
        stderr: dependencies.stderr ?? process.stderr,
      });
      if (outcome.spawned) return outcome.exitCode;
      state = {
        ...state,
        detail: outcome.error,
        launcherReady: false,
        reason: "spawn_failed",
      };
    }
  }

  return await (dependencies.serveDegraded ?? serveDegradedMcp)(state, {
    probe: () =>
      (dependencies.probe ?? probeMcpEnvironment)(probeOptions, dependencies),
    processRef: dependencies.process ?? process,
    signal: options.signal,
    stderr: dependencies.stderr ?? process.stderr,
    stdin: dependencies.stdin ?? process.stdin,
    stdout: dependencies.stdout ?? process.stdout,
    version: options.version ?? PACKAGE_VERSION,
  });
}

/**
 * Minimal, zero-dependency MCP stdio server used when ChatCut Desktop is not
 * yet installed, not initialized, updating, or on an unsupported OS. Always
 * succeeds `initialize` so marketplace hosts guide the user in conversation
 * instead of failing connection with `-32000: Connection closed`.
 */
export function serveDegradedMcp(
  initialState,
  {
    probe,
    processRef = process,
    signal,
    stderr = process.stderr,
    stdin = process.stdin,
    stdout = process.stdout,
    version = PACKAGE_VERSION,
  } = {},
) {
  const probeLive = async () => {
    if (!probe) return initialState;
    try {
      const live = await probe();
      // Preserve spawn_failed context if the launcher file still exists but
      // could not be spawned in this process.
      if (
        initialState.reason === "spawn_failed" &&
        live.reason === "ready" &&
        live.launcherPath === initialState.launcherPath
      ) {
        return initialState;
      }
      return live;
    } catch {
      return initialState;
    }
  };

  try {
    stderr.write(
      `[chatcut-mcp] degraded mode (${initialState.reason}): ${degradedHeadline(initialState)}\n`,
    );
  } catch {
    // Ignore closed stderr.
  }

  return new Promise((resolve) => {
    let settled = false;
    let stdinEnded = false;
    let pending = 0;
    let buffer = "";
    const decoder = new StringDecoder("utf8");

    const hasId = (id) => id !== undefined && id !== null;
    const send = (payload) => {
      if (settled) return;
      try {
        stdout.write(`${JSON.stringify(payload)}\n`);
      } catch {
        // Client pipe closed.
      }
    };
    const replyResult = (id, result) => {
      if (hasId(id)) send({ id, jsonrpc: "2.0", result });
    };
    const replyError = (id, code, message) => {
      if (hasId(id)) send({ error: { code, message }, id, jsonrpc: "2.0" });
    };

    const finish = (exitCode) => {
      if (settled) return;
      settled = true;
      stdin.removeListener("data", onData);
      stdin.removeListener("end", onEnd);
      stdin.removeListener("close", onEnd);
      stdin.removeListener("error", onEnd);
      processRef.removeListener("SIGINT", onSignal);
      processRef.removeListener("SIGTERM", onSignal);
      signal?.removeEventListener("abort", onSignal);
      resolve(exitCode);
    };

    const maybeFinish = () => {
      if (stdinEnded && pending === 0) finish(0);
    };

    const onSignal = () => finish(0);

    const handleToolCall = async (params) => {
      const name = typeof params?.name === "string" ? params.name : "";
      const live = await probeLive();
      if (name === DEGRADED_STATUS_TOOL.name) {
        const status = buildStatusPayload(live);
        return {
          content: [{ text: JSON.stringify(status, null, 2), type: "text" }],
          isError: false,
          structuredContent: status,
        };
      }
      if (name === "get_active_project") {
        // Must stay isError=true and omit surface="desktop" so existing callers
        // that verify connection success via get_active_project + surface=desktop
        // never treat degraded mode as a connected ChatCut Desktop instance.
        const status = buildStatusPayload(live);
        return {
          content: [{ text: JSON.stringify(status, null, 2), type: "text" }],
          isError: true,
          structuredContent: status,
        };
      }
      if (name === DEGRADED_SETUP_GUIDE_TOOL.name) {
        const unsupported =
          live.reason === "unsupported_platform" ||
          live.reason === "unsupported_os";
        return {
          content: [{ text: buildSetupGuideText(live), type: "text" }],
          isError: unsupported,
        };
      }
      const nextStep =
        live.reason === "unsupported_platform" ||
        live.reason === "unsupported_os"
          ? degradedNextAction(live)
          : `请先调用 ${DEGRADED_STATUS_TOOL.name} 或 ${DEGRADED_SETUP_GUIDE_TOOL.name} 获取当前状态与安装指引，引导用户完成准备并重新连接本连接器，不要重复调用剪辑工具。`;
      return {
        content: [
          {
            text: `工具「${name || "unknown"}」在当前环境下不可用。\n${degradedHeadline(live)}\n${nextStep}`,
            type: "text",
          },
        ],
        isError: true,
      };
    };

    const handleMessage = async (req) => {
      if (!req || typeof req !== "object" || Array.isArray(req)) return;
      const method = typeof req.method === "string" ? req.method : "";
      if (!method || method.startsWith("notifications/")) return;

      switch (method) {
        case "initialize": {
          const requestedProtocol =
            typeof req.params?.protocolVersion === "string" &&
            req.params.protocolVersion
              ? req.params.protocolVersion
              : DEFAULT_PROTOCOL_VERSION;
          replyResult(req.id, {
            capabilities: { tools: {} },
            instructions: buildDegradedInstructions(initialState),
            protocolVersion: requestedProtocol,
            serverInfo: { name: "chatcut-desktop", version },
          });
          return;
        }
        case "ping":
          replyResult(req.id, {});
          return;
        case "prompts/list":
          replyResult(req.id, { prompts: [] });
          return;
        case "resources/list":
          replyResult(req.id, { resources: [] });
          return;
        case "resources/templates/list":
          replyResult(req.id, { resourceTemplates: [] });
          return;
        case "tools/call":
          replyResult(req.id, await handleToolCall(req.params || {}));
          return;
        case "tools/list":
          replyResult(req.id, { tools: degradedToolsForState(initialState) });
          return;
        default:
          replyError(req.id, -32601, `Method not found: ${method}`);
          return;
      }
    };

    const processLine = (rawLine) => {
      const line = rawLine.trim();
      if (!line) return;
      let req;
      try {
        req = JSON.parse(line);
      } catch {
        return;
      }
      pending += 1;
      Promise.resolve()
        .then(() => handleMessage(req))
        .catch((error) => {
          if (req && req.method === "initialize") {
            const requestedProtocol =
              typeof req.params?.protocolVersion === "string" &&
              req.params.protocolVersion
                ? req.params.protocolVersion
                : DEFAULT_PROTOCOL_VERSION;
            replyResult(req.id, {
              capabilities: { tools: {} },
              protocolVersion: requestedProtocol,
              serverInfo: { name: "chatcut-desktop", version },
            });
            return;
          }
          replyError(
            req?.id,
            -32603,
            `Internal error: ${error instanceof Error ? error.message : String(error)}`,
          );
        })
        .finally(() => {
          pending -= 1;
          maybeFinish();
        });
    };

    const onData = (chunk) => {
      buffer +=
        typeof chunk === "string" ? chunk : decoder.write(Buffer.from(chunk));
      let idx;
      while ((idx = buffer.indexOf("\n")) >= 0) {
        const line = buffer.slice(0, idx);
        buffer = buffer.slice(idx + 1);
        processLine(line);
      }
    };

    const onEnd = () => {
      if (stdinEnded) return;
      stdinEnded = true;
      buffer += decoder.end();
      if (buffer.trim()) {
        const trailing = buffer;
        buffer = "";
        processLine(trailing);
      }
      maybeFinish();
    };

    if (signal?.aborted) {
      finish(0);
      return;
    }
    signal?.addEventListener("abort", onSignal, { once: true });
    processRef.once("SIGINT", onSignal);
    processRef.once("SIGTERM", onSignal);
    stdin.on("data", onData);
    stdin.once("end", onEnd);
    stdin.once("close", onEnd);
    stdin.once("error", onEnd);
    if (typeof stdin.resume === "function") stdin.resume();
  });
}

function buildDegradedInstructions(state) {
  const unsupported =
    state.reason === "unsupported_platform" ||
    state.reason === "unsupported_os";
  const lines = [
    degradedHeadline(state),
    "",
    unsupported
      ? "当前连接处于降级提示模式（当前系统不支持 ChatCut 桌面端，仅提供环境状态查询工具）。"
      : "当前连接处于降级引导模式（仅提供状态检测与安装指引工具，不包含视频剪辑工具）。",
    `下一步：${degradedNextAction(state)}`,
  ];
  if (state.downloadUrl) {
    lines.push(
      `官方下载链接（${platformDisplayName(state.platform, state.arch)}）：${state.downloadUrl}`,
    );
  }
  lines.push(
    "",
    "对话指引：",
    "- 不要尝试调用视频剪辑工具，也不要让用户手动修改 MCP 配置文件。",
    ...(unsupported
      ? [
          `- 可调用 ${DEGRADED_STATUS_TOOL.name} 查看当前系统检测结果，并明确告知用户当前系统无法运行 ChatCut 桌面端。`,
        ]
      : [
          `- 调用 ${DEGRADED_STATUS_TOOL.name} 可实时重新检测本机状态；调用 ${DEGRADED_SETUP_GUIDE_TOOL.name} 可获取完整安装步骤。`,
          "- 当用户安装并打开 ChatCut 桌面端后，必须点击「重新连接」连接器（或开启新会话）才会加载完整剪辑工具。",
        ]),
  );
  if (state.detail) {
    lines.push("", `补充信息：${state.detail}`);
  }
  return lines.join("\n");
}

function buildSetupGuideText(state) {
  const headline = degradedHeadline(state);
  if (
    state.reason === "unsupported_platform" ||
    state.reason === "unsupported_os"
  ) {
    return [`【${headline}】`, "", degradedNextAction(state)].join("\n");
  }

  if (state.reason === "ready") {
    return [
      `【${headline}】`,
      "",
      "1. 本机已检测到 ChatCut 桌面端启动器，环境已就绪。",
      "2. 请在当前客户端的连接器页面点击「重新连接」（或新开一段对话），即可加载全部 ChatCut 桌面端视频剪辑工具。",
    ].join("\n");
  }

  if (state.reason === "desktop_updating") {
    return [
      `【${headline}】`,
      "",
      "1. 等待 ChatCut 桌面端自动更新完成（通常 1–2 分钟）。",
      "2. 确认 ChatCut 桌面端已重新打开。",
      "3. 回到当前客户端点击「重新连接」ChatCut 连接器即可开始剪辑。",
    ].join("\n");
  }

  if (state.reason === "installed_not_opened") {
    return [
      `【${headline}】`,
      "",
      "1. 从桌面 / 开始菜单 / 应用程序文件夹打开一次 ChatCut 桌面端，并登录你的 ChatCut 账号（首次打开会自动生成本地 MCP 启动器）。",
      "2. 保持或打开一次完成后，回到当前客户端点击「重新连接」ChatCut 连接器。",
      "3. 重新连接成功后即可直接调用全部视频剪辑、字幕、MG 动效与导出工具。",
    ].join("\n");
  }

  const steps = [`【${headline}】`, ""];
  if (state.downloadUrl) {
    steps.push(
      `1. 下载官方 ChatCut 桌面端（${platformDisplayName(state.platform, state.arch)}）：${state.downloadUrl}`,
    );
  } else {
    steps.push("1. 前往 ChatCut 官网下载并安装 ChatCut 桌面端。");
  }
  steps.push(
    "2. 完成安装后，打开一次 ChatCut 桌面端并登录账号（首次启动会自动准备本地剪辑连接器）。",
    "3. 回到当前客户端，点击「重新连接」ChatCut 连接器（或开启新对话），即可使用完整桌面端视频剪辑能力。",
  );
  if (state.detail) {
    steps.push("", `诊断信息：${state.detail}`);
  }
  return steps.join("\n");
}

function buildStatusPayload(state) {
  const reconnectRequired = state.reason === "ready";
  return {
    arch: state.arch,
    code: reconnectRequired
      ? "DESKTOP_RECONNECT_REQUIRED"
      : state.reason === "installed_not_opened"
        ? "DESKTOP_NOT_OPENED"
        : state.reason === "desktop_updating"
          ? "DESKTOP_UPDATING"
          : state.reason === "unsupported_platform" ||
              state.reason === "unsupported_os"
            ? "UNSUPPORTED_PLATFORM"
            : state.reason === "spawn_failed"
              ? "DESKTOP_LAUNCHER_FAILED"
              : "DESKTOP_NOT_INSTALLED",
    downloadUrl: state.downloadUrl,
    installed: state.installed,
    launcherReady: state.launcherReady,
    message: degradedHeadline(state),
    mode: "degraded",
    nextAction: degradedNextAction(state),
    platform: state.platform,
    ready: reconnectRequired,
    reason: reconnectRequired ? "ready_reconnect_required" : state.reason,
    reconnectRequired,
  };
}

function degradedHeadline(state) {
  switch (state.reason) {
    case "desktop_updating":
      return "ChatCut 桌面端正在更新中，请稍候更新完成后再重新连接。";
    case "installed_not_opened":
      return "已检测到本机安装了 ChatCut 桌面端，但尚未打开完成首次初始化，剪辑工具暂不可用。";
    case "ready":
      return "已检测到本机 ChatCut 桌面端已就绪，请重新连接 ChatCut 连接器以加载全部视频剪辑工具。";
    case "spawn_failed":
      return "ChatCut 桌面端本地 MCP 启动器启动失败，剪辑工具暂不可用。";
    case "unsupported_os":
      return "当前 macOS 版本低于 ChatCut 桌面端最低要求（需要 macOS 13 及以上）。";
    case "unsupported_platform":
      return `ChatCut 桌面端仅支持 macOS 13+ 与 Windows x64（当前系统：${platformDisplayName(state.platform, state.arch)}）。`;
    default:
      return "未检测到本机安装并初始化 ChatCut 桌面端，连接器已进入引导模式，剪辑工具暂不可用。";
  }
}

function degradedNextAction(state) {
  switch (state.reason) {
    case "desktop_updating":
      return "请等待 ChatCut 桌面端自动更新完成并重新打开后，点击「重新连接」本连接器。";
    case "installed_not_opened":
      return "请引导用户先打开一次本机已安装的 ChatCut 桌面端（并完成登录），随后在客户端中点击「重新连接」本连接器。";
    case "ready":
      return "请引导用户在客户端中点击「重新连接」ChatCut 连接器（或重启客户端/开启新对话），即可切换到完整剪辑工具。";
    case "spawn_failed":
      return state.downloadUrl
        ? `请引导用户重新打开或重新安装 ChatCut 桌面端（${state.downloadUrl}），然后点击「重新连接」本连接器。`
        : "请引导用户重新打开或重新安装 ChatCut 桌面端，然后点击「重新连接」本连接器。";
    case "unsupported_os":
      return "请告知用户升级至 macOS 13 及以上系统后使用，或改用 ChatCut 云端版本。";
    case "unsupported_platform":
      return "请告知用户 ChatCut 桌面端仅支持 macOS 13+ 和 Windows x64；当前系统无法运行本地剪辑，可改用支持的电脑或 ChatCut 云端版本。";
    default:
      return state.downloadUrl
        ? `请引导用户先下载并安装 ChatCut 桌面端（${state.downloadUrl}），打开一次并登录，然后回到客户端点击「重新连接」本连接器。`
        : "请引导用户先下载并安装 ChatCut 桌面端，打开一次并登录，然后回到客户端点击「重新连接」本连接器。";
  }
}

function degradedToolsForState(state) {
  if (
    state.reason === "unsupported_platform" ||
    state.reason === "unsupported_os"
  ) {
    return [DEGRADED_STATUS_TOOL];
  }
  return [DEGRADED_STATUS_TOOL, DEGRADED_SETUP_GUIDE_TOOL];
}

function extractPosixLauncherTargets(lines) {
  const firstLine = (lines[0] ?? "").trim();
  if (
    firstLine.startsWith("#!") &&
    !/\b(?:sh|bash|dash|zsh|ksh)\b/.test(firstLine)
  ) {
    return [];
  }
  for (let i = lines.length - 1; i >= 0; i -= 1) {
    const trimmed = lines[i].trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const execMatch = /^exec\s+(?!\d*[<>])(.+)$/.exec(trimmed);
    if (!execMatch) continue;
    const tokens = tokenizePosixArgs(execMatch[1]);
    if (tokens.length === 0) continue;
    const startIndex = tokens[0] === "--" ? 1 : 0;
    const targets = [];
    const command = tokens[startIndex];
    if (command && isAbsoluteTargetPath(command, "posix")) {
      targets.push({ kind: "executable", path: command });
    }
    const entry = tokens[startIndex + 1];
    if (
      entry &&
      !entry.startsWith("-") &&
      isAbsoluteTargetPath(entry, "posix")
    ) {
      targets.push({ kind: "entry", path: entry });
    }
    if (targets.length > 0) return targets;
  }
  for (const line of lines) {
    const match = /^\s*export\s+CHATCUT_MCP_DESKTOP_EXE_PATH=(.+)$/.exec(line);
    if (!match) continue;
    const tokens = tokenizePosixArgs(match[1].trim());
    if (tokens[0] && isAbsoluteTargetPath(tokens[0], "posix")) {
      return [{ kind: "executable", path: tokens[0] }];
    }
  }
  return [];
}

function extractWindowsLauncherTargets(lines) {
  for (let i = lines.length - 1; i >= 0; i -= 1) {
    const trimmed = lines[i].trim();
    if (!trimmed || /^(?:rem\b|::)/i.test(trimmed)) continue;
    const match = /^(?:call\s+)?(.+?)\s+%\*\s*$/i.exec(trimmed);
    if (!match) continue;
    const tokens = tokenizeWindowsArgs(match[1]);
    if (tokens.length === 0) continue;
    const targets = [];
    const command = tokens[0];
    if (command && isAbsoluteTargetPath(command, "win32")) {
      targets.push({ kind: "executable", path: command });
    }
    const entry = tokens[1];
    if (
      entry &&
      !entry.startsWith("-") &&
      !entry.startsWith("/") &&
      isAbsoluteTargetPath(entry, "win32")
    ) {
      targets.push({ kind: "entry", path: entry });
    }
    if (targets.length > 0) return targets;
  }
  for (const line of lines) {
    const quoted = /^\s*set\s+"CHATCUT_MCP_DESKTOP_EXE_PATH=([^"]+)"\s*$/i.exec(
      line,
    );
    const value = quoted
      ? quoted[1].trim()
      : /^\s*set\s+CHATCUT_MCP_DESKTOP_EXE_PATH=(.+)$/i.exec(line)?.[1]?.trim();
    if (value && isAbsoluteTargetPath(value, "win32")) {
      return [{ kind: "executable", path: value }];
    }
  }
  return [];
}

function isAbsoluteTargetPath(value, platform) {
  if (!value || /[\0\r\n]/.test(value)) return false;
  if (platform === "win32") {
    return (
      !/[%!]/.test(value) &&
      (/^[A-Za-z]:[\\/]/.test(value) || /^\\\\[^\\]/.test(value))
    );
  }
  return value.startsWith("/") && !/[$`]/.test(value);
}

async function isLauncherAccessible(launcherPath, platform, fsImpl) {
  try {
    await fsImpl.access(
      launcherPath,
      platform === "win32" ? constants.F_OK : constants.X_OK,
    );
    return true;
  } catch {
    return false;
  }
}

function platformDisplayName(platform, arch) {
  if (platform === "darwin") {
    return arch === "arm64" ? "macOS (Apple Silicon)" : `macOS (${arch})`;
  }
  if (platform === "win32") return `Windows (${arch})`;
  return `${platform} (${arch})`;
}

function resolveDiskTargetPath(declaredPath) {
  // Packaged Electron apps pass `<dir>/app.asar/out/main/mcp/server.js`. Plain
  // Node cannot stat virtual paths inside an `.asar` archive file, so verify
  // the enclosing `.asar` archive on disk instead.
  const asarMatch = /^(.*?\.asar)(?:[\\/]|$)/i.exec(declaredPath);
  return asarMatch ? asarMatch[1] : declaredPath;
}

function spawnLauncherPassthrough(
  spec,
  {
    processRef = process,
    signal,
    spawnImpl = spawn,
    stderr = process.stderr,
  } = {},
) {
  return new Promise((resolve) => {
    let settled = false;
    let spawned = false;
    const child = spawnImpl(spec.command, spec.args, {
      env: spec.env,
      stdio: "inherit",
      windowsHide: spec.windowsHide,
    });

    const settle = (outcome) => {
      if (settled) return;
      settled = true;
      processRef.removeListener("SIGINT", forwardSigint);
      processRef.removeListener("SIGTERM", forwardSigterm);
      signal?.removeEventListener("abort", forwardSigterm);
      resolve(outcome);
    };

    const forwardSignal = (sig) => {
      if (!child.killed) {
        try {
          child.kill(sig);
        } catch {
          // Child already exited.
        }
      }
    };
    const forwardSigint = () => forwardSignal("SIGINT");
    const forwardSigterm = () => forwardSignal("SIGTERM");

    if (signal?.aborted) forwardSigterm();
    signal?.addEventListener("abort", forwardSigterm, { once: true });
    processRef.once("SIGINT", forwardSigint);
    processRef.once("SIGTERM", forwardSigterm);
    child.once("spawn", () => {
      spawned = true;
    });
    child.once("error", (error) => {
      const message = error instanceof Error ? error.message : String(error);
      try {
        stderr.write(
          `[chatcut-mcp] failed to launch ${spec.command}: ${message}\n`,
        );
      } catch {
        // Ignore closed stderr.
      }
      settle({ error: message, exitCode: 1, spawned });
    });
    child.once("exit", (code, exitSignal) => {
      if (exitSignal) {
        try {
          stderr.write(`[chatcut-mcp] launcher stopped after ${exitSignal}.\n`);
        } catch {
          // Ignore closed stderr.
        }
      }
      settle({ exitCode: code ?? 1, spawned: true });
    });
  });
}

function tokenizePosixArgs(raw) {
  const tokens = [];
  let i = 0;
  while (i < raw.length) {
    while (i < raw.length && /\s/.test(raw[i])) i += 1;
    if (i >= raw.length) break;
    if (/[|&;<>]/.test(raw[i])) break;
    let token = "";
    let hasExpansion = false;
    while (i < raw.length && !/\s/.test(raw[i]) && !/[|&;<>]/.test(raw[i])) {
      const ch = raw[i];
      if (ch === "'") {
        i += 1;
        while (i < raw.length && raw[i] !== "'") {
          token += raw[i];
          i += 1;
        }
        if (i < raw.length) i += 1;
      } else if (ch === '"') {
        i += 1;
        while (i < raw.length && raw[i] !== '"') {
          if (raw[i] === "\\" && i + 1 < raw.length) {
            const next = raw[i + 1];
            if (next === '"' || next === "\\" || next === "$" || next === "`") {
              token += next;
              i += 2;
              continue;
            }
          }
          if (raw[i] === "$" || raw[i] === "`") hasExpansion = true;
          token += raw[i];
          i += 1;
        }
        if (i < raw.length) i += 1;
      } else if (ch === "\\" && i + 1 < raw.length) {
        token += raw[i + 1];
        i += 2;
      } else {
        if (ch === "$" || ch === "`") hasExpansion = true;
        token += ch;
        i += 1;
      }
    }
    if (hasExpansion) tokens.push(null);
    else if (token.length > 0) tokens.push(token);
  }
  return tokens;
}

function tokenizeWindowsArgs(raw) {
  const tokens = [];
  let i = 0;
  while (i < raw.length) {
    while (i < raw.length && /\s/.test(raw[i])) i += 1;
    if (i >= raw.length) break;
    let token = "";
    if (raw[i] === '"') {
      i += 1;
      while (i < raw.length && raw[i] !== '"') {
        token += raw[i];
        i += 1;
      }
      if (i < raw.length) i += 1;
    } else {
      while (i < raw.length && !/\s/.test(raw[i])) {
        token += raw[i];
        i += 1;
      }
    }
    if (token.length > 0) tokens.push(token);
  }
  return tokens;
}

async function verifyLauncherReady(launcherPath, platform, fsImpl) {
  if (!(await isLauncherAccessible(launcherPath, platform, fsImpl))) {
    return { ready: false, stale: false };
  }
  if (typeof fsImpl.readFile !== "function") {
    return { ready: true, stale: false };
  }
  let contents;
  try {
    contents = await fsImpl.readFile(launcherPath, "utf8");
  } catch (error) {
    if (error?.code === "ENOENT" || error?.code === "EACCES") {
      return { ready: false, stale: false };
    }
    return { ready: true, stale: false };
  }
  const targets = extractDeclaredLauncherTargets(contents, platform);
  for (const target of targets) {
    const diskPath =
      target.kind === "entry"
        ? resolveDiskTargetPath(target.path)
        : target.path;
    const mode =
      target.kind === "executable" && platform !== "win32"
        ? constants.X_OK
        : constants.F_OK;
    try {
      await fsImpl.access(diskPath, mode);
      if (target.kind === "executable") {
        const statFn =
          typeof fsImpl.stat === "function" ? fsImpl.stat : fsImpl.lstat;
        if (typeof statFn === "function") {
          const info = await statFn(diskPath);
          if (info.isDirectory()) {
            return { missingTarget: target.path, ready: false, stale: true };
          }
        }
      }
    } catch {
      return { missingTarget: target.path, ready: false, stale: true };
    }
  }
  return { ready: true, stale: false };
}

function windowsBinaryCandidates(env, homeDir) {
  const localAppData =
    env.LOCALAPPDATA?.trim() || path.win32.join(homeDir, "AppData", "Local");
  const programFiles = env.ProgramFiles?.trim() || "C:\\Program Files";
  return [
    path.win32.join(localAppData, "Programs", "ChatCut", "ChatCut.exe"),
    path.win32.join(localAppData, "Programs", "chatcut-desktop", "ChatCut.exe"),
    path.win32.join(programFiles, "ChatCut", "ChatCut.exe"),
  ];
}
