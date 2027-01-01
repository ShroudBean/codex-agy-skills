import { existsSync } from "node:fs";

// Both the npm tarball and Desktop's standalone Doctor carry the same
// dependency-free harness module. Running from source needs no build step.
const bundled = new URL("../dist/skill-surfaces.mjs", import.meta.url);
export const { filterSkillTools } = await import(
  existsSync(bundled)
    ? bundled.href
    : "../../../packages/harness/src/skill-surfaces.mjs"
);
