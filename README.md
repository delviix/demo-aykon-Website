# Aykon Biosciences Pvt. Ltd. — Website Content & Assets Archive

Complete snapshot of **https://aykon.in/** collected and structured for website redesign and development in **Antigravity IDE**.

## Folder Structure

```text
Aykon/
├── README.md                          # This guide
├── AYKON_REDESIGN_BRIEF.md            # Complete redesign brief, design tokens, IA & QA notes for Antigravity IDE
├── site-data/
│   ├── company-profile.json           # Company overview, addresses, GPS, contacts, directors, exports, accreditations
│   ├── products.json                  # Full structured Ampoule (118 + 4 dev) & PFS (25 + 15 dev) catalogs + image paths
│   ├── navigation-and-footer.md       # Global header, utility bar, primary nav, and footer links/info
│   ├── seo-metadata.json              # Yoast SEO titles, meta descriptions, canonical URLs, OG images
│   ├── pages/                         # Clean Markdown extraction of all 13 pages (01-home.md .. 13-contact.md)
│   ├── blogs/                         # Clean Markdown extraction of all 5 blog posts (01 .. 05)
│   └── raw/                           # Lossless WordPress REST API JSONs, media manifest, design tokens & embeds
└── assets/
    ├── brand/                         # Logos (aykon-logo.webp, aykon-logo-1.webp), favicon, map graphics
    ├── certifications/                # GMP, WHO-GMP, GLP, FDA/Form-28 badges & full certificates
    ├── management/                    # Director & founder photos (5 directors + group photo)
    ├── products/
    │   ├── ampoule/                   # 32 Ampoule packshot & hero images
    │   ├── pfs/                       # 6 PFS packshot & hero images
    │   └── other/                     # 1 additional product image
    ├── facility-and-events/           # Plant, QC/QA labs, infrastructure gallery & CPHI 2025 event photos
    ├── blogs/                         # Blog featured images (WebP + JPG)
    ├── pages-media/                   # About, Career, Contact & UI section imagery
    ├── icons-and-ui/                  # Core value icons, contact icons, badges
    ├── pdfs/                          # Company Brochure (13 MB), Export Ampoule List PDF, Export PFS List PDF
    └── videos/                        # Hero YouTube background video reference (VIDEO_LINKS.md) & thumbnail
```

## Quick Inventory

- **Pages Extracted:** 13 (`Home`, `About`, `Management`, `Infrastructure`, `Products`, `Products/PFS`, `Products/Ampoule`, `Events`, `FAQs`, `Blogs`, `Career`, `Inquiry`, `Contact`)
- **Blog Posts Extracted:** 5
- **PDFs Downloaded:** 3 (`Aykon-Brochure.pdf`, `Aykon-Biosciences-Pvt-Ltd-Product-List-Export-ampoule.pdf`, `Aykon-Biosciences-Pvt-Ltd-Product-List-Export-PFS.pdf`)
- **Video Assets:** 1 embedded YouTube hero background video (`0gs6PDKHsI4` on `@AykonBiosciences`) — documented in `assets/videos/VIDEO_LINKS.md` + local thumbnail
- **Downloaded Media & Assets:** 156 downloaded files (images + PDFs + video thumbnail) across categorized `assets/` folders

## Recommended Prompt for Antigravity IDE

When starting the redesign in Antigravity IDE inside this workspace, point it to:
1. `AYKON_REDESIGN_BRIEF.md` (overall architecture, brand tokens, and UX improvements)
2. `site-data/company-profile.json` and `site-data/products.json` (structured data for components/tables)
3. `site-data/pages/` and `assets/` (verbatim copy, photography, PDFs, and certificates)
