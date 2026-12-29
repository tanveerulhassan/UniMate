# UniMate — Design System (Figma-inspired)

Built with a Figma-style design workflow in code (no separate Figma file is claimed):
design tokens as CSS variables, reusable components, variants, auto-layout-like
flex/grid, and prototyping interactions (hover lift, press scale, view transitions).

## Tokens
| Token | Value | Use |
|---|---|---|
| `--color-primary` | #F7931E (University Orange) | Primary buttons, active nav, user bubbles |
| `--color-success` | #079B55 (University Green) | Online status, success, done tickets |
| `--color-ink` | #242424 (Charcoal) | Text, dark nodes |
| `--color-bg` / `--color-surface` | #FFF8F1 / #FFFFFF | Page / cards |
| `--radius-sm/md/lg` | 10 / 16 / 22px | Chips, cards, panels |
| `--space-1..4` | 6 / 10 / 16 / 24px | Auto-layout spacing scale |
| `--shadow` | soft 8/28 | Card elevation |

## Components & variants
- **Button**: primary (orange), green, ghost, small — hover lift, active press.
- **Chip**: quick-reply (orange soft) and topic (green soft) variants.
- **Message bubble**: bot (grey, left) / user (orange, right) variants + meta line
  showing which DSA structure produced the answer.
- **Card / Stat / Node / Tag**: dashboard stats, DSA nodes (ink/orange/green/light),
  ticket tags (urgent/normal/done).
- **Sidebar**: expanded / collapsed variants; mobile off-canvas variant.

## Layout (auto-layout equivalent)
Flex column sidebar + fluid main; chat uses a 2-column grid (chat + live DSA
panel) collapsing to 1 column under 980px; cards use auto-fit minmax grids.

## Branding
Exact University of Layyah logo (`assets/logo.jpg`, `object-fit: contain`,
never stretched/cropped/recolored) in sidebar, chat header and About.
