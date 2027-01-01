import { lstat } from "node:fs/promises";
import path, { posix } from "node:path";

export const UNSAFE_DESKTOP_SOCKET_CODE = "unsafe_socket_path";

const FALLBACK_DIR_PATTERN = /^(?:\/private)?\/tmp\/chatcut-mcp-\d+$/;

/**
 * Verifies a POSIX Desktop MCP socket before the CLI connects or sends the
 * reusable invocation capability and tool parameters:
 * - Generated fallback paths require a real, user-owned 0700 parent directory.
 * - Any socket endpoint (including explicit sticky /tmp overrides) must be a
 *   real socket owned by the current OS user.
 */
export async function assertTrustedDesktopSocket(socketPath) {
  if (isWindowsSocketPath(socketPath)) return;
  if (typeof process.getuid !== "function") {
    throw createUnsafeSocketError(
      "Cannot determine current OS user ID to verify the Desktop socket.",
      socketPath,
    );
  }
  if (!socketPath || socketPath.includes("\0")) {
    throw createUnsafeSocketError(
      "Refusing invalid Desktop socket path.",
      socketPath,
    );
  }

  const uid = process.getuid();
  const absSocket = posix.resolve(path.resolve(socketPath));
  const parentDir = posix.dirname(absSocket);

  if (FALLBACK_DIR_PATTERN.test(parentDir)) {
    let parentInfo;
    try {
      parentInfo = await lstat(parentDir);
    } catch (error) {
      if (error?.code === "ENOENT") {
        throw Object.assign(new Error(`connect ENOENT ${socketPath}`), {
          code: "ENOENT",
          path: socketPath,
        });
      }
      throw error;
    }

    if (parentInfo.isSymbolicLink() || !parentInfo.isDirectory()) {
      throw createUnsafeSocketError(
        `Refusing Desktop fallback socket parent that is not a real directory: ${parentDir}`,
        parentDir,
      );
    }
    if (parentInfo.uid !== uid) {
      throw createUnsafeSocketError(
        `Refusing Desktop fallback socket parent owned by uid ${parentInfo.uid} (expected ${uid}): ${parentDir}`,
        parentDir,
      );
    }
    if ((parentInfo.mode & 0o077) !== 0) {
      throw createUnsafeSocketError(
        `Refusing non-private Desktop fallback socket directory (mode 0${(parentInfo.mode & 0o7777).toString(8)}): ${parentDir}`,
        parentDir,
      );
    }
  }

  let socketInfo;
  try {
    socketInfo = await lstat(absSocket);
  } catch (error) {
    if (error?.code === "ENOENT") {
      throw Object.assign(new Error(`connect ENOENT ${socketPath}`), {
        code: "ENOENT",
        path: socketPath,
      });
    }
    throw error;
  }

  if (socketInfo.isSymbolicLink() || !socketInfo.isSocket()) {
    throw createUnsafeSocketError(
      `Refusing to connect to non-socket Desktop endpoint: ${socketPath}`,
      socketPath,
    );
  }
  if (socketInfo.uid !== uid) {
    throw createUnsafeSocketError(
      `Refusing to connect to Desktop socket owned by uid ${socketInfo.uid} (expected ${uid}): ${socketPath}`,
      socketPath,
    );
  }
}

function createUnsafeSocketError(message, targetPath) {
  return Object.assign(new Error(message), {
    code: UNSAFE_DESKTOP_SOCKET_CODE,
    path: targetPath,
    stage: "desktop",
  });
}

function isWindowsSocketPath(socketPath) {
  return process.platform === "win32" || /^\\\\[.?]\\pipe\\/i.test(socketPath);
}
