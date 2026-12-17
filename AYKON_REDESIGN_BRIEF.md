# Aykon Biosciences Pvt. Ltd. — Website Redesign Brief (For Antigravity IDE)

> **Source Website:** https://aykon.in/ (currently built on WordPress + Avada / Fusion Builder + Quform + Yoast SEO)  
> **Purpose:** Complete content, asset, and architectural handoff for redesigning and building the new modern website.

---

## 1. Brand Identity & Company Overview

- **Legal Name:** Aykon Biosciences Pvt. Ltd.
- **Tagline:** *"Always There to Care..."*
- **Hero Taglines (Current Site):**
  - *"Sterile Solutions, Seamless Delivery"*
  - *"Your Trusted Partner in Ampoule and PFS Production"*
- **Founded:** 2021 (Manufacturing premises commissioned at the start of 2023)
- **Core Specialization:** General Liquid Injectable — Small Volume Parenterals (**SVP**) drug products in **Ampoules** (0.5 ml to 10 ml) and **Pre-Filled Syringes (PFS)** (including Suspension Ampoules & Suspension PFS, aseptic and terminal sterilized products).
- **Production Capacity (from Brochure PDF):** **5 million dosages per month**, high-speed filling line, online particle counters, zero liquid discharge (ZLD) eco-friendly unit, two-level power backup (UPS + DG set).
- **Accreditations & Compliance:**
  - **GMP** (`assets/certifications/gmp-logo.webp`, `gmp-certificate.webp`)
  - **WHO-GMP** (`assets/certifications/who-gmp-logo.webp`, `who-gmp-certificate-new.webp`)
  - **GLP** (`assets/certifications/glp-logo.webp`, `GLP-certificate.webp`)
  - **FDA / Form-28** (`assets/certifications/fda-logo.webp`, `form-28-certificate.webp`)

---

## 2. Current Brand Visual Tokens (Extracted from CSS & Logo)

Use or modernize these core brand tokens so the redesign stays unmistakably **Aykon**:

| Token | Current Hex | Usage on Current Site |
|---|---|---|
| Primary Brand Teal / Green | `#16806c` (`--light_green`, `--awb-color-4`) | Primary headings, badges, regulatory/medical trust accent |
| Primary Brand Amber / Gold | `#f09f36` (`--dark_blue`, `--awb-color-custom-1`) | Logo triangle accent, table headers, highlight cards, CTAs |
| Light Surface | `#f6f5f5` (`--light_color`) / `#f9f9fb` / `#f2f3f5` | Section backgrounds, testimonial/card surfaces |
| Dark Ink / Neutrals | `#141617`, `#212326`, `#434549`, `#ffffff` | Body text, dark overlays, headers |
| Typography | `Lato`, `PT Sans`, `sans-serif` | Headings & body copy (`Lato` 400/500/700, `PT Sans`) |

**Logos & Favicon:**
- Primary Logo: `assets/brand/aykon-logo.webp`
- Footer / Alt Logo: `assets/brand/aykon-logo-1.webp`
- Favicon: `assets/brand/Fevicon.webp`

---

## 3. Site Map & Information Architecture

### Primary Navigation (Header)
1. **Home** (`/`) — `site-data/pages/01-home.md`
2. **About** (`/about/`) — `site-data/pages/02-about.md`
3. **Products** (`/products/`) — `site-data/pages/05-products.md`
   - **Ampoule** (`/products/ampoule/`) — `site-data/pages/07-products-ampoule.md`
   - **PFS** (`/products/pfs/`) — `site-data/pages/06-products-pfs.md`
4. **Infrastructure** (`/infrastructure/`) — `site-data/pages/04-infrastructure.md`
5. **Management** (`/management/`) — `site-data/pages/03-management.md`
6. **Inquiry** (`/inquiry/`) — `site-data/pages/12-inquiry.md`
7. **Contact** (`/contact/`) — `site-data/pages/13-contact.md`

### Secondary / Footer Pages
8. **Events** (`/events/`) — `site-data/pages/08-events.md` (CPHI 2025 gallery)
9. **FAQs** (`/faqs/`) — `site-data/pages/09-faqs.md` (5 categories, 11 Q&As)
10. **Blogs** (`/blogs/`) — `site-data/pages/10-blogs.md` + 5 articles in `site-data/blogs/`
11. **Career** (`/career/`) — `site-data/pages/11-career.md` (4 open roles: QC, QA, Production, Regulatory Affairs + Resume upload)

---

## 4. Key Content & Data Modules Available

### A. Manufacturing Infrastructure (`site-data/pages/04-infrastructure.md`)
- **Total Plot:** 5,362 sq. m | **Built-Up Area:** 1,787.5 sq. m | **Adjacent Expansion Land:** 5,500 sq. m
- **8 Facility Zones:** Administration Office, Production (Ampoule + PFS), QA, QC (Chemical & Microbiological), Warehouse (RM/PM/FG), Engineering, F&D (Formulation & Development), Canteen & Utility.
- **Cleanroom Specs:** Brick + RCC structure, modular PPGI cleanroom panels with PUF insulation, PU flooring, double-layered toughened glass viewing panels, PPGI cleanroom doors, zero drains in Grade B areas (cGMP traps elsewhere), SS utility piping, LED classified lighting.
- **Logistics & Connectivity (`02-about.md`):** ~1.0 km from National Highway; near Ahmedabad Intl Airport & Ahmedabad Junction; sea cargo via Kandla Port (~352 km), Mundra Port (~410 km), ICD Khodiyar (~60 km).

### B. Product Catalog (`site-data/products.json` + `assets/pdfs/`)
- **Ampoules:**
  - **118 commercial formulations** on the live website (116 in Export Ampoule PDF with Dosage, Export, Pharmacopoeia BP/USP/IH, and Container Type `1 ml`–`10 ml` columns)
  - **4 under-development formulations** (`Ulinastatin 100000 IU`, `Carbetocin`, `Tetracosactide`, `Aprotinin`)
  - **30+ branded product packshot images** in `assets/products/ampoule/`
- **Pre-Filled Syringes (PFS):**
  - **25 commercial formulations** (including BP/USP/IH specs & `0.2 ml`–`10 ml` container sizes)
  - **15 under-development formulations** (e.g., `Adalimumab 40mg`, `Bemiparin Sodium`, `Fondaparinux`, `Ferric Carboxymaltose`, `Darbepoetin alfa`)
  - **6 product images** in `assets/products/pfs/`
- **21 Therapeutic Categories** (from Brochure PDF): Beta-Blockers, Cardiac Drugs, Cosmetics, Electrolytes, Haemostatics, Muscle Relaxants, Vitamins, Anaesthetic, Analgesics, Analgesics (Opioid), Antiasthmatic, Anti-Anginal Drugs, Antibiotics, Anticonvulsants, Antifungals, Antihypertensives, Antipsychotics, Antispasmodic, Antivirals, Sedatives, Ophthalmics.

### C. Global Footprint
- **Countries Served (11):** Macedonia, Iraq, UAE, Turkey, Jamaica, Guyana, Kyrgyzstan, Mongolia, Turkmenistan, Ecuador, IVC.
- **Countries Under Registration (8 regions/countries):** Macedonia, Peru, Thailand, Dominican Republic, Turkmenistan, Yemen, Asia Pacific, Middle East.

### D. Leadership Team (`site-data/pages/03-management.md`)
1. **Mr. Rajendra Panchal** — Director (Diploma Civil Engineering)
2. **Mr. Nisarg Panchal** — Director & Founder (M. Pharm, 15+ Years) — `+91 99786 42229`
3. **Mr. Hitesh Patel** — Director (B. Pharm, MBA, 20+ Years) — `+91 99090 86831`
4. **Mr. Urvish Patel** — Director (M. Pharm, 15+ Years, Export Regulatory) — `+91 98986 39304`
5. **Mrs. Komal Nisarg Panchal** — Director (MBA Finance)

### E. Offices, Contacts & Embeds (`site-data/company-profile.json`)
- **Registered Office:** 309, Arth Business Centre (ABC), Opp. Torrent Power, S.P. Ring Road, Nikol, Ahmedabad, Gujarat – 382350, India
- **Manufacturing Facility:** Survey No. 86/1/2/3, Village Sarali, Ahmedabad–Indore Highway, Tal. Kathlal, Dist. Kheda, Gujarat – 387630, India
- **Emails:** `info@aykon.in`, `exports@aykon.in`, `ra@aykon.in`, `purchase@aykon.in`, `account@aykon.in`
- **Social:** LinkedIn (`company/102037933`), YouTube (`@AykonBiosciences`), WhatsApp (`+91 99786 42229`)
- **Video:** Hero YouTube background video `0gs6PDKHsI4` (`assets/videos/VIDEO_LINKS.md`)
- **Google Maps:** Embed URL & coordinates (`22.939543, 72.946523`) saved in `site-data/raw/video-and-embeds.json`

### F. Forms & Lead Capture
1. **Contact Form** (`/contact/`): First Name, Last Name, Phone No., Email, Message
2. **B2B / Export Inquiry Form** (`/inquiry/`): First Name, Last Name, Designation, Company Name, Mobile No., Email, City, State, Country, Message
3. **Gated Product List Download Modal** (`/products/ampoule/`, `/products/pfs/`): First Name, Last Name, Phone No., Email, Website/Note -> unlocks product PDF download
4. **Career Application Modal** (`/career/`): First Name, Last Name, Phone No., Email, Resume upload (`file`), Requirement

---

## 5. Issues & Improvements Identified for the Redesign

When building the new website in Antigravity IDE, address these gaps from the current WordPress site:

1. **Product Table Search, Filtering & Data Correction:**
   - Currently, the 118 Ampoule and 25 PFS products are static HTML tables. Redesign with **instant search, therapeutic category filter, pharmacopoeia (BP/USP/IH) filter, and Commercial vs. Under-Development tabs** powered by `site-data/products.json`.
   - **Data Fix:** On the live website's PFS table, Sr. No. 12 mistakenly lists `"Iron deficiency Anemia"` as the Generic Name — the official PFS Export PDF shows it should be **`Vitamin B1, B6 & B12 Injection`** (`3ml`, `IH`, `Vitamins`).
   - Also merge the extra columns from the Export PDFs (**Dosage Route**, **Pharmacopoeia**, **Container Size**) into the redesigned product table!
2. **Copy & Spelling Fixes Found on Current Site:**
   - `"Download Broucher"` -> `"Download Brochure"`
   - `"INIDA – 382350"` (FAQs page) -> `"INDIA – 382350"`
   - `"Middel East"` (About & Brochure) -> `"Middle East"`
   - `"FIrst Name"` (Inquiry & Contact forms) -> `"First Name"`
   - `"Please use our Contact Us email id."` repeated as both question and answer in the last FAQ item on `/faqs/` — replace or remove.
   - `"Innovating Tomorrow’s Medicines Today’"` (trailing stray apostrophe on Home page) — clean up.
   - `"Fevicon.webp"` -> use standard favicon formats.
3. **Prominent Key Metrics (Currently Hidden Inside Brochure PDF):**
   - Bring **"5 Million Dosages / Month"** capacity, **5,362 sq. m + 5,500 sq. m expansion**, **21 Therapeutic Categories**, **11+ Export Countries**, and **Zero Liquid Discharge** directly onto the Home & Infrastructure pages as scannable stat counters!
4. **Form UX Cleanup:**
   - The current Quform forms expose hidden honeypot fields labeled `"Email *"` or `"Phone Number *"` in the DOM. Rebuild forms cleanly with proper validation and spam protection.
5. **Hero Video Reliability:**
   - The current Home page embeds a muted YouTube background (`0gs6PDKHsI4`), which can show YouTube UI artifacts or fail in restricted networks. In the redesign, use a native `<video>` (MP4/WebM) with `assets/videos/hero-background-video-thumbnail.jpg` as `poster`, or a clean fallback.
6. **Facility Gallery Labelling:**
   - Infrastructure gallery photos (`1-2.webp`, `2.webp`, `4.webp`..`33.webp` in `assets/facility-and-events/`) have generic numeric filenames and no captions on the current site — visually inspect them when placing them in sections and add descriptive alt text/captions (e.g., *Ampoule Filling Line*, *QC Microbiology Lab*, *Cleanroom Corridor*).
