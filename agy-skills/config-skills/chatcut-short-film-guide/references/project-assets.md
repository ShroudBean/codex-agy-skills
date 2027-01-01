# Project assets

Folders say what an asset belongs to, names say which piece and version it is, and the script's reference list says where each reference stands, so the user can find anything at a glance and every later session attaches the same references.

## Folders

Start with one folder per kind of asset, created with its first asset: generation (each batch entry too), `push_asset` and `import_url` take `folder`, a bin path whose missing bins are created. Where a tool has no `folder`, move the asset once it lands (`manage_media_pool`, `move_assets`). Kinds hold still while temporary status and scene wording change, so folders follow the kind, not temporary stages or individual shots. Name folders in the user's language.

- **Single film:** `References / 参考资料` (what the user brings), `People / 人物` (character sheets), `Places / 场景` (scene plates), `Products / 产品` (product sheets and states), `Boards / 分镜`, `Clips / 镜头` (generated video clips, screen tests included), `Sound / 声音` (voice and music), `Script / 脚本` (the script text). A new recurring kind, such as props (`Props / 道具`), gets its own folder.
- **Multi-episode series (one project per series):** shared assets stay once in those top-level kind folders (`People / 人物`, `Places / 场景`, `Props / 道具`, `Sound / 声音`, `References / 参考资料`, `Script / 脚本`). Episode-specific boards, video clips and episode audio go into one folder per episode under `Episodes / 分集`, zero-padded so episodes sort in order (`Episodes/Episode 01`, `分集/第01集`). When a single film expands to a second episode, move episode 1's own boards and clips into `Episodes/Episode 01` (`分集/第01集`). Keep one timeline per episode (duplicate and hide the old copy before major rewrites rather than keeping extra scratch timelines), and give the episode's script, folder and timeline the same name (`Episode 01` / `第01集`) so any session matches them without guessing.

Do not create a subfolder per scene or per shot: deep folder trees slow down reviewing versions, and plain numbered names already group every version of the same clip together when sorted by name.

## Keeping it readable

The user should be able to see, without asking, what is in use, what waits for them and what was set aside. They decide in the chat and look in the project between messages, so folders, names and the script's list already show what they just said, and the reply says where things stand.

People read a folder as what is live:

- **References (`People`, `Places`, `Products`, `Props`):** the folder shows what is locked and what is being chosen from, new options included. What was passed over, turned down (asking for another direction turns the batch down) or replaced stays in the project, in a `Candidates / 候选` subfolder inside that kind (`人物/候选`).
- **Video clips and sound:** usable versions still being compared or cut together stay side by side in their folder (`Clips / 镜头`, or `Episodes/Episode 01` / `分集/第01集` in a series), grouped by their numbered names. Clearly failed, rejected or replaced versions move into that folder's `Candidates / 候选` subfolder (`镜头/候选` or `分集/第01集/候选`) instead of being deleted, so usable versions stay uncluttered while nothing is lost; the chosen version goes onto the timeline.

## Names

Use plain, everyday words in the user's language so someone with no film-production background can tell what every file is at a glance. Avoid production jargon and shorthand such as `SC`, `SH`, `take` or `B2`.

- **Locked references** get a short, clear name (`hero`, `hero_suit`, `bathroom`, `towel_dull`), ASCII when prompts are English, one name per image. Use the exact same name in the script, in the prompt (`@Image1 (hero)`) and as the asset's display name (`manage_media_pool`, `rename_asset`).
- **Reference options** keep the name, a number and a few words on their direction, in the user's language: `mia_option1_street-style` (`mia_候选1_街头风`, `客厅_候选2_暖色复古`). Rename the user's pick to the locked name.
- **Replacing a locked reference:** rename the old one with a suffix (`hero_old1`) and move it into that kind's `Candidates / 候选` folder; give the new one the locked name so it always points to the image in use.
- **Boards and video clips** lead with a fixed, zero-padded number, then a plain version number, then a few words describing the picture (in the user's language):
  - Single film: `board_01_v1` (`分镜01_第1版`), `clip_01_v1_opening_door` (`镜头01_第1版_推门`), `clip_01_v2_opening_door` (`镜头01_第2版_推门`), `clip_02_v1_dialogue` (`镜头02_第1版_对话`).
  - Multi-episode series: prefix with the zero-padded episode so names stay unambiguous in search and on timelines: `ep01_board_01_v1` (`第01集_分镜01_第1版`), `ep01_clip_01_v1_opening_door` (`第01集_镜头01_第1版_推门`), `ep01_clip_01_v2_opening_door` (`第01集_镜头01_第2版_推门`).
  - Keep the same prefix and version number when rendering a higher-resolution final from a draft (`clip_01_v2_1080p` / `镜头01_第2版_1080p`), so the final sits right beside its draft.
  - Leading with the fixed number and version means that even when clips are generated out of order or reshot later, sorting the folder by name keeps every version of the same clip together in order.

## Script

In the `Script / 脚本` folder, update each text asset in place so it always says what is current: read it with `inspect_asset` (`includeText`) and replace its whole text with `edit_asset` (`action: "update"`, `text`, `expectedRevision`), keeping every part that did not change. Where `inspect_asset` has no `includeText` or `edit_asset` no `text`, keep the script as one complete message in the conversation and send it again whole whenever it changes.

- **Single film:** one script text holding the reference list (what is in use — one line per locked reference, what it defines and where it is used — what waits for the user and what was set aside), the script and shot drafts, one line per speaking character's voice description (copied word for word into every clip where they speak), the board in use for each segment, and the generation and edit order.
- **Multi-episode series:** one shared series bible (`Series Bible / 总设定`) holding the shared reference list, character voices, episode list, and concise story canon (character relationships, established plot facts, and who knows what per episode), plus one script text per episode named to match its folder and timeline (`Episode 01` / `第01集`), listing only the shared reference names that episode uses.

```
hero        Mike: face, hair, build, pajamas (Episode 01–03)
towel_dull → towel_white   towel, switches at the cut near 4 s
```

## Rules

1. Attach only references with a locked name. The one exception is a screen test, which compares options.
2. Before each generation, read the script's reference list and find each name. If a name is missing or appears twice, or the project and the list disagree (the user may have moved or renamed something), ask the user; do not guess.
3. After a generation, check which references it actually used (`track_progress`, `params`). A clip made with other references fails.
4. In a multi-episode series, before drafting or revising a later episode's dialogue or plot, read `Series Bible / 总设定` and the previous episode's script rather than relying on chat recall, and update the series bible in place when new canon is locked.

A person or product the user will feature again: after locking, offer to save it to My Assets (`manage_character`, `manage_product`) and save only after they agree. Save the base image only; looks and states stay in this project.
