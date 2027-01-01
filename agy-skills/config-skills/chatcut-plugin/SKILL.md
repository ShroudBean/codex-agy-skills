---
name: chatcut-plugin
description: Develop ChatCut plugins only on explicit request (创建/修改/调试插件). Follow the user's chosen form.
---

## Desktop connection in an external host

Use this procedure only for a ChatCut route compatible with the user's goal.
With working Desktop tools, continue. If tools are missing/disconnected, first
reconnect without installing Desktop:

`npx --yes --prefer-online @chatcut/cli@latest connect --no-install --json`

Use existing authorization for connection and ordinary recovery. Honor actual
host permission requirements without adding a repeated installation approval.
Never remove --no-install to accommodate an older CLI: unguarded connect may
install Desktop. An unsupported flag does not establish that Desktop is absent.
Read-only doctor, an installed trusted launcher and supported host connection
mechanisms can establish availability while the published CLI lacks the guard.

Only an actual Desktop installation requires a host permission click for:

`npx --yes --prefer-online @chatcut/cli@latest connect --allow-install --json`

Explain that this may download/install the signed production Desktop, open it
and connect CLI access. Submit the exact command through the host's supported
permission prompt so the user clicks approval. Auto-allow, standing grants,
bypass mode and a never-approve host cannot supply this installation click.
Do not add permission rules or skill tool pre-approvals. Without a supported
prompt, show the manual command without running it. If installation approval is denied,
respect it; do not retry installation through another tool, installer or flags.
The flag records approval already obtained; it cannot itself prove permission.
Never remove --allow-install or bypass publisher validation to work around a
CLI rejection. Preserve credentials, native-host opt-outs and ownership/path
boundaries during targeted configuration repair.

Check exit code, ok and the original result. Preserve the original error,
diagnose recoverable package, transport or inspection failures within existing
authorization, and inspect current state before retrying an uncertain mutation.
Resume the original task after recovery; continue independent authorized work
when a step remains blocked, honoring any refusal and upload restrictions.
A successful connection proves CLI access separately from native host loading.
Use skills read <name>, tools describe <name> --json and tools call as needed;
preserve projectId and follow actual sign-in/service permission results.
Before any paid generation, obtain a current supported quote for the exact
parameters and explicit approval covering that price and scope. Reuse an
existing approval that still covers the operation; do not invent pricing or
resubmit an uncertain paid job without inspecting its task and billing state.


# ChatCut 插件

Use when the user explicitly asks to create, modify or debug a ChatCut plugin.
The user decides its behavior and presentation. Do not propose plugins on your
own, turn ordinary tasks into plugins, or replace a requested file, answer or
project edit with a plugin. For questions and design reviews, inspect and explain;
only an implementation request authorizes writing and installing a plugin.

## Discover the running contract

Call `read_plugin_authoring({})` before choosing APIs. Its inventory identifies
this build's SDK version, Host and Client services, importable modules, Slots,
source materials and matching TypeScript/JSX authoring kit. Read only the
materials needed by the task, using their returned IDs, such as `context`, `host`,
`project`, `ui`, `contextMenus`, `generation`, `capture` through `export`, or
`playback`. The returned source and declarations are the authority; do not infer
methods from another build or from a service name.

The plugin runtime requires a compatible ChatCut Desktop host.
If the target host does not expose it, report the missing capability. A missing
or stopped Desktop is not a reason to install another app version automatically.

Read [the development reference](references/authoring.md). For a simple Client
plugin, copy `templates/plugin.json` and `templates/index.js` into an independent
workspace directory. These CommonJS files can be installed directly. Preserve
the user's source files separately from the installed immutable revision.

For TypeScript, JSX, relative imports or Host Remote services, use the matching
kit advertised by `authoring.kit`. Copy it to a writable directory and follow its
setup, check and build commands. Build a `.chatcutplugin` before installing it.
Do not edit the installed app or use declarations from an unrelated checkout.

## Implement the requested behavior

- Export `inject` with the actual Cordis service dependencies and `apply(ctx)`.
  Use the native Cordis lifecycle for registrations and cleanup.
- Client owns UI: register components through `ctx.slots`, register keyboard
  actions through `ctx.shortcuts`, and add object actions through
  `ctx.contextMenus`. Use advertised Slots and the user's chosen placement.
- Use the host's shared UI components, semantic theme tokens and `ctx.locale`.
  Read `page`, `theme` and `composition` materials when relevant. The plugin
  should look and behave like the surrounding app.
- Client `ctx.project` is read-only. Host `ctx.project` reads and updates the
  native Memory Project through revision-checked transactions. Use a typed
  Remote service for a UI action that needs Host work; build tooling generates
  the Remote declarations and codecs. Inspect Remote results before using them.
- Host `assets`, `generation`, `capture`, `export`, `storage` and `storageDomain`
  have separate contracts. Read the relevant material instead of reconstructing
  an Agent tool's arguments. Node file operations belong to Host code.
- Client `ctx.sessions` creates or retains the current app's Agent conversations.
  Submission acceptance is not completion; observe actual session state and
  release the reference when finished. Do not assume an Agent preset or a typed
  image/structured-output request interface.
- Use `ctx.playback.editor` for the editor, or mount `ctx.playback.Player` for an
  independent draft preview. Capture and export can take an explicit model.
- Start expensive operations from the requested user interaction. Show measured
  progress when available and an indeterminate state otherwise. Handle failed,
  cancelled and unavailable results without presenting them as success.

## Install, use and revise

Call `manage_project_plugins({ action: "install", target: absolutePath })` with
the source directory or built `.chatcutplugin`. Reinstall after editing to publish
the next immutable revision. `list`, `set_enabled` and `remove` manage the current
app profile's plugins; these operations can affect all its open project windows.
Keep unrelated plugins intact.

An `application: "saved"` receipt proves persisted installation, not successful
execution. Check the plugin's state and error in Workspace → Plugins and
exercise its requested action in the actual project window. `inspect_app` can
inspect rendered controls and capture the app window. Use available computer
interaction to check the action, focus, dismissal and error feedback. If runtime
or visual verification is unavailable, say which part remains unverified.

Verify disable/remove releases the plugin's UI and registrations while retaining
unrelated project content. Finish with its source location, where the user finds
it, installation outcome and the behavior actually checked. Do not add unrelated
features or create a replacement plugin when asked to revise the existing one.
