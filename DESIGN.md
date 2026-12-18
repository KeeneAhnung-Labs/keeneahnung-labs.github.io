# KeeneAhnung Labs site direction

Reading this as: an organization portfolio for open-source engineers and potential adopters, in the language of a Berlin street poster and a die-cut sticker, dial ENERGY 3 / RHYTHM 3 / MOTION 2.

## Character

- **Type:** one grotesk family in two extreme weights, plus a monospace for the label layer. Display is Arial Black (system, no font download, no Google Fonts request from a privacy-minded lab), uppercase, tracking -0.03em, leading 0.84, so a headline reads like a flyer pasted on a lamppost. The second line of every headline is hollow (ink stroke, transparent fill): that is the house device. Body is Helvetica/Arial regular at 17px. Meta, tags, buttons, nav, captions and the two-language asides are monospace uppercase at 0.72rem with 0.08em tracking, like the fine print on a sticker sheet. Georgia is gone; italic serif was the undecided editorial default.
- **Color:** three flat inks sampled from the bear mark itself: ink `#06111a`, orange `#f85800`, white `#f8f8f8`. Orange is the signature and it is used as a plane, not a tint: the hero sheet, the foundation row in the project register (the one row a visitor must find; the sheet moves to whichever row is hovered and returns there), the proof stamps, the hazard rule, and link underlines on white and ink. Orange text never appears small on white (3.1:1 fails); the only orange text is "Labs" in the black header bar, where it clears 5.8:1 and echoes the beanie. Ink on orange also clears 5.8:1. Focus rings follow the plane: orange on white, white on ink, ink on orange. The GitHub nav link carries an orange underline instead of orange text. Secondary text on white is `#4a5560`. No cream, no muted brick, no gray ramp.
- **Space:** poster rhythm. Inside a group everything is slammed together (tag sits 0.6rem above its heading, headline leading 0.84, caption rules touch their text). Between groups the break is a change of plane (black bar, orange sheet, white sheet, black panel) with 5 to 8rem of padding, not an increase in margin. The page reads as four pasted sheets, not one scrolling column.
- **Finish:** flat color planes with hard 3px ink rules. Radius 0 everywhere. No shadows, no gradients, no transparency, no rotation except the two stamps. Stamps carry a 3px white border, the die-cut outline the bear mark already has, so they read as stickers on the sheet. The single decorative rule under the manifesto is an orange/ink hazard stripe: the city is always under construction, and the lab says in writing which parts of its work are too.

## Identity

- **Personality:** technically exact, candid about unfinished work, dry confidence, Berlin-born without turning local identity into costume. The pun in the name (keine Ahnung) is the tone: loud about standards, modest about itself.
- **Brand mark:** the supplied 1024px transparent bear PNG sits unframed and large on the orange sheet, in the black header bar, in the footer, and as favicon (the small uses load a 128px copy). Its white die-cut outline is the reason stamps get a white border too.
- **Composition:** black header bar, orange hero sheet with the bear and the motto, white manifesto with the hazard rule, white project register with the foundation row printed in orange, black agent panel with an orange stamp, white footer.
- **Work index:** number, project name, scope and one-line description stay aligned in one register with 2px rules so visitors can compare projects at a glance. The register carries no source links, repository notes or source status.
- **Motion:** four gestures, each literal to the poster motif and each once. The hero three are CSS keyframes, so they start with the first paint; the rest is GSAP (jsdelivr, 3.15.1, deferred): type pastes onto the hero sheet (staggered fade-up on first paint), the bear sticker gets slapped on (scale-down with a small overshoot), stamps land (scale 1.8 to 1 with the rotation settling), the hazard tape unrolls (scaleX from the left). Sections below the fold reveal once on entering the viewport. Lenis (unpkg, 1.3.27) smooths wheel scrolling so the sheets pass like a poster wall. Nothing loops or auto-plays. Both libraries are third-party requests, accepted by the owner. All motion is off under prefers-reduced-motion. Without JavaScript the hero still animates and nothing below it starts hidden. Hover and focus feedback stay orange underline and orange outline. The one hover gesture: in the project register the orange sheet pastes onto the row under the cursor (scaleX from the left) and returns to the foundation row when the cursor leaves; without JavaScript or under reduced motion it switches instantly. The agent stamp answers hover too: its words drop off, the bot is slapped on full size and the stamp straightens; it plays back on leave and has no fallback, because the stamp is decorative. The hero bear gives one slow "sup" nod on hover while its GUTER CODE sticker spins once; it plays to the end and never repeats until the cursor comes back.
- **Theme:** white is the deliberate default; the planes carry the contrast. No toggle.
- **Links:** the only outbound links go to the GitHub organization (header, hero, footer). The footer link carries the one arrow on the page; in-page navigation never does.

## Content rules

- Keep claims anchored to the project READMEs and current repository state.
- Do not present security approvals, certifications, customers, or usage figures as existing facts.
- Projects are described from their READMEs and local source. The page does not link to individual repositories or say which ones are public.

## Dials

ENERGY 3 / RHYTHM 3 / MOTION 2.
