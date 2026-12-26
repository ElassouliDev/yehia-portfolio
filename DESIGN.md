# Design system: Yehia Al-Asouli portfolio

## Idea
One line, every layer. The stack line from the old site becomes the site's one bold,
interactive element: five stations from interface to infrastructure. Picking a station
filters the work to the projects built at that layer. Everything around it stays quiet.

Audience: clients hiring a full-stack developer (US, Saudi Arabia, Palestine).
Primary job: show end-to-end capability, then get a message on WhatsApp or email.

## Colour (roles, light / dark)
| Role       | Light     | Dark      | Use                                   |
|------------|-----------|-----------|---------------------------------------|
| paper      | #FFFFFF   | #0A1224   | page ground                           |
| surface    | #F1F4F8   | #101B33   | line panel, quiet cards               |
| ink        | #0F1B33   | #EAF0F8   | text, rules that carry structure      |
| slate      | #52607A   | #9DAAC2   | secondary text (≥ 4.5:1 on paper)     |
| rule       | #DCE2EA   | #22314D   | hairlines                             |
| signal     | #E4002B   | #E4002B   | the line, primary action fill         |
| signal-ink | #C40025   | #FF6B80   | red used as text                      |
Night blue ink instead of neutral black ties the palette to transit-map ink.
Red appears only on the line, the active station and the primary action.

## Type
Archivo, one family. Display at width 115%, weight 800, tight tracking.
Text at width 100%, weight 400/600. IBM Plex Sans Arabic for Arabic text.
Scale (1.25): 13 · 16 · 20 · 25 · 31 · 39 · 49 · 61 · 76 · 95 px, fluid with clamp().
Sentence case everywhere. No all-caps labels, no accent-coloured words in headings.

## Space and shape
Spacing: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128.
Radius by hierarchy: chips 999px, buttons 10px, cards 16px, featured panel 24px.
Measure: body copy ≤ 68ch.

## Layout
Hero: statement + CTAs left, the line (detailed stations) right. Phone: stacked.
Work: the line laid flat as a sticky filter above full-width projects. Order: featured panel, lead client,
two-column clients, InboxHub. Phone: one column, filter scrolls horizontally.
Screenshots: 1280x800 WebP captures of the live sites in `app/images`.
How I work: three plain statements + toolbox. Worked with: company list. Contact: dark panel.

## Motion
One load moment: the line draws down once. Station selection animates the filter
(user-triggered). Everything is static under prefers-reduced-motion.

## Components (composition, no boolean modes)
- `LineProvider` holds the selected layer; `useLine()` reads it.
- `LineMap` (hero, detailed) and `LineFilter` (work, compact) are explicit variants over the same context.
- `FeaturedProject`, `LeadClientProject`, `ClientProjectCard`, `LatestProject` are explicit variants; `WorkItem` applies the filter.

## Languages
English at `/`, Arabic at `/ar/`, each with its own root layout (`lang`, `dir`, metadata).
Words live in `app/content/en.ts` and `ar.ts`, typed by `Copy`, so a missing translation fails the build.
Links, stacks and screenshots live once in `app/content/shared.ts`.
CSS uses logical properties (`inline-start`, not `left`). Arabic has no letter-spacing and taller lines.
