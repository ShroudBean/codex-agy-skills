#!/usr/bin/env node
const argv = process.argv.slice(2);

if (argv.length === 1 && argv[0] === "mcp") {
  // Fast-path stdio MCP bridge: avoids parsing the full CLI (and its Node 22+
  // JSON import attributes) so `npx -y @chatcut/cli mcp` starts fast on Node 18+.
  const { runMcpStdio } = await import("../src/mcp.mjs");
  process.exitCode = await runMcpStdio();
} else {
  const [{ createCliCancellation }, { runCli }] = await Promise.all([
    import("../src/cli-cancellation.mjs"),
    import("../src/cli.mjs"),
  ]);
  const cancellation = createCliCancellation();
  try {
    process.exitCode = cancellation.exitCode(
      await runCli(argv, {
        get signal() {
          return cancellation.signal;
        },
      }),
    );
  } finally {
    cancellation.dispose();
  }
}
