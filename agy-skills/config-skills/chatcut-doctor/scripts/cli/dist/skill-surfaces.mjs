import { AsyncLocalStorage } from "node:async_hooks";

// Bind the Desktop opt-in to one turn, including its async tool callbacks.
// Evaluations and standalone hosts can select the same surface at startup.
const scriptMode = new AsyncLocalStorage();
export function isAgentScriptModeEnabled() {
  return (
    process.env.CHATCUT_AGENT_SCRIPT_MODE === "1" ||
    scriptMode.getStore() === true
  );
}
export function withAgentScriptMode(enabled, run) {
  return scriptMode.run(enabled, run);
}

const SURFACE_BLOCK_START =
  /^<!-- @surfaces ([a-z][a-z0-9-]*(?: [a-z][a-z0-9-]*)*) -->$/;
const SURFACE_BLOCK_END = "<!-- @end-surfaces -->";
const SURFACE_DIRECTIVE = /@(?:end-)?surfaces\b/;

/**
 * Keep unmarked text and blocks marked for this surface. Marker lines are removed.
 * Malformed markers throw: silently dropping text would remove rules from a host.
 */
export function filterSkillSurfaces(content, surface) {
  const requested = typeof surface === "string" ? [surface] : surface;
  if (!requested.length) throw new Error("No Skill surfaces requested");
  for (const value of requested) {
    if (!/^[a-z][a-z0-9-]*$/.test(value))
      throw new Error(`Invalid Skill surface: ${value}`);
  }
  content = filterSkillTools(
    content,
    !requested.includes("web") && isAgentScriptModeEnabled(),
  );
  const kept = [];
  let block;
  // Formatters pad markers with blank lines; removing a marker must not stack them.
  let collapseBlank = false;
  content.split("\n").forEach((line, index) => {
    const text = line.endsWith("\r") ? line.slice(0, -1) : line;
    const start = SURFACE_BLOCK_START.exec(text);
    if (start) {
      if (block) throw new Error(`Nested surface block at line ${index + 1}`);
      const surfaces = start[1].split(" ");
      if (new Set(surfaces).size !== surfaces.length)
        throw new Error(`Duplicate surface at line ${index + 1}`);
      block = { line: index + 1, surfaces: new Set(surfaces) };
      collapseBlank = true;
      return;
    }
    if (text === SURFACE_BLOCK_END) {
      if (!block)
        throw new Error(`Surface block end without start at line ${index + 1}`);
      block = undefined;
      collapseBlank = true;
      return;
    }
    if (SURFACE_DIRECTIVE.test(text))
      throw new Error(`Malformed surface marker at line ${index + 1}: ${text}`);
    if (block && !requested.some((value) => block.surfaces.has(value))) return;
    if (text.trim()) collapseBlank = false;
    else if (collapseBlank && (kept.at(-1)?.trim() ?? "") === "") return;
    kept.push(line);
  });
  if (block) throw new Error(`Unclosed surface block from line ${block.line}`);
  return kept.join("\n");
}

// Select authored alternatives before parsing Markdown. Keep the surrounding
// bytes intact, including table rows, fenced samples and YAML block strings.
export function filterSkillTools(content, script = isAgentScriptModeEnabled()) {
  if (!content.includes("<!-- @tools") && !content.includes("@end-tools"))
    return content;
  // One HTML comment can span a Markdown list or table. Keep unmarked
  // lines shared so alternatives never need to copy the surrounding rows.
  let block;
  const kept = [];
  for (const line of content.split("\n")) {
    const marker = line.trim();
    if (marker === "<!-- @tools" && !block) block = "shared";
    else if (marker === "@legacy" && block === "shared") block = "legacy";
    else if (marker === "@script" && block === "legacy") block = "script";
    else if (marker === "@shared" && block === "script") block = "shared";
    else if (
      marker === "@end-tools -->" &&
      (block === "script" || block === "shared")
    )
      block = undefined;
    else if (
      /^(?:<!-- @tools\b|@end-tools\b)/.test(marker) ||
      (block && /^@(legacy|script|shared)\b/.test(marker))
    )
      throw new Error("Malformed Skill tool section: " + marker);
    else if (!block || block === "shared" || (block === "script") === script)
      kept.push(line);
  }
  if (block) throw new Error("Unclosed Skill tool section");
  return kept.join("\n");
}
