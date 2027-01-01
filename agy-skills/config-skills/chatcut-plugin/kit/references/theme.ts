import { uiMetrics } from "@chatcut/design-system/metrics";

/** Semantic roles shared with DOM controls. Values resolve in the mounted view. */
export const UI_THEME_COLORS = {
  background: "--background",
  border: "--border",
  destructive: "--destructive",
  divider: "--divider",
  foreground: "--foreground",
  primary: "--primary",
  primaryForeground: "--primary-foreground",
  success: "--success",
  surfaceBase: "--surface-base",
  surfaceDefault: "--surface-default",
  surfaceOverlay: "--surface-overlay",
  surfaceRaised: "--surface-raised",
  textSecondary: "--text-secondary",
  textTertiary: "--text-tertiary",
  warning: "--warning",
} as const;

export type UiThemeSnapshot = Readonly<{
  /** Browser-resolved CSS colors accepted by CanvasRenderingContext2D.fillStyle. */
  colors: Readonly<Record<keyof typeof UI_THEME_COLORS, string>>;
  /** CSS font shorthand, using the inherited family and shared UI size roles. */
  fonts: Readonly<Record<keyof typeof uiMetrics.font, string>>;
}>;

export type ObserveThemeChangesOptions = {
  /** Re-run `refresh` on window resize and element ResizeObserver ticks. Default: `true`. */
  observeResize?: boolean;
};

const NON_THEME_STYLE_ATTRIBUTES = [
  "data-radix-outside-pointer-style",
  "data-remove-scroll-bar-style",
] as const;

const NON_THEME_HEAD_TAGS = new Set([
  "BASE",
  "META",
  "NOSCRIPT",
  "SCRIPT",
  "TITLE",
]);

const NON_THEME_ANCESTOR_CLASSES = new Set([
  "dockview-dragging",
  "dockview-resizing",
  "dv-active-group",
  "dv-active-tab",
  "dv-animation",
  "dv-dragging",
  "dv-hidden",
  "dv-inactive-group",
  "dv-inactive-tab",
  "dv-resize-container",
  "dv-sash-hover",
  "dv-visible",
  "hidden",
  "visible",
]);

const LAYOUT_ONLY_STYLE_PROPERTIES = new Set([
  "bottom",
  "contain",
  "cursor",
  "display",
  "height",
  "inset",
  "left",
  "max-height",
  "max-width",
  "min-height",
  "min-width",
  "opacity",
  "overflow",
  "overflow-x",
  "overflow-y",
  "pointer-events",
  "position",
  "right",
  "top",
  "touch-action",
  "transform",
  "translate",
  "user-select",
  "visibility",
  "width",
  "will-change",
  "z-index",
]);

/** Whether a CSS declaration only changes layout/interaction geometry and never colors or fonts. */
export function isLayoutOnlyStyleProperty(property: string): boolean {
  return LAYOUT_ONLY_STYLE_PROPERTIES.has(property);
}

function isNonThemeHeadNode(node: Node | null): boolean {
  if (!node || node.nodeType !== 1) return false;
  const el = node as Element;
  for (const attr of NON_THEME_STYLE_ATTRIBUTES) {
    if (el.hasAttribute(attr)) return true;
  }
  const tag = el.tagName;
  if (NON_THEME_HEAD_TAGS.has(tag)) return true;
  if (tag === "LINK") {
    const rel = el.getAttribute("rel")?.trim().toLowerCase();
    if (rel) {
      const tokens = rel.split(/\s+/);
      if (tokens.includes("stylesheet")) return false;
      if (tokens.includes("preload")) {
        return el.getAttribute("as")?.trim().toLowerCase() !== "style";
      }
      return true;
    }
  }
  return false;
}

function isNonThemeClassMutation(
  oldClass: string | null,
  nextClass: string | null,
): boolean {
  if (oldClass === nextClass) return true;
  const prevTokens = new Set((oldClass ?? "").split(/\s+/).filter(Boolean));
  const nextTokens = new Set((nextClass ?? "").split(/\s+/).filter(Boolean));
  for (const token of nextTokens) {
    if (!prevTokens.has(token) && !NON_THEME_ANCESTOR_CLASSES.has(token)) {
      return false;
    }
  }
  for (const token of prevTokens) {
    if (!nextTokens.has(token) && !NON_THEME_ANCESTOR_CLASSES.has(token)) {
      return false;
    }
  }
  return true;
}

function parseInlineStyleDeclarations(
  cssText: string | null,
): Map<string, string> {
  const map = new Map<string, string>();
  if (!cssText) return map;
  for (const decl of cssText.split(";")) {
    const colon = decl.indexOf(":");
    if (colon <= 0) continue;
    const prop = decl.slice(0, colon).trim().toLowerCase();
    if (!prop) continue;
    map.set(prop, decl.slice(colon + 1).trim());
  }
  return map;
}

function isLayoutOnlyStyleMutation(
  oldStyle: string | null,
  nextStyle: string | null,
): boolean {
  if (oldStyle === nextStyle) return true;
  const prev = parseInlineStyleDeclarations(oldStyle);
  const next = parseInlineStyleDeclarations(nextStyle);
  for (const [prop, value] of next) {
    if (prev.get(prop) !== value && !LAYOUT_ONLY_STYLE_PROPERTIES.has(prop)) {
      return false;
    }
  }
  for (const prop of prev.keys()) {
    if (!next.has(prop) && !LAYOUT_ONLY_STYLE_PROPERTIES.has(prop)) {
      return false;
    }
  }
  return true;
}

function isInsideNonThemeHeadNode(node: Node | null, head: Node): boolean {
  for (
    let current: Node | null = node;
    current && current !== head;
    current = current.parentNode
  ) {
    if (isNonThemeHeadNode(current)) return true;
  }
  return false;
}

function hasThemeRelevantMutation(
  records: readonly MutationRecord[],
  doc: Document,
): boolean {
  for (const record of records) {
    if (
      record.target !== doc.head &&
      isInsideNonThemeHeadNode(record.target, doc.head)
    ) {
      continue;
    }
    if (record.target === doc.head || doc.head.contains(record.target)) {
      if (record.type === "childList") {
        let relevant = false;
        for (const node of record.addedNodes) {
          if (!isNonThemeHeadNode(node)) {
            relevant = true;
            break;
          }
        }
        if (!relevant) {
          for (const node of record.removedNodes) {
            if (!isNonThemeHeadNode(node)) {
              relevant = true;
              break;
            }
          }
        }
        if (relevant) return true;
        continue;
      }
      if (
        record.type === "characterData" &&
        isNonThemeHeadNode(record.target.parentElement)
      ) {
        continue;
      }
      if (record.type === "attributes" && isNonThemeHeadNode(record.target)) {
        continue;
      }
      return true;
    }
    if (
      record.type === "attributes" &&
      record.target !== doc.documentElement &&
      record.target.nodeType === 1
    ) {
      if (record.attributeName === "style") {
        const nextStyle = (record.target as Element).getAttribute("style");
        if (isLayoutOnlyStyleMutation(record.oldValue, nextStyle)) {
          continue;
        }
      } else if (record.attributeName === "class") {
        const nextClass = (record.target as Element).getAttribute("class");
        if (isNonThemeClassMutation(record.oldValue, nextClass)) {
          continue;
        }
      }
    }
    return true;
  }
  return false;
}

/** Subscribe after mounting, paint once yourself, and stop on view cleanup.
 * Coalesces theme changes before paint. CSSOM writers signal through the host's
 * data-custom-appearance revision. Stylesheet loads/edits and web fonts also repaint.
 */
export function observeThemeChanges(
  element: HTMLElement,
  refresh: () => void,
  options?: ObserveThemeChangesOptions,
): () => void {
  const doc = element.ownerDocument;
  const view = doc.defaultView!;
  const observeResize = options?.observeResize !== false;
  let frame: number | undefined;
  const schedule = () => {
    frame ??= view.requestAnimationFrame(() => {
      frame = undefined;
      refresh();
    });
  };
  const observer = new view.MutationObserver((records) => {
    if (hasThemeRelevantMutation(records, doc)) {
      schedule();
    }
  });
  for (
    let scope: HTMLElement | null = element;
    scope;
    scope = scope.parentElement
  )
    observer.observe(scope, {
      attributeFilter: [
        "class",
        "style",
        "data-chatcut-skin",
        "data-color-darkroom",
        "data-custom-appearance",
        "data-theme",
      ],
      attributeOldValue: true,
      attributes: true,
    });
  observer.observe(doc.head, {
    attributeFilter: ["href", "media", "disabled"],
    attributes: true,
    characterData: true,
    childList: true,
    subtree: true,
  });
  const onHeadLoad = (event: Event) => {
    if (isNonThemeHeadNode(event.target as Node | null)) return;
    schedule();
  };
  doc.head.addEventListener("load", onHeadLoad, true);
  doc.fonts?.addEventListener("loadingdone", schedule);
  if (observeResize) {
    view.addEventListener("resize", schedule);
  }
  const media = view.matchMedia
    ? [
        "(prefers-color-scheme: dark)",
        "(prefers-contrast: more)",
        "(prefers-contrast: less)",
        "(prefers-contrast: custom)",
        "(forced-colors: active)",
      ].map((query) => view.matchMedia(query))
    : [];
  for (const query of media) query.addEventListener("change", schedule);
  const sizeObserver =
    observeResize && view.ResizeObserver
      ? new view.ResizeObserver(schedule)
      : null;
  sizeObserver?.observe(element);
  return () => {
    observer.disconnect();
    sizeObserver?.disconnect();
    doc.head.removeEventListener("load", onHeadLoad, true);
    doc.fonts?.removeEventListener("loadingdone", schedule);
    if (observeResize) {
      view.removeEventListener("resize", schedule);
    }
    for (const query of media) query.removeEventListener("change", schedule);
    if (frame !== undefined) view.cancelAnimationFrame(frame);
  };
}

const UI_THEME_COLOR_ROLES = Object.keys(
  UI_THEME_COLORS,
) as (keyof typeof UI_THEME_COLORS)[];
const UI_THEME_FONT_ROLES = Object.keys(
  uiMetrics.font,
) as (keyof typeof uiMetrics.font)[];

/** Read after mounting. CSS remains the theme authority, including user overrides. */
export function readUiTheme(element: HTMLElement): UiThemeSnapshot {
  const doc = element.ownerDocument;
  const view = doc.defaultView!;
  const root = doc.createElement("span");
  // Batch all role probes in one contained subtree so Blink resolves every token
  // in a single UpdateLayoutTree pass instead of 20 alternating write->read passes.
  root.style.cssText =
    "all: initial; position: absolute; visibility: hidden; pointer-events: none; contain: strict; font-family: inherit;";
  const colorProbes: HTMLSpanElement[] = [];
  for (const role of UI_THEME_COLOR_ROLES) {
    const probe = doc.createElement("span");
    probe.style.cssText = "all: initial; font-family: inherit;";
    probe.style.color = `var(${UI_THEME_COLORS[role]})`;
    root.appendChild(probe);
    colorProbes.push(probe);
  }
  const fontProbes: HTMLSpanElement[] = [];
  for (const role of UI_THEME_FONT_ROLES) {
    const probe = doc.createElement("span");
    probe.style.cssText = "all: initial; font-family: inherit;";
    probe.style.fontSize = `var(--ui-font-${role}, ${uiMetrics.font[role]}px)`;
    root.appendChild(probe);
    fontProbes.push(probe);
  }
  element.appendChild(root);
  try {
    const colors = {} as Record<keyof typeof UI_THEME_COLORS, string>;
    for (let i = 0; i < UI_THEME_COLOR_ROLES.length; i += 1) {
      colors[UI_THEME_COLOR_ROLES[i]!] = view.getComputedStyle(
        colorProbes[i]!,
      ).color;
    }
    const fonts = {} as Record<keyof typeof uiMetrics.font, string>;
    for (let i = 0; i < UI_THEME_FONT_ROLES.length; i += 1) {
      const style = view.getComputedStyle(fontProbes[i]!);
      fonts[UI_THEME_FONT_ROLES[i]!] = `${style.fontSize} ${style.fontFamily}`;
    }
    return Object.freeze({
      colors: Object.freeze(colors),
      fonts: Object.freeze(fonts),
    });
  } finally {
    root.remove();
  }
}
