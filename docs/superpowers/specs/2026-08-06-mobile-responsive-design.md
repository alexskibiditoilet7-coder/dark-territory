# Mobile responsive design

## Goal

Make the Dark Territory landing page fit phone viewports from 320 to 430 pixels without horizontal page scrolling, clipped primary copy, or oversized typography, while preserving the existing dark editorial direction and Cormorant SC display type.

## Root cause

At 375 pixels the published page has a 361-pixel layout viewport but expands to 472 pixels. The large display headings contribute their min-content width to one-column grid tracks, and the horizontal work-card footer cannot shrink around long Cyrillic words. The ticker is intentionally wider than its viewport and remains clipped inside its own container; it is not the source of the page scroll.

## Mobile layout

- Keep the existing desktop layout and the 700-pixel breakpoint.
- Set grid and flex children that contain display text to `min-width: 0`.
- Give the main, contact, and card headings mobile-specific fluid sizes that fit the available shell width.
- Stack each work-card note and title vertically on phones so neither item forces the card wider.
- Allow safe line breaking for long display words while retaining uppercase Cormorant SC.
- Reduce only the mobile gaps and padding that contribute to overflow; keep the hero, color palette, logo, ticker, and visual hierarchy unchanged.
- Use page-level horizontal clipping only as defensive containment, not as the primary fix.

## Interaction and accessibility

The scroll-revealed header, ticker animation, telephone link, Telegram link, Instagram cards, and reduced-motion behavior remain unchanged. Tap targets must stay at least as large as the current mobile controls.

## Verification

- Add an automated browser audit that fails when the document becomes wider than its viewport or when key content blocks cross either viewport edge.
- Run it at 320, 360, 375, 390, and 430 pixels.
- Verify the normal build and existing rendered-page tests.
- Check the deployed GitHub Pages URL after publishing.
