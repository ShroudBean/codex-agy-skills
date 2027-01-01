Read this manual for Design Style caption preferences, linked scene templates, catalog filters, applied-style workspace files and reference images. The `manage_design_style` tool description holds the core contract.

# Design Styles and linked templates

## Applying a style

- `apply` (saved `designStyleId`) and `apply_preset` (catalog `presetId`) set the project's active style and copy each member template's source files, `properties.json` and preview image into `workspace/design-style/<style>/<member>/` in the project folder. The result lists each member's role, title, templateId, size, duration and local files; a member whose files cannot be read is listed with the reason and does not fail the apply.
- A member is a template: `manage_template apply` places it as is, and its copied source can be adapted and imported with `push_asset`. Template IDs are not project asset IDs; use the IDs `manage_template` returns.
- `list_presets` filters by `applicableLanguages` (`cjk`/`western`), `scenario` (a preset's `applicableScenarios` tag) and `query`; `locale` localizes names only. There is no platform or region filter.

## Details

- get also returns linked sceneTemplateDetails (role, ID, description and companion requirements) and reviewed font pools.
- update: instead of editing a shared style, create a separate variant.

## Caption preferences

designSpec.captionTemplates holds templateIds (linked published caption template UUIDs), preferredTemplateId (one linked UUID or null), and preferredPreset ({"kind":"builtin","id":"preset-key"} or {"kind":"saved","id":"UUID","surface":"web"|"desktop"}, or null). Set at most one preference; updates replace captionTemplates whole, so get first to preserve links.

captionTemplateDetails (from get) resolves each linked template (id/status, and when available name/kind/languages/fontsByLanguage). Unavailable templates or lookup failures never authorize substitution; a matching language variant (e.g. zh-Hans) must exist—applicableLanguages and font recommendations do not prove caption language support. Never silently fall back to English or another template.

Preferences are advisory: selecting or updating a Design Style never enables, restyles or replaces timeline captions. Plan-only requests inspect/explain without edits or transcription. Apply only when requested and usable transcript/caption content exists; templates change appearance, not text or translation.

Published templates: use edit_captions action="template" with json {"catalogTemplateId":"UUID","languageCode":"zh-Hans"} (on Web include the target caption trackId), using an actual supported language. Built-in preferences: apply directly via edit_captions action="template" with templatePreset="<preset-key>" (or customize via action="style" with {"preset":"<preset-key>", ...}); edit_captions action="template" without a preset lists published and saved templates only. get does not resolve built-in or user-saved preset availability. Saved preferences: resolve the exact ID in the indicated library (Desktop uses the recorded template call and presetSnapshot; Web has no legacy preset_list/preset_apply). If unavailable, explain and ask for a replacement.

Scene MG templateRefs are separate scene/project-template references, not caption templates or project asset IDs. Apply selected templates via manage_template (only returned project asset/item IDs work with inspect_asset/edit_item), honor sceneTemplateDetails companion/layer/time-range requirements, and never apply scene MG assets as subtitles.

Reference images: thumbnailUrl is only the UI cover; save the URL in designSpec.images to guide generation. referenceSources records provenance only and does not deliver image bytes. Style names are unique per user (collisions get a numeric suffix).
