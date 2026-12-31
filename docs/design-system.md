# Zoojdarman design system — audit & tokens (redesign 2026)

## Audit (before)
- A "Calm Intelligence" palette already existed in `src/index.css`, but components ignored it:
  **~2,300 hard-coded hex values** in Tailwind arbitrary classes (`text-[#344A42]`, `bg-[#FCFBF8]`…) across 54 files.
- Contrast failures (WCAG 2.2 AA):
  - muted text `#6E6E68` on warm surface `#ECE7DF` = 4.17:1 (needs 4.5)
  - terracotta `#9E563E` on warm surface = 4.43:1
  - sage `#8FAE9B` used for icons on light cards = 2.1–2.3:1 (non-text needs 3:1)
- 22 places used 10–11px text (too small for Persian glyphs).
- Article bodies (`src/data/articles/*.json`) carry an older off-brand purple/gold palette (`#3E2F5B`, `#C5A059`).
- No spacing / radius / z-index / duration scale; container padding hard-coded.

## Tokens (after)
Defined once in `src/index.css`:
- `@theme` → Tailwind utilities: `canvas, surface, surface-warm, surface-sage, surface-rose, forest, forest-hover, forest-deep, sage, sage-ink, sand, terracotta, terracotta-ink, ink, ink-soft, muted, on-dark, on-dark-muted, line, line-strong, line-sage, line-rose`, semantic `success / warning / danger / info / disabled` (+ `-bg`), fonts, breakpoints, easing.
- `:root` → fluid type scale `--fs-*`, weights `--fw-*`, line heights `--lh-*`, 8-pt spacing `--space-*`, containers, radius, borders, shadows, opacity, z-index, durations, icon sizes, tap target / control heights.
- Legacy variable names (`--brand-forest`, `--text-muted`…) are aliases, so nothing breaks.

## Rules
- Use semantic utilities (`text-ink`, `bg-surface`, `border-line`); never raw hex in components.
- `sage` is decorative / on-dark only; on light surfaces use `sage-ink`.
- Minimum UI text 12px (`text-xs`).
- Fonts unchanged: Estedad (display) + Vazirmatn (body), both OFL.

## Bold home 2027 (branch design/bold-home-2027)
- New tokens: `clay` `#DF9270` (the logo's warm heart) + `clay-hover` + `clay-soft`; `--fs-display` for the home hero; `--fs-2xl/3xl` enlarged.
- `clay` is the CTA colour **on dark only** (forest-deep text on clay = 5.95:1). On light surfaces the primary CTA is `terracotta` with on-dark text (6.27:1). Never put clay text on light surfaces (2.9:1).
- Header / inner top bar / footer are `forest-deep`; one clay pill "رزرو نوبت" per view.
- `.eyebrow` is terracotta with a leading rule; use `.eyebrow-on-dark` (clay) on forest-deep / forest-hover only (not on `forest`, 3.84:1).
- `.section-title`, `.btn-cta` primitives added.
- Home order (money path first): Hero → Services → Bio (why) → Process (approach) → Booking band → explore (recognition, tools, galaxy, articles, videos, regions) → trust → FAQ → contact form.
