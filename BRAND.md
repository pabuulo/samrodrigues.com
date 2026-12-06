# Samuel Rodrigues — brand guide

This is the visual identity for Samuel Rodrigues (Filipe Samuel Gracioso Rodrigues), coach, consultant and strategic partner, Lisbon. The system is taken from the company logo: an SR monogram, a thin rule, a high-contrast serif wordmark, and a widely spaced sans-serif tagline on white.

Public career totals, when the site states them, are the rounded figures only: **80+ companies**, **200+ courses**, **3,500+ training hours**, **2,000+ professionals**.

## Palette

Colours were sampled from the supplied logo. Burgundy is the mean of the solid wine pixels in the monogram and circle. Near-black is the most common ink pixel in the wordmark.

| Role | Hex | Use |
| --- | --- | --- |
| Burgundy | `#69011B` | Accent only: links, the plus on figures, thin rules, the monogram R and circle |
| Burgundy hover | `#7E1428` | Link and button hover. Still dark enough for white text |
| Burgundy deep | `#4C0013` | Pressed or small solid marks |
| Burgundy tint | `#F8EEF1` | Hover wash behind a card. Never a page background |
| Ink | `#141414` | Headings, body emphasis, footer and quote bands |
| White | `#FFFFFF` | Cards, navigation, primary surfaces |
| Ivory | `#F7F4F0` | Page ground and alternate sections |
| Grey 100 | `#EBE7E2` | Hairline fills, image placeholders |
| Grey 300 | `#D2CDC6` | Dividers when a solid grey is clearer than a transparent line |
| Muted | `#5C5854` | Secondary text. Passes WCAG AA on white and ivory |
| Rose | `#E4B7C0` | Accent text and marks on ink backgrounds, where `#69011B` would fail contrast |

Do not use burgundy as a large background. The stats band, hero and page ground stay white or ivory. Ink (`#141414`) may fill a full band (the quote, the closing argument, the footer).

Transparent line colours used in CSS: `rgba(20, 20, 20, 0.12)` and `rgba(20, 20, 20, 0.20)`.

## Type

Loaded locally as Latin and Latin-extended woff2 subsets (`assets/fonts/`), `font-display: swap`. Both families are open-source and used under the SIL Open Font License. The license texts are `assets/fonts/BodoniModa-OFL.txt` and `assets/fonts/Montserrat-OFL.txt`.

| Family | Use |
| --- | --- |
| **Bodoni Moda** | Headings, the hero name, large figures, italic quotations. Weights 400–700, italic 500. This is the high-contrast serif closest to the Didone “RODRIGUES” wordmark. |
| **Montserrat** | Body text, navigation, and the small widely spaced uppercase labels that echo “COACH \| CONSULTANT \| STRATEGIC PARTNER”. Weights 400 (body), 500 (labels), 600 (emphasis). |

Body size is 16px. Uppercase labels are at least 0.62rem, letter-spaced, in ink or muted — not in a light grey that fails contrast.

Fallbacks: Didot / Times New Roman for headings, Helvetica Neue / Arial for text.

## Logo

The master artwork is a cleaned raster taken from the supplied logo, with the white ground removed. The intertwined serif monogram is not redrawn.

| File | Use |
| --- | --- |
| `assets/brand/logo-horizontal.png` | Header and any light surface. Monogram, rule, wordmark and tagline |
| `assets/brand/logo-horizontal-dark.png` | Footer and other ink backgrounds. Black and grey ink become ivory. Burgundy stays burgundy |
| `assets/brand/monogram.png` | Compact mark: mobile header, favicon source, apple touch icon |
| `assets/brand/monogram-dark.png` | Compact mark on ink |
| `assets/brand/apple-touch-icon.png` | 180×180 ivory tile |
| `assets/brand/og.png` | Social share image, 1200×630, ivory field, hairline frame |
| `favicon.svg` | Browser icon. Ivory tile in a light UI, ink tile in a dark UI, so the S remains visible |

The outer circle has a deliberate gap at the lower right. Keep it. Do not close the circle, recolour the S burgundy, or recolour the R black.

### Clear space

Keep clear space on every side at least one quarter of the monogram’s width (the circle). Do not let type, a rule, or a photograph edge enter that margin.

### Minimum size

- Horizontal logo: 160px wide
- Monogram: 24px
- Below that, use the monogram only, not the wordmark

### On photographs

Place the logo on a solid white, ivory, or ink field. Do not set it directly on a busy photograph.

## Name and credentials

Use these wordings when the site states who he is. The pages themselves are English. The Portuguese title is the form to use if a Portuguese line is added later.

- Member Leader, Forbes Coaches Council
- Portuguese: Membro Líder do Forbes Coaches Council
- Connections Lead on the Forbes platform
- Forbes profile: https://www.forbes.com/councils/forbescoachescouncil/people/samuelrodrigues/
- X: https://x.com/SamRodriguesHD
- Holds PMP, CCP, CSM, and a PMI Train-the-Trainer course
- PMI-CPMAI is in progress. Write **PMI-CPMAI (in progress)**. Never present it as obtained
- Invited lecturer at Universidade Europeia
- He has not worked in a PMO. Do not mention a PMO
- He does not currently teach as a PMI ATP or authorized PMI instructor. Do not claim that he does

The existing LinkedIn URL stays as published on the site.

## Do

- Leave generous whitespace. Let the serif and the thin circle do the work.
- Use burgundy for a rule, a link, a plus-sign, or the monogram — a small amount of it.
- Use the horizontal logo in the header and the monogram alone when the header is narrow.
- Use the dark logo files on ink backgrounds.
- Keep uppercase labels widely tracked, in Montserrat, at a size and colour that meet WCAG AA.

## Don't

- Do not fill a section, button bar, or hero with burgundy.
- Do not set burgundy text on the ink background.
- Do not add a script or handwritten wordmark. The old signature treatment is retired.
- Do not redraw, outline, rotate, or add a shadow, glow, or container behind the logo.
- Do not stretch the logo or rearrange the monogram and the wordmark.
- Do not publish a career total other than 80+ companies, 200+ courses, 3,500+ training hours, and 2,000+ professionals.
- Do not describe PMI-CPMAI as a credential already held.
