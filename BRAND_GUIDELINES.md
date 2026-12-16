# Fire Top-up — Brand Identity & UI System

**Status:** Proposed visual system approved by project owner for the isolated demo branch. Brand name **Fire Top-up** and primary color **red** were user-confirmed on 2026-12-16. Supporting choices are design recommendations, not legal trademark clearance.

## Brand idea
A clear, energetic, dependable gaming top-up experience. The identity should feel modern and focused, not noisy or overly aggressive. Use red as a recognizable signal, balanced by deep midnight surfaces, calm neutral text, and restrained amber highlights.

## Color tokens
| Token | Hex | Use |
|---|---|---|
| Fire Red | #E53935 | Primary actions, brand mark, selected states |
| Ember Red | #C62828 | Hover/deeper emphasis |
| Midnight | #101522 | Main dark background |
| Graphite | #1B2433 | Cards and raised surfaces |
| Raised Graphite | #202B3C | Inputs and secondary surfaces |
| Cloud | #F7F8FA | Future light-surface option |
| Ink | #172033 | Text on light surfaces |
| Snow | #F8FAFC | Main dark-surface text |
| Slate | #8994A6 | Muted text |
| Steel | #2B3545 | Dark borders |
| Warm Amber | #FFB020 | Rare highlight/promotional accent |
| Success | #16A36A | Positive status only |

Red is an accent, not a page-wide fill. Amber is not a second primary color. Success green remains semantic.

## Typography
- Headings: Manrope, weights 700–800.
- Body and controls: Inter, weights 400–700.
- System fallbacks remain in CSS. Google Fonts are optional enhancement; the layout remains readable if unavailable.

## Logo direction
Original geometric flame/spark mark with a subtle upward-motion cue. Wordmark uses **Fire Top-up** with a space and hyphen. The symbol is original project artwork and must not imitate Garena or Free Fire marks. Current SVG is a first-pass demo mark, not a trademark or legal clearance.

## Interface principles
- Mobile-first responsive layout.
- Red primary CTA with white text; neutral outlined secondary actions.
- Dark midnight background, graphite cards, quiet 1px borders, restrained shadows.
- Clear hierarchy, generous spacing, rounded corners (not pill-shaped controls).
- Visible keyboard focus, readable contrast, reduced-motion support, semantic landmarks.
- Avoid unsupported delivery, authorization, affiliation, or compatibility claims.

## Voice
Confident, energetic, direct, helpful, and reassuring. Prefer clear factual wording over hype. Do not say “official”, “authorized”, “instant delivery”, or “guaranteed” unless independently established.

## Safety and project boundary
This branch remains a fictional demo. No real checkout, payments, customer/game identifiers, supplier calls, or fulfillment. MEA-to-MENA compatibility and authorized supply remain unverified. Keep all demo notices visible.

## Files
- `assets/fire-topup-mark.svg` — first-pass symbol and favicon.
- `index.html`, `styles.css`, `app.js` — demo storefront implementation.
- `BRAND_GUIDELINES.md` — this reusable design reference.

## Next review
Check the visual result at narrow mobile widths and desktop; verify contrast and package selection interaction. Do not merge to main or make a commercial deployment without a separate approval and the outstanding legal/supplier/payment gates.
