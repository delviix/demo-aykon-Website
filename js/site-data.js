// Shared Structured Data for Aykon Biosciences Dynamic Multi-Page Site
// Derived from site-data/company-profile.json, site-data/products.json, and Export PDFs (with PFS Sr.12 & copy fixes applied)

window.AYKON_DATA = {
  company: {
    name: "Aykon Biosciences Pvt. Ltd.",
    tagline: "Always There to Care...",
    founded: 2021,
    commissioned: "Start of 2023",
    monthlyCapacity: "5 million dosages / month",
    registeredOffice: "309, Arth Business Centre (ABC), Opp. Torrent Power, S.P. Ring Road, Nikol, Ahmedabad, Gujarat, INDIA – 382350",
    registeredOfficeMap: "https://maps.app.goo.gl/wsn8rFXHZv2YQ6vx7",
    plantAddress: "Survey No. 86/1/2/3, Village – Sarali, Ahmedabad–Indore Highway, Tal. Kathlal, Dist. Kheda, Gujarat, INDIA – 387630",
    plantMap: "https://www.google.com/maps?ll=22.939543,72.946523&z=14&t=m&hl=en&gl=IN&mapclient=embed&cid=7890933611003100044",
    plantMapEmbed: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14697.16016988738!2d72.9465232!3d22.939543!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6d0fa6808c00d113%3A0x6d823a4fae07bb8c!2sAykon%20Biosciences%20Pvt%20Ltd!5e0!3m2!1sen!2sin!4v1731663751412!5m2!1sen!2sin",
    emails: {
      general: "info@aykon.in",
      exports: "exports@aykon.in",
      ra: "ra@aykon.in",
      purchase: "purchase@aykon.in",
      accounts: "account@aykon.in"
    },
    phones: {
      nisarg: "+91 99786 42229",
      hitesh: "+91 99090 86831",
      urvish: "+91 98986 39304",
      plant: "+91 87348 02229"
    },
    social: {
      linkedin: "https://www.linkedin.com/company/102037933/",
      youtube: "https://www.youtube.com/@AykonBiosciences",
      whatsapp: "https://wa.me/919978642229"
    },
    countriesServed: [
      "Macedonia", "Iraq", "UAE", "Turkey", "Jamaica", "Guyana",
      "Kyrgyzstan", "Mongolia", "Turkmenistan", "Ecuador", "Ivory Coast (IVC)"
    ],
    countriesUnderRegistration: [
      "Macedonia", "Peru", "Thailand", "Dominican Republic",
      "Turkmenistan", "Yemen", "Asia Pacific", "Middle East"
    ]
  },

  certifications: [
    { name: "GMP", label: "GMP Compliance Certificate", logo: "assets/certifications/gmp-logo-hd.jpg", cert: "assets/certifications/gmp-certificate.webp" },
    { name: "WHO-GMP", label: "WHO-GMP Certificate", logo: "assets/certifications/who-gmp-logo-hd.jpg", cert: "assets/certifications/who-gmp-certificate-new.webp" },
    { name: "GLP", label: "Good Laboratory Practice (GLP)", logo: "assets/certifications/glp-logo-hd.jpg", cert: "assets/certifications/GLP-certificate.webp" },
    { name: "FDA / Form-28", label: "FDA Form-28 License", logo: "assets/certifications/fda-logo-hd.jpg", cert: "assets/certifications/form-28-certificate.webp" }
  ],

  homeProductCategories: [
    {
      id: "ampoule",
      tag: "Ampoules • 0.5 ml – 10 ml",
      title: "Liquid Injectable Ampoules",
      desc: "Hermetically sealed sterile borosilicate glass ampoules across pain, cardiac, antibiotic, and critical care therapies.",
      img: "assets/products/ampoule/home-ampoule-showcase.jpg",
      href: "products-ampoule.html"
    },
    {
      id: "pfs",
      tag: "PFS • 0.2 ml – 10 ml",
      title: "Pre-Filled Syringes (PFS)",
      desc: "Ready-to-administer single-step sterile syringes engineered for dosage accuracy, clinical safety, and convenience.",
      img: "assets/products/pfs/home-pfs-showcase.jpg",
      href: "products-pfs.html"
    }
  ],

  b2bExportShowcase: {
    img: "assets/facility-and-events/b2b-export-showcase.jpg",
    alt: "Sterile liquid injectable ampoules and pre-filled syringes on automated filling line",
    badge: "WHO-GMP & GLP Partner Desk"
  },

  qualityStageShowcase: {
    mainImg: "assets/facility-and-events/quality-cleanroom-line.jpg",
    mainAlt: "Aykon Biosciences Grade A/B sterile ampoule filling cleanroom operation",
    subImg: "assets/facility-and-events/quality-visual-inspection.jpg",
    subAlt: "Visual quality inspection of sterile glass ampoule and pre-filled syringe"
  },

  storyScienceCare: {
    mainImg: "assets/facility-and-events/story-qa-scientist.jpg",
    mainAlt: "Quality scientist inspecting sterile injectable ampoule and pre-filled syringe at Aykon Biosciences",
    subImg: "assets/facility-and-events/story-sterile-laf-trays.jpg",
    subAlt: "Sterile LAF trays aligned with borosilicate glass ampoules and pre-filled syringes"
  },

  storyKeyHighlights: [
    {
      title: "WHO-GMP Certified",
      desc: "Accredited facility complying with GMP, GLP & FDA Form-28 sterile norms.",
      iconImg: "assets/brand/highlight-who-gmp.jpg"
    },
    {
      title: "5M Monthly Capacity",
      desc: "High-speed Ampoule (0.5–10 ml) & Pre-Filled Syringe aseptic filling lines.",
      iconImg: "assets/brand/highlight-5m-capacity.jpg"
    },
    {
      title: "Global Presence",
      desc: "Serving 11+ international export markets with 8 regions under registration.",
      iconImg: "assets/brand/highlight-global-presence.jpg"
    },
    {
      title: "Emission-Free Campus",
      desc: "5,362 sq. m Kathlal campus plus 5,500 sq. m expansion parcel off NH-47.",
      iconImg: "assets/brand/highlight-eco-campus.jpg"
    }
  ],

  storyIntegratedFacility: {
    img: "assets/facility-and-events/aykon-campus-front-hd.jpg",
    alt: "Aykon Biosciences Pvt. Ltd. Kathlal sterile manufacturing campus facade"
  },

  storyHeroBanner: {
    img: "assets/facility-and-events/aykon-campus-aerial-hd.jpg",
    alt: "Aerial drone view of Aykon Biosciences manufacturing campus in Kathlal, Gujarat"
  },

  aboutPageBanners: {
    story: "assets/facility-and-events/aykon-campus-aerial-hd.jpg",
    vision: "assets/facility-and-events/about-vision-banner.jpg",
    journey: "assets/facility-and-events/about-journey-banner.jpg",
    global: "assets/facility-and-events/about-global-banner.jpg",
    products: "assets/facility-and-events/products-banner.jpg?v=hd2",
    productsAmpoule: "assets/facility-and-events/products-ampoule-banner.jpg?v=hd2",
    productsPfs: "assets/facility-and-events/products-pfs-banner.jpg?v=hd2",
    infrastructure: "assets/facility-and-events/infrastructure-banner.jpg?v=hd2",
    management: "assets/facility-and-events/management-banner.jpg?v=hd2",
    insights: "assets/facility-and-events/insights-banner.jpg?v=hd2",
    careers: "assets/facility-and-events/careers-banner.jpg?v=hd2",
    contact: "assets/facility-and-events/contact-banner.jpg?v=hd2"
  },

  storyCapabilities: [
    {
      title: "Ampoule Line",
      desc: "118 commercial & 4 pipeline sterile liquid injectables (0.5–10 ml).",
      iconImg: "assets/brand/cap-ampoules.jpg"
    },
    {
      title: "PFS Production",
      desc: "25 commercial & 15 pipeline single-step sterile Pre-Filled Syringes.",
      iconImg: "assets/brand/cap-pfs.jpg"
    },
    {
      title: "Contract & QC Labs",
      desc: "Full Chemical & Microbiological GLP labs plus loan-license tech transfer.",
      iconImg: "assets/brand/cap-qc-lab.jpg"
    },
    {
      title: "Export & RA Desk",
      desc: "CTD/ACTD dossiers, WHO-GMP CoPPs, and port logistics to 11+ nations.",
      iconImg: "assets/brand/cap-dossiers.jpg"
    }
  ],

  storyWhoWeAre: {
    img: "assets/facility-and-events/who-we-are-team.jpg",
    alt: "Aykon Biosciences leadership and pharmaceutical quality affairs team inspecting dossiers and ampoules"
  },

  processSteps: [
    {
      step: "01",
      kicker: "Step 01 • Initiation",
      title: "Dossier & Formulation Brief",
      desc: "Align on molecule, BP/USP/IH pharmacopoeia standard, container volume, and export registration dossier.",
      spec: "BP / USP / IH & CTD/ACTD Aligned",
      iconImg: "assets/process/step-01-dossier-brief.jpg?v=2",
      iconAlt: "Regulatory dossier folder and sterile formulation brief"
    },
    {
      step: "02",
      kicker: "Step 02 • Production",
      title: "Aseptic Filling & GLP QC",
      desc: "Compounding in SS316L vessels, Grade A/B filling, flame sealing, and chemical & microbiological testing.",
      spec: "Zero-Drain Grade B & Auto Inspection",
      iconImg: "assets/process/step-02-aseptic-filling.jpg?v=2",
      iconAlt: "Sterile glass ampoule and pre-filled syringe aseptic filling"
    },
    {
      step: "03",
      kicker: "Step 03 • Release",
      title: "Batch CoA & Global Dispatch",
      desc: "Release with full Certificates of Analysis via Ahmedabad Airport, ICD Khodiyar, Kandla, or Mundra Port.",
      spec: "Complete Traceability & Air/Sea Logistics",
      iconImg: "assets/process/step-03-batch-dispatch.jpg?v=2",
      iconAlt: "Quality assurance shield and global export pharmaceutical dispatch"
    }
  ],

  facilityGallery: [
    { img: "assets/facility-and-events/2.webp", zone: "Production", title: "Grade A/B Laminar Air Flow (LAF) Aseptic Line" },
    { img: "assets/facility-and-events/33.webp", zone: "Ampoule Line", title: "Automated High-Speed Ampoule Flame-Sealing" },
    { img: "assets/facility-and-events/16.webp", zone: "Compounding", title: "SS316L Sterile Mixing & Storage Vessels" },
    { img: "assets/facility-and-events/1-2.webp", zone: "Sterilization", title: "Automated Ampoule Washing & Depyrogenation Tunnel" },
    { img: "assets/facility-and-events/4.webp", zone: "Utilities", title: "WFI & Pure Steam Generation Skid" },
    { img: "assets/facility-and-events/6.webp", zone: "Cleanroom", title: "Classified Corridor with PPGI Doors & PU Flooring" },
    { img: "assets/facility-and-events/5.webp", zone: "HVAC", title: "Modular Air Handling Unit (AHU) Zone" },
    { img: "assets/facility-and-events/Aykon-Biosciences-Pvt.-Ltd.-3.webp", zone: "Water Plant", title: "Purified Water & RO Utility System" },
    { img: "assets/facility-and-events/7.webp", zone: "Admin Block", title: "Corporate Reception & Quality Operations Block" },
    { img: "assets/facility-and-events/9.webp", zone: "Office Wing", title: "QA & Regulatory Affairs Administrative Wing" }
  ],

  management: [
    {
      name: "Mr. Rajendra Panchal",
      role: "Director",
      qualification: "Diploma Civil Engineering",
      email: "info@aykon.in",
      linkedin: "https://www.linkedin.com/company/102037933/",
      img: "assets/management/Mr.-Rajendra-Panchal.webp",
      bio: "Leads plant civil architecture and structural integrity, ensuring a compliant and future-ready manufacturing setup."
    },
    {
      name: "Mr. Nisarg Panchal",
      role: "Director & Founder",
      qualification: "M. Pharm • 15+ Years",
      phone: "+91 99786 42229",
      email: "exports@aykon.in",
      linkedin: "https://www.linkedin.com/company/102037933/",
      img: "assets/management/Image-2.webp",
      bio: "Oversees financial planning, strategic expansion, and technical sterile operations across Aykon's commercial lines."
    },
    {
      name: "Mr. Hitesh Patel",
      role: "Director",
      qualification: "B. Pharm, MBA • 20+ Years",
      phone: "+91 99090 86831",
      email: "info@aykon.in",
      linkedin: "https://www.linkedin.com/company/102037933/",
      img: "assets/management/Image-1.webp",
      bio: "Brings over two decades of plant and technical operations leadership, driving manufacturing efficiency and quality."
    },
    {
      name: "Mr. Urvish Patel",
      role: "Director",
      qualification: "M. Pharm • 15+ Years",
      phone: "+91 98986 39304",
      email: "exports@aykon.in",
      linkedin: "https://www.linkedin.com/company/102037933/",
      img: "assets/management/Image-3.webp",
      bio: "Heads international export regulatory compliance, dossier registrations, and global quality affairs."
    },
    {
      name: "Mrs. Komal Nisarg Panchal",
      role: "Director",
      qualification: "MBA (Finance)",
      email: "account@aykon.in",
      linkedin: "https://www.linkedin.com/company/102037933/",
      img: "assets/management/Mrs.-Komal-Panchal.webp",
      bio: "Directs financial discipline, capital allocation, and resource planning to support ongoing capacity expansion."
    }
  ],

  therapeuticCategories: [
    "Beta-Blockers", "Cardiac Drugs", "Cosmetics", "Electrolytes", "Haemostatics",
    "Muscle Relaxants", "Vitamins", "Anaesthetics", "Analgesics", "Opioid Analgesics",
    "Antiasthmatic", "Anti-Anginal Drugs", "Antibiotics", "Anticonvulsants", "Antifungals",
    "Antihypertensives", "Antipsychotics", "Antispasmodic", "Antivirals", "Sedatives", "Ophthalmics"
  ],

  exhibitions: [
    {
      title: "Leadership at Booth 1A.L09",
      url: "exhibition-cphi-2025-booth-leadership.html",
      tag: "CPHI 2025",
      date: "November 2025",
      location: "Booth 1A.L09 • India Expo Centre",
      img: "assets/facility-and-events/CPHI-2025.webp",
      alt: "Aykon Biosciences directors at CPHI 2025 booth 1A.L09",
      excerpt: "Senior directors connecting directly with global pharma importers, tender authorities, and contract manufacturing partners."
    },
    {
      title: "Export & Dossier Showcase",
      url: "exhibition-cphi-2025-export-dossier-showcase.html",
      tag: "CPHI 2025",
      date: "November 2025",
      location: "Booth 1A.L09 • Global Export Desk",
      img: "assets/facility-and-events/CPHI-2025-2.webp",
      alt: "CPHI 2025 export and CTD ACTD dossier showcase by Aykon Biosciences",
      excerpt: "Dedicated regulatory briefings covering WHO-GMP CoPPs, CTD/ACTD export dossiers, and multi-market registration support."
    },
    {
      title: "Ampoule & PFS Lineup",
      url: "exhibition-cphi-2025-ampoule-pfs-lineup.html",
      tag: "CPHI 2025",
      date: "November 2025",
      location: "Booth 1A.L09 • Sterile Injectable Display",
      img: "assets/facility-and-events/CPHI-2025-3.webp",
      alt: "CPHI 2025 sterile Ampoule and Pre-Filled Syringe product display",
      excerpt: "Showcasing 120+ sterile glass ampoule formulations and 40+ ready-to-administer pre-filled syringes crafted to BP, USP & IH norms."
    }
  ],

  blogs: [
    {
      title: "The Role of GMP (Good Manufacturing Practices)",
      url: "blog-role-of-gmp-pharmaceutical-manufacturing.html",
      date: "19 Nov 2024",
      readTime: "6 min read",
      category: "Quality & Compliance",
      img: "assets/blogs/The-Role-of-GMP-Good-Manufacturing-Practices.webp",
      excerpt: "How standardized operating procedures and strict hygiene safeguard sterility, consistency, and regulatory trust.",
      body: [
        "Good Manufacturing Practices (GMP) are critical standards that ensure sterile pharmaceutical products are consistently produced and controlled according to rigorous quality guidelines.",
        "At its core, GMP safeguards patients by eliminating risks of contamination, mislabelling, and batch deviations. It establishes a structured framework covering raw material qualification, environmental monitoring, equipment calibration, and staff training.",
        "Manufacturers adhering to WHO-GMP and GLP standards achieve faster regulatory approvals globally while maintaining zero-compromise quality across every ampoule and pre-filled syringe."
      ]
    },
    {
      title: "Challenges in Pharma Manufacturing",
      url: "blog-challenges-in-pharma-manufacturing.html",
      date: "18 Nov 2024",
      readTime: "6 min read",
      category: "Sterile Operations",
      img: "assets/blogs/Challenges-in-Pharma-Manufacturing.webp",
      excerpt: "Addressing batch consistency, international regulatory standards, and resilient API supply chains.",
      body: [
        "Sterile pharmaceutical manufacturing faces complex operational pressures: maintaining batch-to-batch uniformity, meeting evolving international regulatory norms, and protecting API supply chains.",
        "Aykon Biosciences addresses these challenges through modular Grade A/B cleanrooms, online particle counters, validated WFI systems, and dedicated in-house QA/QC laboratories."
      ]
    },
    {
      title: "Understanding Pharmaceutical Manufacturing",
      url: "blog-understanding-pharmaceutical-manufacturing.html",
      date: "15 Apr 2024",
      readTime: "7 min read",
      category: "Process Guide",
      img: "assets/blogs/Understanding-Pharmaceutical-Manufacturing.webp",
      excerpt: "End-to-end journey from formulation design and aseptic processing to QC validation and global distribution.",
      body: [
        "Transforming active pharmaceutical ingredients into safe, sterile injectables requires precision across six core phases: pre-manufacturing R&D, formulation design, API qualification, aseptic compounding & filling, analytical chromatography/microbiological QC, and validated export packaging."
      ]
    },
    {
      title: "The Role of Technology in Pharmaceutical Manufacturing",
      url: "blog-role-of-technology-in-pharma-manufacturing.html",
      date: "15 Apr 2024",
      readTime: "6 min read",
      category: "Automation",
      img: "assets/blogs/The-Role-of-Technology-in-Pharmaceutical-Manufacturing.webp",
      excerpt: "How high-speed automated filling lines and continuous environmental monitoring elevate sterile assurance.",
      body: [
        "Modern automation, online non-viable particle monitoring, and PLC-controlled sterilization tunnels reduce human intervention in Grade A/B zones, directly improving sterility assurance levels across Ampoule and PFS batches."
      ]
    },
    {
      title: "Facility Design for Excellence",
      url: "blog-facility-design-for-excellence.html",
      date: "15 Apr 2024",
      readTime: "6 min read",
      category: "Engineering",
      img: "assets/blogs/Facility-Design-for-Excellence.webp",
      excerpt: "Unidirectional material and personnel flows, modular cleanroom panels, and cGMP drain architecture.",
      body: [
        "Cleanroom design dictates long-term compliance. Our Kathlal plant pairs brick-and-RCC durability with PPGI PUF modular panels, seamless PU floors, double-glazed viewing windows, and zero drains in Grade B areas."
      ]
    }
  ],

  careers: [
    { title: "Quality Control (QC)", vacancies: "2", exp: "1–2 Years", location: "Kheda, Gujarat", img: "assets/facility-and-events/Quality-Control.webp", desc: "Ensure product quality through chemical and microbiological testing in our GLP-certified lab." },
    { title: "Quality Assurance (QA)", vacancies: "2", exp: "2 Years", location: "Kheda, Gujarat", img: "assets/facility-and-events/Quality-Assurance.webp", desc: "Oversee cGMP compliance, batch documentation, and internal/external regulatory audits." },
    { title: "Production (Ampoule & PFS)", vacancies: "2", exp: "2 Years", location: "Kheda, Gujarat", img: "assets/facility-and-events/Production.webp", desc: "Manage aseptic and terminal sterile liquid injectable lines to meet quality and schedule targets." },
    { title: "Regulatory Affairs (RA)", vacancies: "2", exp: "1–2 Years", location: "Kheda, Gujarat", img: "assets/facility-and-events/Regulatory-Affairs.webp", desc: "Prepare CTD/ACTD dossiers and coordinate product registrations with global health authorities." }
  ],

  faqs: [
    { q: "What sterile dosage forms does Aykon Biosciences manufacture?", a: "We manufacture General Liquid Injectable Small Volume Parenterals (SVP) in glass Ampoules (0.5 ml to 10 ml) and Pre-Filled Syringes / PFS (0.2 ml to 10 ml), including suspension formulations." },
    { q: "What regulatory certifications does the facility hold?", a: "Our manufacturing facility holds GMP, WHO-GMP, GLP (Good Laboratory Practice), and FDA / Form-28 approvals." },
    { q: "Can you provide regulatory dossiers for export country registration?", a: "Yes. Our Regulatory Affairs team prepares dossiers and technical documentation required for registration across international markets." },
    { q: "Do you provide Certificates of Analysis (CoAs) with consignments?", a: "Yes. Batch-wise CoAs and full analytical/microbiological quality reports accompany every commercial shipment." },
    { q: "Do you offer contract or loan-license manufacturing?", a: "Yes. Alongside our own export portfolio, we partner on third-party contract manufacturing and loan-license injectable production." },
    { q: "How does the plant manage environmental sustainability?", a: "The Kathlal plant operates as a Zero Liquid Discharge (ZLD) unit surrounded by landscaped green space and energy-efficient classified LED lighting." }
  ],

  products: {
    ampoule_commercial: [
      { sr: "1", name: "Tramadol Hydrochloride Injection", dosage: "IM / IV", pharma: "BP", strength: "50 mg/ml", container: "2 ml", category: "Analgesic" },
      { sr: "2", name: "Ketorolac Tromethamine Injection", dosage: "IM / IV", pharma: "BP", strength: "30 mg/ml", container: "1 ml", category: "NSAIDs" },
      { sr: "3", name: "Norepinephrine Bitartrate Injection", dosage: "IM / IV", pharma: "USP", strength: "1 mg/ml", container: "4 ml", category: "Vasoconstrictor" },
      { sr: "4", name: "Nicardipine Hydrochloride Injection", dosage: "IM / IV", pharma: "USP", strength: "1 mg/ml", container: "10 ml", category: "Calcium Channel Blockers" },
      { sr: "5", name: "Adenosine Injection USP", dosage: "IM / IV", pharma: "USP", strength: "3 mg/ml", container: "2 ml", category: "Antiarrhythmic" },
      { sr: "6", name: "Sterilized Water For Injections", dosage: "IM / IV", pharma: "BP", strength: "—", container: "1 ml", category: "Diluents & WFI" },
      { sr: "7", name: "Sterilized Water For Injections", dosage: "IM / IV", pharma: "BP", strength: "—", container: "2, 3, 5, 10 ml", category: "Diluents & WFI" },
      { sr: "8", name: "Potassium Chloride Injection", dosage: "IM / IV", pharma: "USP", strength: "4% v/v", container: "10 ml", category: "Electrolyte Supplement" },
      { sr: "9", name: "Iron Sucrose Injection", dosage: "IM / IV", pharma: "USP", strength: "20 mg/ml", container: "5 ml", category: "Iron Deficiency Anemia" },
      { sr: "10", name: "Vitamin B Complex Injection", dosage: "IM / IV", pharma: "IH", strength: "—", container: "2 ml", category: "Vitamins" },
      { sr: "11", name: "Quinine Dihydrochloride Injection", dosage: "IM / IV", pharma: "BP", strength: "200 mg/ml", container: "2 ml", category: "Antimalarials" },
      { sr: "12", name: "Quinine Dihydrochloride Injection", dosage: "IM / IV", pharma: "BP", strength: "400 mg/ml", container: "2 ml", category: "Antimalarials" },
      { sr: "13", name: "Nalbuphine Hydrochloride Injection", dosage: "IM / IV / SC", pharma: "IH", strength: "10 mg/ml", container: "1 ml", category: "Opioid Analgesics" },
      { sr: "14", name: "Paracetamol Injection", dosage: "IM / IV", pharma: "IH", strength: "150 mg/ml", container: "4 ml", category: "Analgesic & Antipyretic" },
      { sr: "15", name: "Paracetamol & Lidocaine Injections", dosage: "IM / IV", pharma: "IH", strength: "375 mg + 20 mg / 3 ml", container: "3 ml", category: "Analgesic & Antipyretic" },
      { sr: "16", name: "Hyoscine Butyl Bromide Injection", dosage: "IM / IV", pharma: "BP", strength: "20 mg/ml", container: "1, 2 ml", category: "CNS" },
      { sr: "17", name: "Citicoline Injection", dosage: "IM / IV", pharma: "IH", strength: "250 mg/ml", container: "2, 4 ml", category: "CNS" },
      { sr: "18", name: "Etamsylate Injection", dosage: "IM / IV", pharma: "IH", strength: "125 mg/ml", container: "2 ml", category: "Haemostatics" },
      { sr: "19", name: "Clindamycin Injection", dosage: "IM / IV", pharma: "USP", strength: "150 mg/ml", container: "2, 4 ml", category: "Antibiotics" },
      { sr: "20", name: "Alpha-Beta Arteether Injection", dosage: "IM / IV", pharma: "IH", strength: "75 mg/ml", container: "1, 2, 3 ml", category: "Antimalarials" },
      { sr: "21", name: "Diclofenac Sodium Injection", dosage: "IM / IV", pharma: "IH", strength: "25 mg/ml", container: "3 ml", category: "NSAIDs" },
      { sr: "22", name: "Dexamethasone Sodium Phosphate Injection", dosage: "IM / IV", pharma: "USP", strength: "8 mg / 2 ml", container: "2 ml", category: "Corticosteroids" },
      { sr: "23", name: "Dexamethasone Sodium Phosphate Injection", dosage: "IM / IV", pharma: "USP", strength: "4 mg/ml", container: "1 ml", category: "Corticosteroids" },
      { sr: "24", name: "Atracurium Besylate Injection", dosage: "IM / IV", pharma: "USP", strength: "10 mg/ml", container: "2.5, 5 ml", category: "Anaesthetics" },
      { sr: "25", name: "Neostigmine Injection", dosage: "IM / IV", pharma: "BP", strength: "0.5 mg/ml", container: "1 ml", category: "Cholinesterase Inhibitor" },
      { sr: "26", name: "Sterile Noradrenaline Concentrate", dosage: "IV Infusion", pharma: "BP", strength: "1 mg/ml", container: "2, 4 ml", category: "Sympathomimetic" },
      { sr: "27", name: "Ondansetron Injection", dosage: "IM / IV", pharma: "USP", strength: "2 mg/ml", container: "2, 4 ml", category: "Antiemetic" },
      { sr: "28", name: "Dobutamine Injection", dosage: "IM / IV", pharma: "USP", strength: "50 mg/ml", container: "5 ml", category: "Cardiac Drugs" },
      { sr: "29", name: "Bupivacaine Heavy Injection", dosage: "IM / IV", pharma: "BP", strength: "5 mg/ml", container: "4 ml", category: "Anaesthetics" },
      { sr: "30", name: "Triamcinolone Acetonide Injection", dosage: "IM", pharma: "BP", strength: "40 mg/ml", container: "1 ml", category: "Corticosteroids" },
      { sr: "31", name: "Metoclopramide Injection", dosage: "IM / IV", pharma: "BP", strength: "5 mg/ml", container: "2 ml", category: "Prokinetic Agents" },
      { sr: "32", name: "Phytomenadione Injection", dosage: "IM / IV", pharma: "BP", strength: "10 mg/ml", container: "1 ml", category: "Vitamins" },
      { sr: "33", name: "Furosemide Injection", dosage: "IM / IV", pharma: "BP", strength: "10 mg/ml", container: "2 ml", category: "Diuretics" },
      { sr: "34", name: "Lidocaine Injection 2%", dosage: "IM / IV", pharma: "BP", strength: "21.3 mg/ml", container: "3, 5 ml", category: "Anaesthetics" },
      { sr: "35", name: "Ranitidine Injection", dosage: "IM / IV", pharma: "BP", strength: "25 mg/ml", container: "2 ml", category: "H2 Blockers" },
      { sr: "36", name: "Granisetron Injection", dosage: "IM / IV", pharma: "IH", strength: "1 mg/ml", container: "1, 2, 3, 5 ml", category: "Antiemetic" },
      { sr: "37", name: "Prednisolone Sodium Phosphate Injection", dosage: "IM / IV", pharma: "USP", strength: "30 mg/ml", container: "1 ml", category: "Corticosteroids" },
      { sr: "38", name: "Oxytocin Injection", dosage: "IM / IV", pharma: "BP", strength: "10 IU/ml", container: "1 ml", category: "Gynaecology" },
      { sr: "39", name: "Citicoline Injection", dosage: "IM / IV", pharma: "IH", strength: "250 mg/ml", container: "4 ml", category: "Psychostimulants" },
      { sr: "40", name: "Folic Acid Injection", dosage: "IM / IV", pharma: "BP", strength: "5 mg/ml", container: "2 ml", category: "Vitamins" },
      { sr: "41", name: "Ascorbic Acid Injection", dosage: "IM / IV", pharma: "USP", strength: "500 mg / 2 ml", container: "2 ml", category: "Vitamins & Antioxidants" },
      { sr: "42", name: "Ascorbic Acid Injection", dosage: "IM / IV", pharma: "USP", strength: "100 mg / 2 ml", container: "5 ml", category: "Vitamins & Antioxidants" },
      { sr: "43", name: "Ketoprofen Injection", dosage: "IM / IV", pharma: "BP", strength: "100 mg / 2 ml", container: "2 ml", category: "NSAIDs" },
      { sr: "44", name: "Bacteriostatic Water For Injection USP", dosage: "IV", pharma: "USP", strength: "—", container: "5 ml", category: "Diluents & WFI" },
      { sr: "45", name: "Combipack of Vitamin C BP & Vitamin B12, Folic Acid & Nicotinamide", dosage: "IM / IV Drip", pharma: "IH", strength: "—", container: "1.5 ml & 1 ml", category: "Vitamins" },
      { sr: "46", name: "Vitamin C Injection", dosage: "IM / IV", pharma: "BP", strength: "150 mg / 1.5 ml", container: "1.5 ml", category: "Vitamins" },
      { sr: "47", name: "Vitamin B12, Folic Acid & Nicotinamide Injection", dosage: "IM / IV", pharma: "IH", strength: "—", container: "2 ml", category: "Vitamins" },
      { sr: "48", name: "Diclofenac Potassium Injection", dosage: "IM / IV", pharma: "IH", strength: "25 mg/ml", container: "3 ml", category: "NSAIDs" },
      { sr: "49", name: "Ergocalciferol Injection", dosage: "IM", pharma: "BP", strength: "6,00,000 IU / 2 ml", container: "2 ml", category: "Vitamins" },
      { sr: "50", name: "Chlorpromazine Injection", dosage: "IM / IV", pharma: "BP", strength: "25 mg/ml", container: "2 ml", category: "Antipsychotics" },
      { sr: "51", name: "Nefopam Hydrochloride Injection", dosage: "IM / IV", pharma: "IH", strength: "10 mg/ml", container: "2 ml", category: "Analgesic & Antipyretic" },
      { sr: "52", name: "Famotidine Injection", dosage: "IV", pharma: "USP", strength: "10 mg/ml", container: "2 ml", category: "H2 Blockers" },
      { sr: "53", name: "Midazolam Injection", dosage: "IM / IV", pharma: "USP", strength: "3 mg/ml", container: "5 ml", category: "CNS / Sedatives" },
      { sr: "54", name: "Diazepam Injection", dosage: "IM / IV", pharma: "BP", strength: "5 mg/ml", container: "2 ml", category: "CNS / Sedatives" },
      { sr: "55", name: "Cimetidine Injection", dosage: "IM / IV", pharma: "BP", strength: "100 mg/ml", container: "2 ml", category: "H2 Blockers" },
      { sr: "56", name: "Bupivacaine Hydrochloride In Dextrose Injection", dosage: "IM / IV", pharma: "USP", strength: "—", container: "2 ml", category: "Anaesthetics" },
      { sr: "57", name: "Adrenaline Injection", dosage: "IM / IV / SC", pharma: "BP", strength: "1 mg/ml", container: "1 ml", category: "Sympathomimetic" },
      { sr: "58", name: "Tranexamic Acid Injection", dosage: "IM / IV", pharma: "BP", strength: "500 mg / 5 ml", container: "5 ml", category: "Haemostatics" },
      { sr: "59", name: "Meloxicam Injection", dosage: "IM / IV", pharma: "IH", strength: "15 mg / 2 ml", container: "2 ml", category: "NSAIDs" },
      { sr: "60", name: "Vitamin B Complex Injection", dosage: "IM / IV", pharma: "IH", strength: "—", container: "2 ml", category: "Vitamins" },
      { sr: "61", name: "Chlorpromazine Injection", dosage: "IM / IV", pharma: "BP", strength: "25 mg/ml", container: "2 ml", category: "Antipsychotics" },
      { sr: "62", name: "Diclofenac Sodium, Betamethasone Sodium & Hydroxocobalamin Sulphate", dosage: "IM / IV", pharma: "IH", strength: "—", container: "3 ml", category: "NSAIDs & Corticosteroids" },
      { sr: "63", name: "Midazolam Injection", dosage: "IM / IV", pharma: "USP", strength: "3 mg/ml", container: "5 ml", category: "CNS / Sedatives" },
      { sr: "64", name: "Clemastine Injection", dosage: "IM / IV", pharma: "IH", strength: "1 mg/ml", container: "2 ml", category: "Antihistamines" },
      { sr: "65", name: "Piroxicam Injection", dosage: "IM", pharma: "IH", strength: "20 mg/ml", container: "1 ml", category: "NSAIDs" },
      { sr: "66", name: "Midazolam Injection", dosage: "IM / IV", pharma: "BP", strength: "5 mg/ml", container: "10 ml", category: "CNS / Sedatives" },
      { sr: "67", name: "Midazolam Injection", dosage: "IM / IV", pharma: "BP", strength: "3 mg/ml", container: "5 ml", category: "CNS / Sedatives" },
      { sr: "68", name: "Cyanocobalamin (Vit. B12) Injection", dosage: "IM / IV", pharma: "USP", strength: "250 mcg/ml", container: "4 ml", category: "Vitamins" },
      { sr: "69", name: "Clonidine Hydrochloride Injection", dosage: "IM / IV", pharma: "IH", strength: "150 mcg/ml", container: "1 ml", category: "Antihypertensives" },
      { sr: "70", name: "Thiocolchicoside Injection", dosage: "IM", pharma: "IH", strength: "4 mg / 2 ml", container: "2 ml", category: "Muscle Relaxants" },
      { sr: "71", name: "Phytomenadione Injection BP", dosage: "IM / IV", pharma: "BP", strength: "1 mg / 0.5 ml", container: "1 ml", category: "Cardiac Drugs" },
      { sr: "72", name: "Phenobarbital Sodium Injection USP", dosage: "IM / IV", pharma: "USP", strength: "200 mg/ml", container: "1 ml", category: "Anticonvulsants" },
      { sr: "73", name: "Tolperisone Hydrochloride & Lidocaine Hydrochloride Injection", dosage: "IM / IV", pharma: "IH", strength: "—", container: "1 ml", category: "Muscle Relaxants" },
      { sr: "74", name: "Tolperisone Injection", dosage: "IM / IV", pharma: "IH", strength: "100 mg/ml", container: "1 ml", category: "Muscle Relaxants" },
      { sr: "75", name: "Betamethasone Sodium Phosphate Solution USP", dosage: "IM / IV / IA / SC", pharma: "USP", strength: "4 mg/ml", container: "1 ml", category: "Corticosteroids" },
      { sr: "76", name: "Diclofenac Sodium 75 mg, Betamethasone 2 mg & Vitamin B12 10 mcg", dosage: "IM / IV", pharma: "IH", strength: "75 mg / 2 mg / 10 mcg", container: "3 ml", category: "NSAIDs & Corticosteroids" },
      { sr: "77", name: "Midazolam Injection USP", dosage: "IM / IV", pharma: "USP", strength: "3 mg/ml", container: "5 ml", category: "CNS / Sedatives" },
      { sr: "78", name: "Ondansetron Injection USP", dosage: "IM / IV", pharma: "USP", strength: "8 mg / 4 ml", container: "4 ml", category: "Antiemetic" },
      { sr: "79", name: "Prochlorperazine Mesylate Injection", dosage: "IM", pharma: "IH", strength: "12.5 mg/ml", container: "1 ml", category: "Antipsychotics" },
      { sr: "80", name: "Metoclopramide Injection BP", dosage: "IM / IV", pharma: "BP", strength: "5 mg/ml", container: "2 ml", category: "Prokinetic Agents" },
      { sr: "81", name: "Clindamycin Injection USP", dosage: "IM / IV", pharma: "USP", strength: "600 mg / 4 ml", container: "5 ml", category: "Antibiotics" },
      { sr: "82", name: "Haloperidol Injection BP", dosage: "IV", pharma: "BP", strength: "5 mg/ml", container: "1 ml", category: "Antipsychotics" },
      { sr: "83", name: "Fluphenazine Decanoate Injection BP", dosage: "IM", pharma: "BP", strength: "25 mg/ml", container: "1 ml", category: "Antipsychotics" },
      { sr: "84", name: "Diazepam Injection BP", dosage: "IM / IV", pharma: "BP", strength: "5 mg/ml", container: "2 ml", category: "CNS / Sedatives" },
      { sr: "85", name: "Levocarnitine Solution For Injection", dosage: "IM / IV", pharma: "IH", strength: "1 g / 5 ml", container: "5 ml", category: "Cardiac & Metabolic" },
      { sr: "86", name: "Furosemide Injection", dosage: "IM / IV", pharma: "IH", strength: "10 mg/ml", container: "2 ml", category: "Diuretics" },
      { sr: "87", name: "Ketorolac Tromethamine Injection USP", dosage: "IM / IV", pharma: "USP", strength: "60 mg / 2 ml", container: "2 ml", category: "NSAIDs" },
      { sr: "88", name: "Betamethasone Sodium Phosphate & Dipropionate Injection", dosage: "IM", pharma: "IH", strength: "—", container: "2 ml", category: "Corticosteroids" },
      { sr: "89", name: "Digoxin Injection USP", dosage: "IM", pharma: "USP", strength: "250 mcg/ml", container: "1 ml", category: "Cardiac Drugs" },
      { sr: "90", name: "Methylprednisolone Acetate Injection BP", dosage: "IM", pharma: "BP", strength: "80 mg / 2 ml", container: "2 ml", category: "Corticosteroids" },
      { sr: "91", name: "Methylprednisolone Acetate Injection BP", dosage: "IM", pharma: "BP", strength: "40 mg / 2 ml", container: "2 ml", category: "Corticosteroids" },
      { sr: "92", name: "Paracetamol, Orphenadrine Citrate & Diclofenac Potassium", dosage: "IM / IV", pharma: "IH", strength: "—", container: "3 ml", category: "NSAIDs & Muscle Relaxants" },
      { sr: "93", name: "Cholecalciferol Injection", dosage: "IM / Oral", pharma: "IH", strength: "300,000 IU/ml", container: "3 ml", category: "Vitamins" },
      { sr: "94", name: "Oxytocin Injection BP", dosage: "IM / Slow IV", pharma: "BP", strength: "10 IU/ml", container: "2 ml", category: "Gynaecology" },
      { sr: "95", name: "Magnesium Sulfate Injection BP 20% w/v", dosage: "IV", pharma: "BP", strength: "20 mg/ml", container: "10 ml", category: "Electrolytes & Minerals" },
      { sr: "96", name: "Dextrose Injection USP 50% w/v", dosage: "IV", pharma: "USP", strength: "500 mg/ml", container: "10 ml", category: "Glucose Elevating Agent" },
      { sr: "97", name: "Calcium Gluconate Injection BP 1 g / 10 ml", dosage: "IV", pharma: "BP", strength: "100 mg/ml", container: "10 ml", category: "Cardiac & Electrolytes" },
      { sr: "98", name: "Ondansetron Injection USP", dosage: "IM / IV", pharma: "USP", strength: "4 mg / 2 ml", container: "2 ml", category: "Antiemetic" },
      { sr: "99", name: "Etamsylate Injection", dosage: "IM / IV", pharma: "IH", strength: "250 mg / 2 ml", container: "2 ml", category: "Haemostatics" },
      { sr: "100", name: "Dexketoprofen Injection", dosage: "IM / IV", pharma: "IH", strength: "50 mg / 2 ml", container: "2 ml", category: "Analgesic & NSAIDs" },
      { sr: "101", name: "Drotaverine Hydrochloride Injection", dosage: "IM / IV", pharma: "IH", strength: "40 mg / 4 ml", container: "4 ml", category: "Antispasmodic" },
      { sr: "102", name: "Multivitamin (Vit. A, B1, B2, B3, B6, B12, D2, E & D-Panthenol)", dosage: "IM / IV", pharma: "IH", strength: "—", container: "10 ml", category: "Vitamins" },
      { sr: "103", name: "Dipyrone Injection", dosage: "IM / IV", pharma: "IH", strength: "500 mg/ml", container: "2 ml", category: "NSAIDs" },
      { sr: "104", name: "Phytomenadione Injection BP", dosage: "IM / IV", pharma: "BP", strength: "10 mg/ml", container: "1 ml", category: "Cardiac Drugs" },
      { sr: "105", name: "Diazepam Injection BP", dosage: "IM / IV", pharma: "BP", strength: "10 mg/ml", container: "2 ml", category: "CNS / Sedatives" },
      { sr: "106", name: "Aminophylline Injection BP", dosage: "IM / IV", pharma: "BP", strength: "25 mg/ml", container: "10 ml", category: "Antiasthmatic" },
      { sr: "107", name: "Metoprolol Tartrate Injection USP", dosage: "IV", pharma: "USP", strength: "1 mg/ml", container: "5 ml", category: "Beta-Blockers" },
      { sr: "108", name: "Calcium Chloride Injection USP 10% w/v", dosage: "IV (Diluted)", pharma: "USP", strength: "100 mg/ml", container: "10 ml", category: "Electrolytes & Minerals" },
      { sr: "109", name: "Lidocaine Hydrochloride Injection BP 1% w/v", dosage: "IM", pharma: "BP", strength: "10 mg/ml", container: "3.5 ml", category: "Antiarrhythmic" },
      { sr: "110", name: "Meloxicam 15 mg, Cyanocobalamin 5 mg & Betamethasone 0.30 mg", dosage: "IM", pharma: "IH", strength: "15 / 5 / 0.30 mg", container: "3 ml", category: "NSAIDs & Corticosteroids" },
      { sr: "111", name: "Methylcobalamin Injection", dosage: "IM / IV", pharma: "IH", strength: "500 mcg/ml", container: "1 ml", category: "Vitamins" },
      { sr: "112", name: "Orphenadrine Citrate & Paracetamol Injection", dosage: "IM", pharma: "IH", strength: "—", container: "3 ml", category: "NSAIDs & Muscle Relaxants" },
      { sr: "113", name: "Piroxicam Injection", dosage: "IM / IV", pharma: "IH", strength: "20 mg/ml", container: "1 ml", category: "NSAIDs" },
      { sr: "114", name: "Flupentixol Decanoate Injection", dosage: "IM", pharma: "BP", strength: "20 mg/ml", container: "1 ml", category: "Antipsychotics" },
      { sr: "115", name: "Flupentixol Decanoate Injection", dosage: "IM", pharma: "BP", strength: "40 mg / 2 ml", container: "2 ml", category: "Antipsychotics" },
      { sr: "116", name: "Phenylephrine Hydrochloride Injection", dosage: "IM / IV", pharma: "IH", strength: "50 mcg/ml", container: "1 ml", category: "Antihypertensives" },
      { sr: "117", name: "Piroxicam, Prednisolone Sodium Phosphate & Hydroxocobalamin Acetate", dosage: "IM", pharma: "IH", strength: "Combipack", container: "3 ml", category: "NSAIDs & Corticosteroids" },
      { sr: "118", name: "Diclofenac Potassium, Betamethasone & Vitamin B12 Injection", dosage: "IM / IV", pharma: "IH", strength: "Combipack", container: "3 ml", category: "NSAIDs & Corticosteroids" }
    ],
    ampoule_dev: [
      { sr: "1", name: "Ulinastatin Injection 100,000 IU", dosage: "IV", pharma: "IH", strength: "100,000 IU / 5 ml", container: "5 ml", category: "Critical Care Protease Inhibitor" },
      { sr: "2", name: "Carbetocin Injection", dosage: "IM / IV", pharma: "IH", strength: "100 mcg/ml", container: "1 ml", category: "Gynaecology / Uterotonic" },
      { sr: "3", name: "Tetracosactide Injection", dosage: "IM / IV", pharma: "BP", strength: "250 mcg/ml", container: "1 ml", category: "Endocrine / ACTH" },
      { sr: "4", name: "Aprotinin Injection", dosage: "IV", pharma: "BP", strength: "10,000 IU/ml", container: "1 ml", category: "Haemostatics / Antifibrinolytic" }
    ],
    pfs_commercial: [
      { sr: "1", name: "Dobutamine Injection USP", dosage: "IV Infusion", pharma: "USP", strength: "50 mg/ml", container: "5 ml", category: "Cardiac Drugs" },
      { sr: "2", name: "Dopamine Hydrochloride Injection USP", dosage: "IV", pharma: "USP", strength: "40 mg/ml", container: "5 ml", category: "Cardiac Drugs" },
      { sr: "3", name: "Heparin Injection BP", dosage: "IV / SC", pharma: "BP", strength: "5000 IU", container: "1 ml & 5 ml", category: "Anticoagulant" },
      { sr: "4", name: "Heparin Injection BP", dosage: "IV / SC", pharma: "BP", strength: "1000 IU", container: "1 ml & 5 ml", category: "Anticoagulant" },
      { sr: "5", name: "Adenosine Injection USP", dosage: "IV", pharma: "USP", strength: "3 mg/ml", container: "2 ml", category: "Antiarrhythmic" },
      { sr: "6", name: "Sterile Noradrenaline Concentrate BP", dosage: "IV", pharma: "BP", strength: "2 mg/ml", container: "4 ml", category: "Sympathomimetic" },
      { sr: "7", name: "Glycopyrrolate Injection USP", dosage: "IV / IM", pharma: "USP", strength: "0.2 mg/ml", container: "1 ml", category: "Anticholinergics" },
      { sr: "8", name: "Neostigmine Injection BP", dosage: "IV", pharma: "BP", strength: "0.5 mg/ml", container: "5 ml", category: "Cholinesterase Inhibitor" },
      { sr: "9", name: "Tranexamic Acid Injection BP", dosage: "IV", pharma: "BP", strength: "100 mg/ml", container: "5 ml", category: "Haemostatics & Gynaecology" },
      { sr: "10", name: "Oxytocin Injection BP", dosage: "IV", pharma: "BP", strength: "5 IU/ml", container: "1, 2, 4, 5 ml", category: "Gynaecology" },
      { sr: "11", name: "Iron Sucrose Injection BP", dosage: "IV", pharma: "BP", strength: "20 mg/ml", container: "5 ml", category: "Iron Deficiency Anemia" },
      { sr: "12", name: "Vitamin B1, B6 & B12 Injection", dosage: "IM / IV", pharma: "IH", strength: "—", container: "3 ml", category: "Vitamins" },
      { sr: "13", name: "Sodium Hyaluronate Injection", dosage: "IM / IV", pharma: "IH", strength: "1.0% w/v", container: "2 ml", category: "Antiarticular" },
      { sr: "14", name: "Sodium Chloride Injection USP", dosage: "IM / IV (Diluted)", pharma: "USP", strength: "9 mg/ml", container: "1, 2, 5, 10 ml", category: "Electrolytes" },
      { sr: "15", name: "Sterilised Water For Injection BP", dosage: "IM / IV", pharma: "BP", strength: "—", container: "1, 2, 5, 10 ml", category: "Diluents & WFI" },
      { sr: "16", name: "Labetalol Injection BP", dosage: "IV", pharma: "BP", strength: "5 mg/ml", container: "4 ml", category: "Beta-Blockers" },
      { sr: "17", name: "Granisetron Hydrochloride Injection USP", dosage: "IV", pharma: "USP", strength: "1 mg/ml", container: "1, 2, 3, 5 ml", category: "Antiemetic" },
      { sr: "18", name: "Isoxsuprine Hydrochloride Injection", dosage: "IV", pharma: "IH", strength: "5 mg/ml", container: "2 ml", category: "Vasodilator" },
      { sr: "19", name: "Clindamycin Injection USP", dosage: "IV", pharma: "USP", strength: "150 mg/ml", container: "2, 4 ml", category: "Antibiotics" },
      { sr: "20", name: "Methylcobalamin & Multivitamin Injection", dosage: "IM / IV", pharma: "IH", strength: "1000 mcg", container: "2 ml", category: "Vitamins" },
      { sr: "21", name: "Terbutaline Injection", dosage: "SC / IV", pharma: "IH", strength: "0.5 mg/ml", container: "1 ml", category: "Antiasthmatic" },
      { sr: "22", name: "Hydroxypropyl Methylcellulose Ophthalmic Solution USP", dosage: "Ophthalmic", pharma: "USP", strength: "2% w/v", container: "2 ml", category: "Ophthalmics" },
      { sr: "23", name: "Pancuronium Injection BP", dosage: "IM / IV", pharma: "BP", strength: "2 mg/ml", container: "2 ml", category: "Muscle Relaxants" },
      { sr: "24", name: "Torsemide Injection", dosage: "IV", pharma: "USP", strength: "100 mg", container: "2 ml", category: "Diuretics" },
      { sr: "25", name: "Enoxaparin Injection USP", dosage: "IV / SC", pharma: "USP", strength: "20–80 mg", container: "0.2, 0.4, 0.6, 0.8 ml", category: "Anticoagulant" }
    ],
    pfs_dev: [
      { sr: "1", name: "Adalimumab Injection", dosage: "SC", pharma: "IH", strength: "40 mg", container: "0.8 ml", category: "TNF Blocker / Biologic" },
      { sr: "2", name: "Bemiparin Sodium", dosage: "SC", pharma: "IH", strength: "2500 IU", container: "0.2 ml", category: "Anticoagulant" },
      { sr: "3", name: "Bemiparin Sodium", dosage: "SC", pharma: "IH", strength: "3500 IU", container: "0.2 ml", category: "Anticoagulant" },
      { sr: "4", name: "Bemiparin Sodium", dosage: "SC", pharma: "IH", strength: "5000 IU", container: "0.2 ml", category: "Anticoagulant" },
      { sr: "5", name: "Bemiparin Sodium", dosage: "SC", pharma: "IH", strength: "7500 IU", container: "0.2 ml", category: "Anticoagulant" },
      { sr: "6", name: "Sodium Hyaluronate Injection", dosage: "IM / IV", pharma: "IH", strength: "15 mg", container: "1 ml", category: "Antiarticular" },
      { sr: "7", name: "Sodium Hyaluronate Injection", dosage: "IM / IV", pharma: "IH", strength: "40 mg", container: "2 ml", category: "Antiarticular" },
      { sr: "8", name: "Sodium Hyaluronate Injection", dosage: "IM / IV", pharma: "IH", strength: "90 mg", container: "3 ml", category: "Antiarticular" },
      { sr: "9", name: "Sodium Hyaluronate Injection", dosage: "Ophthalmic", pharma: "IH", strength: "1.4% w/v", container: "1 ml", category: "Ophthalmics" },
      { sr: "10", name: "Mycobacterium w", dosage: "IM / IV", pharma: "IH", strength: "—", container: "2 ml", category: "Immunomodulator" },
      { sr: "11", name: "Fondaparinux Injection", dosage: "IV / SC", pharma: "IH", strength: "2.5 mg / 7.5 mg", container: "0.5 / 0.6 ml", category: "Anticoagulant" },
      { sr: "12", name: "Hydroxypropyl Methylcellulose", dosage: "Ophthalmic", pharma: "USP", strength: "2% w/v", container: "2 ml", category: "Ophthalmics" },
      { sr: "13", name: "Ferric Carboxymaltose Injection", dosage: "IV", pharma: "IH", strength: "500 mg / 750 mg", container: "15 ml", category: "Iron Deficiency Anemia" },
      { sr: "14", name: "Nadroparin Calcium Injection", dosage: "IV / SC", pharma: "IH", strength: "5700 IU", container: "0.6 ml", category: "Anticoagulant" },
      { sr: "15", name: "Darbepoetin Alfa Injection", dosage: "IV / SC", pharma: "IH", strength: "20 mcg / 40 mcg", container: "0.40 ml", category: "Antineoplastic" }
    ]
  },

  packshots: {
    ampoule: [
      { title: "CT-KON 1000", sub: "Citicoline Injection 1000 mg/4 ml", img: "assets/products/ampoule/CT-KON-1000-1.png" },
      { title: "CT-KON 500", sub: "Citicoline Injection 500 mg/2 ml", img: "assets/products/ampoule/CT-KON-500-1.png" },
      { title: "HB-FERON", sub: "Iron Sucrose Injection 100 mg/5 ml", img: "assets/products/ampoule/IRON-SUCROSE-100.png" },
      { title: "TEXAKON", sub: "Tranexamic Acid BP 500 mg/5 ml", img: "assets/products/ampoule/TEXAKON-1.png" },
      { title: "VITAKON-D3", sub: "Cholecalciferol IP 300,000 IU/ml", img: "assets/products/ampoule/VITAKON-D3-1.png" },
      { title: "Atropine Sulphate", sub: "Atropine Sulphate BP 1 mg/ml", img: "assets/products/ampoule/ATROPINE-1.png" },
      { title: "AYDOXINE-B6", sub: "Pyridoxine HCl (Vit B6) USP 100 mg/2 ml", img: "assets/products/ampoule/AYDOXINE-1.png" },
      { title: "AYKLO B12", sub: "Diclofenac + Betamethasone + Vit B12", img: "assets/products/ampoule/AYKLO-B12-1.png" },
      { title: "AYKORT-40", sub: "Triamcinolone Acetonide IP 40 mg/ml", img: "assets/products/ampoule/AYKORT-40-1.png" },
      { title: "AYTRON", sub: "Ondansetron Injection USP 2 mg/ml", img: "assets/products/ampoule/AYTRON-1.png" },
      { title: "BETAKON", sub: "Betamethasone Sodium Phosphate", img: "assets/products/ampoule/BETACEN.png" },
      { title: "BROMKON", sub: "Bromhexine HCl Injection 2 mg/ml", img: "assets/products/ampoule/BROMHEXINE.png" },
      { title: "Cimeton", sub: "Cimetidine Injection BP 200 mg/2 ml", img: "assets/products/ampoule/CIMETON-1.png" },
      { title: "CYNOKON-B12", sub: "Cyanocobalamin USP 1 mg/ml", img: "assets/products/ampoule/CYANOCEN-B12.png" },
      { title: "DELMENTON", sub: "Vitamin B12 + Folic Acid + Niacinamide", img: "assets/products/ampoule/DELMENTON-1.png" },
      { title: "Diclofenac + B12 Comb.", sub: "Diclofenac + Betamethasone + Vit B12", img: "assets/products/ampoule/DICLOFENAC-SODIUM-BETAMETHASONE-SODIUM-VITAMIN-B12-INJECTION-1.png" },
      { title: "DOBUKON", sub: "Dobutamine Injection USP 250 mg/5 ml", img: "assets/products/ampoule/DOBUTAMINE.png" },
      { title: "DOLOKON PLUS", sub: "Paracetamol + Lidocaine Injection", img: "assets/products/ampoule/DOLOKON-PLUS-1.png" },
      { title: "Dopamine Hydrochloride", sub: "Dopamine HCl USP 200 mg/5 ml", img: "assets/products/ampoule/DOPAMINE-HYDRO.png" },
      { title: "CHLORKON-10", sub: "Chlorpheniramine Maleate IP 10 mg/ml", img: "assets/products/ampoule/HISTACEN.png" },
      { title: "KETOKON", sub: "Ketorolac Tromethamine 30 mg/ml", img: "assets/products/ampoule/KETOCEN.png" },
      { title: "METROKON", sub: "Metoclopramide Injection BP 5 mg/ml", img: "assets/products/ampoule/METROKON-1.png" },
      { title: "NEFON", sub: "Nefopam Hydrochloride 20 mg/ml", img: "assets/products/ampoule/NEFON-1.png" },
      { title: "AYNEPHRIN", sub: "Phenylephrine HCl BP 10 mg/ml", img: "assets/products/ampoule/PHENYLEPHRINE-50-INJECTION.png" },
      { title: "Phenytoin Sodium", sub: "Phenytoin Sodium USP 250 mg/5 ml", img: "assets/products/ampoule/PHENYTOIN-SODIUM-INJECTION-1.png" },
      { title: "AYVITA-K1", sub: "Phytomenadione (Vit K1) BP 10 mg/ml", img: "assets/products/ampoule/PHYTOMENADIONE-INJECTION.png" },
      { title: "PIROBLEND", sub: "Piroxicam + Paracetamol Injection", img: "assets/products/ampoule/PIROBLEND-1.png" },
      { title: "FUROKON", sub: "Furosemide Injection BP 10 mg/ml", img: "assets/products/ampoule/UROCEN-1.png" },
      { title: "AYVIT-B1, B6, B12", sub: "B-Complex Injection (2 ml Ampoule)", img: "assets/products/ampoule/VITACEN-1.png" },
      { title: "VITAKON-D2", sub: "Ergocalciferol (Vit D2) 600,000 IU", img: "assets/products/ampoule/VITAKON-D2-1.png" }
    ],
    pfs: [
      { title: "Aynox-40", sub: "Enoxaparin Sodium IP 0.4 ml", img: "assets/products/pfs/AYNOX-40.png" },
      { title: "Hylukon", sub: "Sodium Hyaluronate 20 mg/2 ml", img: "assets/products/pfs/HYLUKON.png" },
      { title: "COBAKON-AQ PFS", sub: "Mecobalamin Injection 1500 mcg/ml", img: "assets/products/pfs/COBAKON-AQ-PFS.png" },
      { title: "Ayvisc PFS", sub: "Hydroxypropyl Methylcellulose USP 2%", img: "assets/products/pfs/AYVISC-PFS.png" },
      { title: "Methotrexate PFS", sub: "Methotrexate Injection USP 10 mg/ml", img: "assets/products/pfs/MERHOTREXATE-INJECTION-USP.png" }
    ]
  }
};
