# Design

A calm porcelain and petrol frame. The projects bring the colour.

## Principles
- **Show the work first.** The hero is a stage: pick a project and see its real desktop and phone captures on a colour from its own brand. This is the one bold element; everything else stays quiet.
- **Facts only.** Every project line says what was built, and nothing more.
- **The title is Full-Stack Engineer.** AI is a feature of some products here, never the job title.

## Colour (`app/globals.css`)
| Role | Light | Dark |
| --- | --- | --- |
| paper | #f4f6f6 | #0d1416 |
| surface | #ffffff | #141e21 |
| ink | #111b1f | #e9f0f0 |
| slate (secondary text) | #526067 | #9db0b4 |
| rule | #d5dcde | #28363a |
| petrol (the only accent) | #0b4f52 | #86d3cb |

The contact footer is deep petrol, #0a3638, in both themes. Project mats use `shot.tone` in `app/content/shared.ts`; white text on a tone must pass 4.5:1.

## Type
Instrument Sans for English, Alexandria for Arabic, both variable. Headings are weight 500. English headings are tracked in; Arabic tracking is always 0 and its lines are taller.

## Layout
12 columns, 1280px content width. Client cards run wide (desktop capture), narrow (phone capture), narrow, wide. Radii grow with size: screen 12, mat 20, stage 28.

## Motion
Only in answer to a person: the stage changing project, captures lifting on hover. All of it stops under reduced motion.

## Languages
English at `/`, Arabic at `/ar/`. All interface text lives in `app/content/en.ts` and `ar.ts`, with shared facts in `shared.ts`. Use logical CSS properties, and wrap Latin names and numbers in `<bdi>`.

## Images
`app/images/<id>.webp` is 1280x800; `<id>-phone.webp` is 560x1212. Share cards are `public/og/en.png` and `ar.png`, 1200x630.
