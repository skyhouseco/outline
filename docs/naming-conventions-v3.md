# Naming conventions v3

Related: [[CREW]] [[naming-conventions-v2]] [[naming-conventions-v1]] [[2026-11-23-v2-changes]] [[2026-11-18-crosswalk]]

The full company naming standard: the five conventions Studio names (v2, kept as written) plus everything the media buyers name after ClickUp. Sources: Liya 2026-11-23/30, Matt's PDF 2026-11-25 ([[2026-11-25-matt-answers-pdf]]), Leo's decisions 2026-11-24 to 30, and the 2026-11-18 docs. Nothing tested live.

## 1. Who names what
| Studio names | Media buyers name after ClickUp |
|---|---|
| Images, HL/AT numbering, lander type, Dropbox folders, ClickUp tasks | Meta campaign, ad set, ad and ad ID; video, hook, body files; RedTrack; Frame.io; Google |

## 2. Meta campaign
`[ON] MM.DD.YY - Account Code - CS - Funnel - Angle - [Sub Angle] - Element - Type - Test/Scale - CBO/ABO`

Example (Knowledgebase page, Matt's 11-18 edit): `[ON] 11.14.26 - ProDenta1 - RC - Squeeze - Deadly Tartar - VID - NN Test - ABO`
Iteration (Matt's sample, extra `TPS` dropped): `[ON] 11.17.26 - TPS19 - HG - Top 5 - Rubber Head - VID 833 - Visual Hook Iteration - Test - ABO`.

| Slot | Rule |
|---|---|
| `[ON]` | Meta campaign names (and Google's, per Liya's original). Never in folder names. Removed when permanently off. |
| Date | Date of launch (Liya 11-23). |
| Account Code | Offer + account number as one word, `TPS14`. No separate offer slot (Leo 11-24). |
| CS | Where the campaign came from: editor initials if editors picked their own iterations, strategist initials if it came from a strategist (Liya 11-23). |
| Funnel | Lander type (`Top 5`, `Long Form`, `Squeeze`, `Quiz`). No lander: `Direct Ecom` or `Direct VSL` (Liya 11-23). |
| Angle | Free text, same on every iteration. |
| Sub Angle | Optional. Drop the slot when empty (Liya 11-30, Leo 11-30). |
| Element | New angle: bare `IMG` or `VID`. Iteration: the element iterated, e.g. `VID24` (Liya 11-23). Spacing open. |
| Type | `NN` for a new angle. Iteration: the iteration type (Matt's sample: `Visual Hook Iteration`). The type is named in the ad platform (Matt PDF). |
| Test/Scale | `Test` or `Scale`. |
| CBO/ABO | Always write one (Liya 11-23). |

- "All Winners" campaigns: same format as the others. `BC` = bid cap (Liya 11-30).

## 3. Meta ad set
No source defines a Meta ad-set name. The question to Sam (C1) was never answered.

## 4. Meta ad and ad ID
`HL#_AT#_IMG# | CS_DS | ID` or `HL#_AT#_VID#_H#_B# | CS_VE | ID`

Examples (Liya): `HL1_AT1_IMG1104 | RC_FZ | 9MPQ2`, `HL1_AT1_VID45_H2_B1 | RC_EK | A7K3Q`

- First initials: strategist who wrote the copy; reuse on iterations (Liya, Matt).
- Second initials: DS = image maker, VE = video maker. See "Not settled".
- `IMG#`/`VID#` = file number without ratio or initials. `H#`/`B#` required on videos from 10.21.26.
- No person for a slot: strategist's initials, then `SH`. Never blank.
- ID: 5 characters, letters and numbers, never 0, O, 1, I or L. Same ad = same ID. Only from the registry (sh-ad-ids.partners-ad6.workers.dev), never made up.
- Set names before publishing. Never rename a live ad or campaign.

## 5. Asset files
- Image: `IMG#_CS.ext`, e.g. `IMG1266_MT.png` (Matt PDF).
- Video: `VID#_H#_B#_<ratio>_<XX>.<ext>`, e.g. `VID981_H1_B1_9x16_HG.mp4`. Ratio: `9x16`, `4x5`, `1x1`, `16x9`.
- Hook `H#_XX` (`H1_GL.mp4`), body `B#_XX` (`B1_GL.mp4`).
- Numbers: per offer, highest + 1, no gaps. A changed file gets a new number.
- Clean folders are no longer used (Matt PDF). Whether the `_Clean` file suffix (`VID4_H2_B3_1x1_GL_Clean.mp4`) survives was not asked.
- `16x9` files are for Google (Matt).
- Ad names match the Dropbox asset names (v1).

## 6. HL and AT numbering
Per angle. A new angle starts at 1; an iteration continues from the last HL#/AT# for that angle (HL1-2 first round, HL3 next). Reused copy keeps its number; never reuse a number for new text (Matt).

## 7. Lander types
`Top 5`, `Long Form`, `Squeeze`, `Quiz`. A prelander runs before the lander and still takes a type. Top 5 and Squeeze are funnels, never angles (Liya 11-30).

## 8. RedTrack
Campaign: `CS - Channel - Vertical - Offer - Funnel - Angle - [Sub Angle] - MM.DD.YY`
Lander: `Channel - Vertical - Offer - Funnel - Angle - [Sub Angle] - CS - MM.DD.YY`
Lander example (Matt): `FB - Skin - TPS - Top 5 - Vintage Anatomy - MT - 11.18.26`. No source example fits the new campaign format.

- CS position differs on purpose; keep both (Liya 11-30).
- Offer slot = `TPS` (Leo 11-24).
- Channel codes: `FB`, `GG`, `NB`, `AL`, `OB`, `TB` (Liya).
- No PM, creative type or Test in either name.
- Traffic channels, offers, offer sources: crosswalk rows 30-32, not re-confirmed.

## 9. Frame.io project
`Offer - CS - Editor - Angle (MM.DD.YY)`, e.g. `TPS - RC - GL - Your Mom (09.02.25)` (Matt). Slot 2 = strategist, slot 4 = Angle.
Statuses: In Progress, Needs Review, Changes Requested, Approved (Liya). Files `H1`, `B1`; versions `H2_B3_v1`; the final keeps its last versioned name. On approval the editor exports with the Dropbox name and marks the project Inactive (Liya). Date meaning: see "Not settled".

## 10. Google (not re-confirmed after 2026-11-18)
Liya's original doc only; no 2026-11-23 answer covers it.
- Campaign: `[ON] MM.DD.YY - Camp Type - PM# - Funnel - Angle - Device - What's Relevant - ***`. `***` is undefined; her example `[ON] 01.24.25 - GDN - RM1 - Top 5 - Compare - MBL - NY Times - Max Conv` has no offer.
- Ad set: `[ON] What's Relevant - Placement - MM.DD.YY`. Her example uses ` | ` separators, not the format's.
- Ad: `HL#_AT#_IMG# | CW_DS` or `HL#_AT#_VID# | CW_DS`, no ID, e.g. `HL1_AT3_IMG34 | AJ_TC`.

## 11. Dropbox folders and ClickUp tasks (Studio)
Folder: `MM.DD.YY - Offer - CS - Lander Type - Angle Name - IMG or VID - Net New / Iteration`
`11.11.26 - TPS - MT - Top 5 - Vintage Anatomy - IMG - Net New`

Angle task (same as the folder, plus Sub Angle):
`MM.DD.YY - Offer - CS - Lander Type - Angle - [Sub Angle] - IMG or VID - Net New / Iteration`
`11.17.26 - TPS - HG - Top 5 - Rubber Head - VID 833 - Visual Hook Iteration`

Lander task (lander not paired with a new angle): `MM.DD.YY - Offer - CS - Lander Type - Angle - [Sub Angle] - Lander`, e.g. `11.18.26 - TPS - MT - Top 5 - Vintage Anatomy - Lander`. Matt's live heading has no format; from his earlier doc.

- No ClickUp task id in the folder name.
- Task and folder write `VID 833`, `IMG 93` with a space (Leo 11-30).
- After launch the task and the folder are renamed to the Meta campaign name; lander tasks to the lander title (Matt; Dropbox findings).
- Master folders (Matt's table, in the offer's `Ads/`): `!!Videos`/`!!Images` for TPS, SCR, SSC; `!Videos`/`!Images` for the rest, except AKKA and OLAVITA images in `!!Images`. File every image in the master and the angle folder. The video master has `Hooks/` and `Bodies/` subfolders (Matt, Liya).
- Only approved finals go in Dropbox (Matt, Liya). Final videos are also copied into the campaign folder (Liya).

## 12. Shared rules
- Separators: ` - ` between name parts; `_` inside file and creative codes; ` | ` between ad-name parts. Glued in ad names, file names and account codes (`VID981`, `TPS14`). Optional parts in `[ ]`, except literal `[ON]`.
- `SH` = nobody to credit, or people no longer at the company. PP, LZ, RP, AJ, TC are not used (Liya 11-23).
- Never FM in the CS slot (Leo 11-24).
- Offer codes: columns B and C of the sheet "SH - Domains and Scripts" (Matt, 2026-11-25). `AKKA` is the code (Leo 11-25).
- Verticals follow the active offers (Matt).

## 13. Not settled
| Item | Owner |
|---|---|
| Spacing: `VID 833` vs `VID833`, `NN Test` vs `NN - Test` (crossed out; Dropbox has both). Campaigns follow Liya's examples for now. | Matt |
| Element repeated in the type slot (O6, crossed out) | Matt |
| Second initials in the ad name when a strategist made the file (O7; Liya hedged, Matt crossed out) | Matt |
| Video file `XX`: maker (Matt) or body creator (Liya) | Matt, Liya |
| Headline iteration: `HL` or `HL3` (O3); iteration type list (O4, Matt: named in the ad platform) | Liya, Matt |
| Meta ad-set name (C1) | Sam |
| Studio access to the ad ID registry (C3, crossed out) | Matt |
| Whether the bulk uploader builds campaign and ad names (C6) | Leo, Matt |
| Frame.io date meaning (C5, crossed out) | Matt |
| 16x9 folder (O16, crossed out) | Matt |
| Ad copy doc name/folder | Matt |
| Who keeps the offer sheet current | Matt |
| Google formats: re-confirm | Liya |

Not covered: ad-account names (stale in the sources).
