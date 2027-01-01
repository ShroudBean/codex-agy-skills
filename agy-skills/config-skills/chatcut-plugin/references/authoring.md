# Developing a ChatCut plugin

The running host's `read_plugin_authoring` inventory and returned materials are
the contract. This reference describes the workflow; it does not substitute its
own definitions for the SDK.

## Source, build and installation

A plugin lives in a user-owned directory. The two-file template in `../templates`
contains a `plugin.json` manifest and a CommonJS Client entry exporting `inject`
and `apply`. It registers a component in the `workspace.panels` Slot. Install
that directory with `manage_project_plugins`; editing its source does not change
the installed revision until it is installed again.

The manifest declares `id`, `name`, `description`, `version`, the
`engines.chatcut-plugin` SDK range and `entries.host` and/or `entries.client`.
Entry paths are relative to the source directory. A plugin's version and the SDK
version are independent. Use only the services and module identities advertised
by the target host.

JavaScript entries installed from a directory must already be self-contained
CommonJS. TypeScript, JSX, relative source imports and Host Remote services need
a build. For these use `authoring.kit` from `read_plugin_authoring({})`: copy the
kit to a writable directory, follow its setup, then run the exact advertised
check/build commands. The kit carries matching native type declarations and the
Remote generator; no ChatCut checkout or native Flux installation is needed.

A checkout developer can use the same builder:

```sh
pnpm plugin:author check /absolute/plugin-directory
pnpm plugin:author build /absolute/plugin-directory --out /absolute/plugin.chatcutplugin
```

These commands validate and compile; they do not execute the plugin. Install the
built file through `manage_project_plugins`. If the kit is unavailable or belongs
to another host version, report it instead of guessing types or installing an
unrelated SDK.

## Host and Client

Both entries receive native Cordis contexts. Export `inject` listing the service
names needed by that entry and register work in `apply(ctx)`. Registrations and
`ctx.effect` cleanup follow the owning plugin's lifetime.

Client services are `project`, `slots`, `shortcuts`, `playback`, `sessions`,
`fileActions`, `locale`, `selection`, `contextMenus` and `remote`. `project` exposes a read-only
native snapshot and subscription. Client modules include the React runtime and
selected `@chatcut/ui` components listed in the inventory.

In an editor, inject `selection` to follow the current read-only selection.
Use `useSyncExternalStore(ctx.selection.subscribe, ctx.selection.getSnapshot)`
in a panel. Filter by `kind` (for example, `item`) and resolve IDs against the
project snapshot. An empty array means nothing is selected. The array has no
focus or ordering semantics.

Host services include `project`, `assets`, `generation`, `capture`, `export`,
`storage`, `storageDomain` and `typert`. Host also receives `projectId` and
`projectPath`. Read the corresponding source material for exact signatures.
Host code can use Node built-ins; Client code cannot import Node modules.

For UI-triggered Host work, define a `TypertRemoteService` with decorated
`@Remote` methods, mount it with `ctx.plugin`, and build the plugin. Client imports
`@chatcut/plugin/remote` for the generated types and calls its namespace through
`ctx.remote`. A result is `{ ok: true, value }` or `{ ok: false, error }`; propagate
the real error and do not assume every returned Promise succeeded. The current
carrier supports unary calls. For ongoing work, expose status reads and let the
Client observe or poll them with cleanup; do not invent streaming Remote methods.

## UI, state and edits

Use `ctx.slots.inject(slotName, () => ctx.slots.register(...))` with the Slots
advertised by this host. Workspace panel registrations carry their `id` and
localized `label`; toolbar Slots hold controls. The `contextMenu.icon` Slot is
keyed for menu glyphs. Register actual menu actions through `ctx.contextMenus`,
with the captured typed target, action labels and callbacks.

Register translations in `ctx.locale`, then bind the plugin's own namespace.
The service reads the app's language; it does not change it. Shared components
and semantic theme tokens keep the panel consistent with ChatCut. A mounted
`ctx.playback.Player` owns an independent native preview; its `model` does not
replace the user's current timeline.

Read native project data on Client for display. A Host edit reads a revision,
then calls `ctx.project.update({ expectedRevision }, draft => { ... })`. The
normal project validation, history and persistence own the accepted update.
Handle revision conflicts by rereading before deciding whether to retry. Never
retry a paid generation merely because a response was lost: retain its job IDs
and restore/read the existing task.

`ctx.generation` produces tasks whose state includes per-job failures and whose
wait includes asset import. `ctx.assets` imports local files or URLs and reads
original asset frames (`readFrames`) or PCM audio (`readAudio`). `ctx.capture`
reads selected frames (`readFrames`) or mixed PCM audio (`readAudio`) from a
draft model without exposing a capture-session lifecycle. `ctx.export` supports
explicit draft models as well as the current project. Check completion state
before using an output path. See the `generation`, `assets` and `export`
materials for exact input and result types.

## Validation and revision

After installation, check Workspace → Plugins for the actual revision and
running/error state, then exercise the requested UI action. The saved registry is
not proof that Host or Client loaded. Use `inspect_app` for rendered controls and
visual evidence when the window is available. Verify a disabled or removed
plugin releases its controls, menus, shortcuts and subscriptions. Its accepted
project edits remain project data.

Keep source and installed code separate: fixes are made in the source directory,
checked and built, then installed under the same plugin ID. A failed update must
not be reported as running the new revision. Report any remaining verification
limit. Do not change the plugin's scope or presentation without the user's request.
