# October Pharma — Bilingual Static Site

A pixel-faithful build of the October Pharma site (per `October_pharma_web_site_Function_PDF.pdf` + the XD asset export), in English + Arabic, with an added **Investor Relations** page in the header nav. Fully static — no backend.

## Assets — secured

The XD asset export (`Assets_Exported/`, ~165 files) is fetched and ready: logo (`october Header_Icon.png`), footer logo, 5 hero banners (1440×759), 11 leadership photos, product shots, all icons (About, History, Innovation, Quality, Affordability, Community Care, certificates, social, contact), news event images, banner texts per page, and the map image. Plus the 6 uploaded fonts (Helvetica Neue LT Std 97 Black Condensed + Roboto family).

All images and fonts will be uploaded via `lovable-assets create` so the repo stays light; pointer JSONs go under `src/assets/`.

## Pages & routes

TanStack Start file-based routing under `src/routes/`:

```text
/                       Home (hero slider, Who-we-are 3 cards, Products teaser,
                        Chairman's message, Leadership teaser, Quality strip,
                        News, Contact section)
/who-we-are             About + History + Vision/Mission (full)
/products               Product portfolio landing (4 categories)
/products/$category     pharma | veterinary | food-supplements | cosmeceuticals
/leadership             Leadership intro + Board + Executive Committee
/investor-relations     NEW — intro + financial highlights
/contact                Contact form + head office info + map
```

Header nav (EN + AR): Home · Who we are · Products · Leadership · **Investor Relations** · Contact. Logo on the left, language toggle (EN ⇄ ع) on the right.

## Hero slider (home)

5 auto-rotating full-bleed slides using `Banner - photo 01..05-1440X759.png`, with the slide copy from PDF pages 1–5:
1. "QUALITY YOU TRUST, CARE PATIENT DESERVES."
2. "COMMITTED TO BETTER HEALTH FOR EVERY FAMILY"
3. "HEALING TODAY, INNOVATING TOMORROW."
4. "QUALITY MEDICINES, TRUSTED WORLDWIDE." (35+ countries blurb)
5. "PHARMA EXPERTISE, GLOBAL STANDARDS."

Auto-advance ~6s, pause on hover, prev/next arrows (`Prev_BTN.png` / `next_BTN.png`), dot indicators, keyboard accessible, arrows mirrored under RTL.

## Investor Relations page

Per your choice — **intro + financial highlights**:
- Page hero band reusing `Investor Relations - Banner_Image.png` + `Investor Relations - Banner text.png`.
- Intro section using `Investor Relations_Image.png` and the IR statement from PDF p.12.
- Financial highlights: 4 stat cards (Revenue / Markets served / Employees / Years in operation) with editable placeholder values.
- "Contact Investor Relations" CTA → `/contact`.

(Annual reports list, IR contact form, governance — explicitly out of scope per your selection.)

## Bilingual (EN / AR) with RTL

- `react-i18next` with `src/locales/en.json` and `src/locales/ar.json`.
- I'll write the Arabic copy myself (translating the PDF text); you edit afterwards.
- Header language toggle, persisted in `localStorage`.
- When AR is active: `<html lang="ar" dir="rtl">`; layouts mirror via Tailwind logical properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `text-start`, `text-end`); slider arrows + nav order flip automatically.

## Design system

In `src/styles.css` under Tailwind v4 `@theme`:
- Brand palette extracted from the XD banners (deep navy, brand teal/green accent, warm off-white, neutral grays). Semantic tokens only — no hardcoded color classes anywhere.
- Font tokens: `--font-display: "Helvetica Neue LT Std"` (headlines), `--font-sans: "Roboto"` (body), with `@font-face` rules pointing at the asset URLs and `font-display: swap`.
- shadcn primitives: Button, Card, Input, Textarea, Sheet (mobile nav), Sonner (toasts), Carousel (Embla — hero + news).

## Contact form

Per PDF p.1 + p.13:
- Fields: Full Name, Email, Message (required, validated with `zod` + `react-hook-form`).
- Submit → success toast via `sonner`, form resets. No network call.
- Business hours (Sun–Thu 8–4, closed Fri/Sat) + head office details + phone/fax/email beside the form. Map block uses `Map_Image.png`.

## Footer

Two-column layout per PDF: Categories (nav links) + Contact Us (address, email, website, phone, fax). Social icons (`Facebook ICON.png`, `Instagram ICON.png`). Footer logo `october pharma_footer icon.png`. Copyright line.

## SEO & metadata

Each route sets its own `head()` with unique EN/AR title, meta description, og:title, og:description. `og:image` only at leaf routes (uses the page's banner image); never on `__root.tsx`. Single H1 per page, semantic HTML, alt text on every image, responsive viewport, lazy loading on below-the-fold images, canonical tags.

## File layout (key additions)

```text
src/
  assets/                       .asset.json pointers for fonts + images
  components/
    layout/Header.tsx           nav + language toggle + mobile sheet
    layout/Footer.tsx
    home/HeroSlider.tsx
    home/WhoWeAreCards.tsx
    home/ProductsTeaser.tsx
    home/ChairmanMessage.tsx
    home/LeadershipTeaser.tsx
    home/QualityStrip.tsx
    home/NewsGrid.tsx
    home/ContactSection.tsx
    ir/FinancialHighlights.tsx
    common/PageBanner.tsx
    common/LanguageToggle.tsx
  hooks/useDirection.ts         returns 'rtl' | 'ltr' from i18n
  i18n/index.ts
  locales/{en,ar}.json
  routes/
    __root.tsx                  head defaults, i18n + dir attribute sync
    index.tsx
    who-we-are.tsx
    products.tsx
    products.$category.tsx
    leadership.tsx
    investor-relations.tsx
    contact.tsx
  styles.css                    @theme tokens + @font-face
```

## Technical details

- Stack stays as configured: TanStack Start v1 + React 19 + Tailwind v4 + shadcn.
- New deps: `i18next`, `react-i18next`, `i18next-browser-languagedetector`, `react-hook-form`, `zod`, `@hookform/resolvers`, `embla-carousel-react`.
- Every route gets `errorComponent` + `notFoundComponent`; root sets `notFoundComponent`; router sets `defaultErrorComponent`.
- Replaces the placeholder home in `src/routes/index.tsx`.

## Out of scope (call out if you want them later)

- Real email sending on contact form (would require Lovable Cloud).
- Annual reports downloads / IR contact form / governance section.
- CMS-driven news (3 cards are hardcoded from the PDF).
- Individual SKU detail pages (category landings only).
