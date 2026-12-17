// Shared Sticky Floating Header, Home Icon, Mobile Frosted Menu, Animations & Footer

(function () {
  const NAV_ITEMS = [
    {
      href: null,
      label: "About",
      children: [
        { href: "about-story.html", title: "Aykon Group Story" },
        { href: "about-vision.html", title: "Vision, Mission & Values" },
        { href: "about-journey.html", title: "Our Journey & Milestones" },
        { href: "about-global.html", title: "Global Presence & Export Infrastructure" }
      ]
    },
    {
      href: "products.html",
      label: "Products",
      children: [
        { href: "products-ampoule.html", title: "AMPOULE" },
        { href: "products-pfs.html", title: "PFS – Pre-Filled Syringes" }
      ]
    },
    { href: "infrastructure.html", label: "Infrastructure" },
    { href: "management.html", label: "Management" },
    { href: "insights.html", label: "Insights" },
    { href: "careers.html", label: "Careers" }
  ];

  const HOME_ICON_SVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/></svg>`;

  function currentPage() {
    const file = window.location.pathname.split("/").pop();
    return file || "index.html";
  }

  function isAboutPage(file) {
    return file === "about.html" || file === "about-story.html" || file === "about-vision.html" || file === "about-journey.html" || file === "about-global.html";
  }

  function isProductPage(file) {
    return file === "products.html" || file === "products-ampoule.html" || file === "products-pfs.html";
  }

  function isInsightPage(file) {
    return file === "insights.html" || file.indexOf("blog-") === 0 || file.indexOf("exhibition-") === 0;
  }

  function renderHeader() {
    const mount = document.getElementById("siteHeaderMount");
    if (!mount) return;
    const active = currentPage();

    const navItemsHtml = NAV_ITEMS.map(item => {
      const isActive = item.href === active
        || (item.label === "About" && isAboutPage(active))
        || (item.href === "products.html" && isProductPage(active))
        || (item.href === "insights.html" && isInsightPage(active));
      if (item.children) {
        const trigger = item.href
          ? `<a href="${item.href}" class="${isActive ? "active" : ""}">${item.label} &#9662;</a>`
          : `<a href="javascript:void(0)" role="button" aria-haspopup="true" class="nav-parent-nonlink ${isActive ? "active" : ""}" onclick="event.preventDefault();">${item.label} &#9662;</a>`;
        return `
          <li class="nav-item">
            ${trigger}
            <div class="nav-sub">
              ${item.children.map(c => `<a href="${c.href}" class="${c.href === active ? "active" : ""}"><strong>${c.title}</strong></a>`).join("")}
            </div>
          </li>
        `;
      }
      return `<li class="nav-item"><a href="${item.href}" class="${isActive ? "active" : ""}">${item.label}</a></li>`;
    }).join("");

    mount.outerHTML = `
      <header class="site-header" id="siteHeader">
        <div class="container">
          <div class="nav-pill-shell">
            <a href="index.html" class="brand-wrap" aria-label="Aykon Biosciences Home">
              <img src="assets/brand/aykon-new-logo.png" alt="Aykon Biosciences Pvt. Ltd. — Accurate. Aseptic. Assured." />
            </a>

            <nav aria-label="Primary Navigation">
              <ul class="nav-track">
                <li class="nav-item">
                  <a href="index.html" class="home-icon-link ${active === "index.html" ? "active" : ""}" aria-label="Home" title="Home">
                    ${HOME_ICON_SVG}
                  </a>
                </li>
                ${navItemsHtml}
              </ul>
            </nav>

            <a href="contact.html" class="nav-cta-pill">Contact Us</a>

            <button type="button" class="mobile-menu-btn" id="menuBtn" aria-label="Open Navigation Menu" aria-expanded="false">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
            </button>
          </div>
        </div>
      </header>

      <!-- Full-Screen Frosted Mobile Menu (Matching Reference) -->
      <div class="mobile-overlay" id="mobileOverlay" aria-hidden="true">
        <div class="mobile-overlay-logo">
          <img src="assets/brand/aykon-new-logo.png" alt="Aykon Biosciences Pvt. Ltd." />
        </div>
        <nav class="mobile-overlay-nav" aria-label="Mobile Navigation">
          <a href="index.html" class="home-mobile-icon ${active === "index.html" ? "active" : ""}" aria-label="Home">${HOME_ICON_SVG}</a>
          <button type="button" class="mobile-sub-toggle ${isAboutPage(active) ? "active" : ""}" id="mobileAboutToggle" aria-expanded="${isAboutPage(active) ? "true" : "false"}">About &#9662;</button>
          <div class="mobile-sub-links ${isAboutPage(active) ? "open" : ""}" id="mobileAboutLinks">
            <a href="about-story.html" class="${active === "about-story.html" ? "active" : ""}">Aykon Group Story</a>
            <a href="about-vision.html" class="${active === "about-vision.html" ? "active" : ""}">Vision, Mission &amp; Values</a>
            <a href="about-journey.html" class="${active === "about-journey.html" ? "active" : ""}">Our Journey &amp; Milestones</a>
            <a href="about-global.html" class="${active === "about-global.html" ? "active" : ""}">Global Presence &amp; Export Infrastructure</a>
          </div>
          <div class="mobile-sub-split ${isProductPage(active) ? "active" : ""}">
            <a href="products.html" class="mobile-sub-link ${active === "products.html" ? "active" : ""}">Products</a>
            <button type="button" class="mobile-sub-arrow" id="mobileProductsToggle" aria-label="Toggle Products Submenu" aria-expanded="${isProductPage(active) ? "true" : "false"}">&#9662;</button>
          </div>
          <div class="mobile-sub-links ${isProductPage(active) ? "open" : ""}" id="mobileProductsLinks">
            <a href="products-ampoule.html" class="${active === "products-ampoule.html" ? "active" : ""}">AMPOULE</a>
            <a href="products-pfs.html" class="${active === "products-pfs.html" ? "active" : ""}">PFS – Pre-Filled Syringes</a>
          </div>
          <a href="infrastructure.html" class="${active === "infrastructure.html" ? "active" : ""}">Infrastructure</a>
          <a href="management.html" class="${active === "management.html" ? "active" : ""}">Management</a>
          <a href="insights.html" class="${active === "insights.html" ? "active" : ""}">Insights</a>
          <a href="careers.html" class="${active === "careers.html" ? "active" : ""}">Careers</a>
          <a href="contact.html" class="${active === "contact.html" ? "active" : ""}">Contact Us</a>
        </nav>
        <button type="button" class="mobile-close-btn" id="mobileCloseBtn" aria-label="Close Menu">&times;</button>
      </div>
    `;

    const menuBtn = document.getElementById("menuBtn");
    const overlay = document.getElementById("mobileOverlay");
    const closeBtn = document.getElementById("mobileCloseBtn");

    function closeMobileOverlay() {
      overlay.classList.remove("open");
      overlay.setAttribute("aria-hidden", "true");
      menuBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }

    menuBtn.addEventListener("click", () => {
      overlay.classList.add("open");
      overlay.setAttribute("aria-hidden", "false");
      menuBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    });

    closeBtn.addEventListener("click", closeMobileOverlay);
    [
      ["mobileAboutToggle", "mobileAboutLinks"],
      ["mobileProductsToggle", "mobileProductsLinks"]
    ].forEach(([toggleId, linksId]) => {
      const toggle = document.getElementById(toggleId);
      const links = document.getElementById(linksId);
      if (toggle && links) {
        toggle.addEventListener("click", () => {
          const isOpen = links.classList.toggle("open");
          toggle.setAttribute("aria-expanded", String(isOpen));
        });
      }
    });
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeMobileOverlay();
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && overlay.classList.contains("open")) closeMobileOverlay();
    });
  }

  function renderFooter() {
    const mount = document.getElementById("siteFooterMount");
    if (!mount) return;
    const c = window.AYKON_DATA.company;

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="index.html" class="footer-logo-box" aria-label="Aykon Biosciences Home">
                <img src="assets/brand/aykon-new-logo.png" alt="Aykon Biosciences Pvt. Ltd." />
              </a>
              <p style="margin:0; max-width:320px; line-height:1.65;">
                WHO-GMP &amp; GLP certified sterile pharmaceutical manufacturer specializing in Small Volume Parenteral (SVP) Ampoules and Pre-Filled Syringes.
              </p>
              <span class="footer-cert-pill">WHO-GMP &bull; GLP &bull; FDA Form-28 Certified</span>
              <div class="footer-social">
                <a href="${c.social.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                </a>
                <a href="${c.social.youtube}" target="_blank" rel="noopener" aria-label="YouTube">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3v6Z"/></svg>
                </a>
                <a href="${c.social.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                </a>
                <a href="mailto:${c.emails.general}" aria-label="Email">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                </a>
              </div>
            </div>

            <div>
              <h5>Company</h5>
              <ul class="footer-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="about-story.html">Aykon Group Story</a></li>
                <li><a href="about-vision.html">Vision, Mission &amp; Values</a></li>
                <li><a href="about-journey.html">Journey &amp; Milestones</a></li>
                <li><a href="about-global.html">Global Presence</a></li>
                <li><a href="infrastructure.html">Infrastructure</a></li>
                <li><a href="management.html">Management</a></li>
              </ul>
            </div>

            <div>
              <h5>Products &amp; Resources</h5>
              <ul class="footer-links">
                <li><a href="products.html">Products Overview</a></li>
                <li><a href="products-ampoule.html">AMPOULE Injectables</a></li>
                <li><a href="products-pfs.html">PFS &ndash; Pre-Filled Syringes</a></li>
                <li><a href="insights.html#events">CPHI 2025 &amp; Insights</a></li>
                <li><a href="careers.html">Careers</a></li>
                <li><a href="contact.html">Contact &amp; FAQs</a></li>
                <li><a href="assets/pdfs/Aykon-Brochure.pdf" target="_blank" rel="noopener">Company Brochure (PDF)</a></li>
              </ul>
            </div>

            <div>
              <h5>Corporate &amp; Plant Desk</h5>
              <ul class="footer-contact-list">
                <li class="footer-contact-item">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  <div>
                    <a href="mailto:${c.emails.general}">${c.emails.general}</a><br />
                    <a href="mailto:${c.emails.exports}">${c.emails.exports}</a>
                  </div>
                </li>
                <li class="footer-contact-item">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  <a href="tel:+919978642229">${c.phones.nisarg}</a>
                </li>
                <li class="footer-contact-item">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                  <div>
                    <span>Survey No. 86/1/2/3, Village Sarali, Tal. Kathlal, Dist. Kheda, Gujarat &ndash; 387630</span><br />
                    <a href="${c.plantMap}" target="_blank" rel="noopener" style="font-size:13.5px; color:#F2A236; font-weight:600;">View Plant Location &rarr;</a>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <div class="footer-bottom-left">
              <span class="footer-copy-line">&copy; 2026 Aykon Biosciences Pvt. Ltd. All rights reserved.</span>
              <span class="footer-sep" aria-hidden="true">|</span>
              <span class="footer-credit-line">Design &amp; Developed by <a href="https://delviix.com/" target="_blank" rel="noopener noreferrer" class="footer-credit-link">Delviix</a></span>
            </div>
            <span class="footer-tagline-badge">Accurate. Aseptic. Assured.</span>
          </div>
        </div>
      </footer>

      <div class="modal-backdrop" id="aykonModal" onclick="if(event.target===this) window.aykonCloseModal()">
        <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="aykonModalTitle">
          <div class="modal-top">
            <h4 id="aykonModalTitle" style="font-size:20px;">Preview</h4>
            <button type="button" class="circle-btn" onclick="window.aykonCloseModal()" aria-label="Close">&times;</button>
          </div>
          <div id="aykonModalBody"></div>
        </div>
      </div>

      <div class="modal-backdrop" id="productInquiryModal" onclick="if(event.target===this) window.aykonCloseProductInquiry()">
        <div class="partner-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="prodInqModalTitle">
          <div class="partner-modal-header">
            <h3 id="prodInqModalTitle">Product <span class="text-accent">Inquiry</span></h3>
            <button type="button" class="partner-modal-close" onclick="window.aykonCloseProductInquiry()" aria-label="Close modal">&times;</button>
          </div>
          <div class="product-inquiry-tag" id="prodInqSummary"></div>
          <form id="prodInqForm" onsubmit="window.aykonHandleProductInquiry(event)">
            <div class="sr-only" aria-hidden="true">
              <label for="pi_hp">Leave blank</label>
              <input type="text" id="pi_hp" tabindex="-1" autocomplete="off" />
            </div>
            <div class="z-form-grid">
              <input type="text" id="piName" class="z-input" placeholder="Full Name *" required />
              <input type="text" id="piCompany" class="z-input" placeholder="Company Name *" required />
              <input type="email" id="piEmail" class="z-input" placeholder="Work Email *" required />
              <input type="tel" id="piPhone" class="z-input" placeholder="Phone / WhatsApp *" required />
              <input type="text" id="piCountry" class="z-input" placeholder="Target Country / Market" />
              <select id="piOrderType" class="z-input" required>
                <option value="" disabled selected>Inquiry Scope *</option>
                <option value="Export Registration & Supply">Export Registration &amp; Supply</option>
                <option value="Third-Party Manufacturing">Third-Party Manufacturing</option>
                <option value="Loan-License Production">Loan-License Production</option>
                <option value="Tender & Bulk Order">Tender &amp; Bulk Order</option>
              </select>
              <textarea id="piNotes" class="z-input full" rows="3" placeholder="Required Batch Quantity, Pharmacopoeia &amp; Dossier Details *" required></textarea>
            </div>
            <button type="submit" class="pill-btn pill-btn-grad" style="width:100%; justify-content:center; margin-top:18px;">Send Product Inquiry &rarr;</button>
            <div class="alert-ok" id="prodInqStatus"></div>
          </form>
        </div>
      </div>
    `;
  }

  function initAnimations() {
    window.addEventListener("scroll", () => {
      const hdr = document.getElementById("siteHeader");
      if (hdr) hdr.classList.toggle("scrolled", window.scrollY > 14);
    });

    // Site-wide Zaitory-style vertical text roll + gliding arrow hover animation on all buttons
    document.querySelectorAll(".pill-btn, .nav-cta-pill").forEach((btn) => {
      if (btn.dataset.rollInit || btn.querySelector("svg") || btn.children.length > 0) return;
      const raw = btn.textContent.trim();
      if (!raw) return;
      btn.dataset.rollInit = "1";

      const arrowMatch = raw.match(/^(.*?)\s*([→←↓↗])$/);
      const mainLabel = arrowMatch ? arrowMatch[1].trim() : raw;
      const arrowGlyph = arrowMatch ? arrowMatch[2] : "";

      const mask = document.createElement("span");
      mask.className = "btn-roll-mask";
      const track = document.createElement("span");
      track.className = "btn-roll-track";
      const t1 = document.createElement("span");
      t1.className = "btn-roll-text";
      t1.textContent = mainLabel;
      const t2 = document.createElement("span");
      t2.className = "btn-roll-text";
      t2.setAttribute("aria-hidden", "true");
      t2.textContent = mainLabel;
      track.append(t1, t2);
      mask.appendChild(track);
      btn.textContent = "";
      btn.appendChild(mask);

      if (arrowGlyph) {
        const arr = document.createElement("span");
        arr.className = "btn-arrow";
        arr.setAttribute("aria-hidden", "true");
        arr.textContent = arrowGlyph;
        btn.appendChild(arr);
      }
    });

    const targets = document.querySelectorAll(
      "main section, .bento-col, .bento-3d-card, .metrics-pro-card, .b2b-export-panel, .cert-deck, .quality-stage-item, .feature-pill-tag, .quality-leaf-pair, .partner-laurel-inner, .service-photo-card, .tint-card, .tint-card-red, .outline-card, .category-showcase-card, .blog-z-card, .faq-z-item, .process-step, .highlight-carousel, .video-banner, .cta-photo-banner, .highlight-white-card, .vision-white-card, .division-arch-card, .value-tile, .approach-leaf-card, .export-pillar-card, .infra-kpi-card, .infra-zone-tile, .infra-gallery-card, .director-card, .packshot-card"
    );
    targets.forEach((el, idx) => {
      if (el.closest(".hero-banner-card") || el.closest(".page-hero-card") || el.querySelector(".hero-banner-card") || el.querySelector(".page-hero-card")) return;
      el.classList.add("anim-reveal");
      el.style.transitionDelay = `${(idx % 4) * 55}ms`;
    });

    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".anim-reveal").forEach(el => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });

    document.querySelectorAll(".anim-reveal").forEach(el => observer.observe(el));
  }

  window.aykonOpenImageModal = function (title, src) {
    document.getElementById("aykonModalTitle").textContent = title;
    document.getElementById("aykonModalBody").innerHTML =
      `<img src="${src}" alt="${title}" style="width:100%; max-height:68vh; object-fit:contain; padding:28px; border-radius:14px; background:var(--color-section); filter:drop-shadow(0 12px 24px rgba(33,33,32,0.14));" />`;
    document.getElementById("aykonModal").classList.add("open");
  };

  window.aykonRenderPackshotsGrid = function (containerId, categoryKey, opts) {
    const el = document.getElementById(containerId);
    const items = window.AYKON_DATA?.packshots?.[categoryKey] || [];
    if (!el) return;
    const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
    let expanded = opts?.expanded || false;
    const btn = opts?.toggleBtnId ? document.getElementById(opts.toggleBtnId) : null;

    function getCurrentLimit() {
      const isMobile = window.innerWidth <= 680;
      const chosen = isMobile && opts?.mobileLimit ? opts.mobileLimit : opts?.limit;
      return chosen && chosen > 0 && items.length > chosen ? chosen : items.length;
    }

    function syncButton(limit) {
      if (!btn) return;
      if (items.length > limit) {
        btn.style.display = "inline-flex";
        btn.innerHTML = expanded ? "Show Less &uarr;" : "View More Packshots &darr;";
      } else {
        btn.style.display = "none";
      }
    }

    function draw() {
      const limit = getCurrentLimit();
      const visible = expanded ? items : items.slice(0, limit);
      el.innerHTML = visible.map(item => `
        <article class="packshot-card" tabindex="0" role="button" data-title="${esc(item.title + ' — ' + item.sub)}" data-src="${esc(item.img)}">
          <div class="packshot-stage">
            <img src="${esc(item.img)}" alt="${esc(item.title)}" loading="lazy" />
          </div>
          <h5>${item.title}</h5>
          <span>${item.sub}</span>
        </article>
      `).join("");
      syncButton(limit);
    }
    draw();

    if (btn) {
      btn.onclick = () => {
        expanded = !expanded;
        draw();
      };
    }

    let lastMobile = window.innerWidth <= 680;
    window.addEventListener("resize", () => {
      const nowMobile = window.innerWidth <= 680;
      if (nowMobile !== lastMobile) {
        lastMobile = nowMobile;
        if (!expanded) draw();
      }
    }, { passive: true });

    if (!el.dataset.packInit) {
      el.dataset.packInit = "1";
      el.addEventListener("click", (e) => {
        const card = e.target.closest(".packshot-card");
        if (card) window.aykonOpenImageModal(card.dataset.title, card.dataset.src);
      });
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          const card = e.target.closest(".packshot-card");
          if (card) {
            e.preventDefault();
            window.aykonOpenImageModal(card.dataset.title, card.dataset.src);
          }
        }
      });
    }
  };

  function initCustomCursor() {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (document.querySelector(".aykon-cursor-dot")) return;

    const dot = document.createElement("div");
    dot.className = "aykon-cursor-dot";
    const ring = document.createElement("div");
    ring.className = "aykon-cursor-ring";
    document.body.append(ring, dot);

    let mx = -100, my = -100, rx = -100, ry = -100, started = false, rafId = 0;

    function animate() {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      if (Math.abs(mx - rx) > 0.25 || Math.abs(my - ry) > 0.25) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = 0;
      }
    }

    document.addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      if (!started) {
        started = true;
        rx = mx;
        ry = my;
        ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      }
      dot.classList.add("is-visible");
      ring.classList.add("is-visible");
      if (!rafId) rafId = requestAnimationFrame(animate);

      const t = e.target;
      const isText = t && t.closest("input, textarea, select");
      const isHover = !isText && t && t.closest("a, button, [role='button'], .packshot-card, .cert-logo-card, .infra-gallery-card, .service-photo-card, .blog-z-card, .map-country-chip");
      dot.classList.toggle("is-hover", Boolean(isHover));
      ring.classList.toggle("is-hover", Boolean(isHover));
      dot.classList.toggle("is-text", Boolean(isText));
      ring.classList.toggle("is-text", Boolean(isText));
    }, { passive: true });

    document.addEventListener("mousedown", () => ring.classList.add("is-down"));
    document.addEventListener("mouseup", () => ring.classList.remove("is-down"));
    document.addEventListener("mouseleave", () => {
      dot.classList.remove("is-visible");
      ring.classList.remove("is-visible");
    });
  }

  window.aykonOpenVideoModal = function () {
    const previewVid = document.getElementById("processPreviewVideo");
    if (previewVid) previewVid.pause();

    document.getElementById("aykonModalTitle").textContent = "Aykon Biosciences — Kathlal Facility Walkthrough";
    document.getElementById("aykonModalBody").innerHTML =
      `<video id="aykonWalkthroughVideo" controls autoplay playsinline preload="metadata" poster="assets/videos/kathlal-facility-poster.jpg" style="width:100%; max-height:74vh; aspect-ratio:16/9; display:block; border-radius:12px; background:#141414; outline:none;">
        <source src="assets/videos/kathlal-facility-walkthrough.mp4" type="video/mp4" />
      </video>`;
    document.getElementById("aykonModal").classList.add("open");
    document.body.style.overflow = "hidden";

    const walkthroughVid = document.getElementById("aykonWalkthroughVideo");
    if (walkthroughVid) walkthroughVid.play().catch(() => {});
  };

  window.aykonCloseModal = function () {
    const modal = document.getElementById("aykonModal");
    if (!modal) return;
    const activeVideo = document.getElementById("aykonWalkthroughVideo");
    if (activeVideo) {
      activeVideo.pause();
      activeVideo.currentTime = 0;
    }
    modal.classList.remove("open");
    document.getElementById("aykonModalBody").innerHTML = "";
    document.body.style.overflow = "";

    const previewVid = document.getElementById("processPreviewVideo");
    if (previewVid) previewVid.play().catch(() => {});
  };

  window.aykonRenderBlogCards = function (containerId, blogs) {
    const el = document.getElementById(containerId);
    if (!el || !Array.isArray(blogs)) return;
    el.innerHTML = blogs.map(b => `
      <article class="blog-z-card" onclick="window.location.href='${b.url}'">
        <div class="blog-thumb">
          <img src="${b.img}" alt="${b.title}" />
          <span class="blog-thumb-badge">${b.category}</span>
        </div>
        <div class="blog-card-body">
          <div class="blog-card-meta">
            <span>${b.date}</span>
            <span>&bull;</span>
            <span>${b.readTime || "6 min read"}</span>
          </div>
          <h5><a href="${b.url}" onclick="event.stopPropagation();">${b.title}</a></h5>
          <p class="blog-card-excerpt">${b.excerpt}</p>
          <div class="blog-card-footer">
            <div class="blog-author-mini">
              <span class="author-badge">AB</span>
              <span>Aykon Lab</span>
            </div>
            <a href="${b.url}" class="blog-read-more" onclick="event.stopPropagation();">Read Article &rarr;</a>
          </div>
        </div>
      </article>
    `).join("");
  };

  window.aykonOpenProductInquiry = function (name, specs, customHeading) {
    const modal = document.getElementById("productInquiryModal");
    if (!modal) return;
    const titleEl = document.getElementById("prodInqModalTitle");
    const summary = document.getElementById("prodInqSummary");
    const notes = document.getElementById("piNotes");
    const status = document.getElementById("prodInqStatus");
    if (titleEl) {
      titleEl.innerHTML = customHeading
        ? `${customHeading} <span class="text-accent">Inquiry</span>`
        : `Product <span class="text-accent">Inquiry</span>`;
    }
    if (summary) {
      const label = customHeading ? "Inquiry Topic:" : "Selected Formulation:";
      summary.innerHTML = `<strong>${label}</strong> <span>${name}${specs ? " &mdash; " + specs : ""}</span>`;
    }
    if (notes) {
      notes.value = `Inquiry regarding: ${name}${specs ? " (" + specs + ")" : ""}`;
    }
    if (status) {
      status.classList.remove("show");
      status.textContent = "";
    }
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    const first = document.getElementById("piName");
    if (first) setTimeout(() => first.focus(), 60);
  };

  window.aykonCloseProductInquiry = function () {
    const modal = document.getElementById("productInquiryModal");
    if (!modal) return;
    modal.classList.remove("open");
    document.body.style.overflow = "";
  };

  window.aykonHandleProductInquiry = function (e) {
    e.preventDefault();
    if (document.getElementById("pi_hp")?.value) return;
    const name = document.getElementById("piName").value.trim();
    const company = document.getElementById("piCompany").value.trim();
    const scope = document.getElementById("piOrderType").value;
    const status = document.getElementById("prodInqStatus");
    if (!status) return;
    status.textContent = `Thank you, ${name} (${company}). Your ${scope} request has been routed to our Export & Regulatory desk (exports@aykon.in).`;
    status.classList.add("show");
    e.target.reset();
    setTimeout(() => {
      window.aykonCloseProductInquiry();
    }, 2600);
  };

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      window.aykonCloseModal();
      window.aykonCloseProductInquiry();
    }
  });

  function initSmoothScroll() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches && !window.matchMedia("(hover: hover)").matches) return;

    document.documentElement.style.scrollBehavior = "auto";
    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId = 0;

    function maxScroll() {
      return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    }

    function step() {
      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.45) {
        currentY = targetY;
        window.scrollTo(0, currentY);
        rafId = 0;
        return;
      }
      currentY += diff * 0.085;
      window.scrollTo(0, currentY);
      rafId = requestAnimationFrame(step);
    }

    function kick() {
      if (!rafId) rafId = requestAnimationFrame(step);
    }

    window.addEventListener("wheel", (e) => {
      if (e.ctrlKey || document.body.style.overflow === "hidden") return;
      // Allow native scroll inside open modals or nested scrollable containers
      let el = e.target;
      while (el && el !== document.documentElement && el !== document.body) {
        const st = getComputedStyle(el);
        const canY = (st.overflowY === "auto" || st.overflowY === "scroll") && el.scrollHeight > el.clientHeight + 2;
        if (canY) return;
        el = el.parentElement;
      }
      if (e.target.closest(".modal-backdrop.open")) return;

      e.preventDefault();
      if (!rafId) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
      let dy = e.deltaY;
      if (e.deltaMode === 1) dy *= 36;
      else if (e.deltaMode === 2) dy *= window.innerHeight * 0.85;
      targetY = Math.max(0, Math.min(maxScroll(), targetY + dy));
      kick();
    }, { passive: false });

    window.addEventListener("scroll", () => {
      if (!rafId) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    }, { passive: true });

    window.addEventListener("resize", () => {
      targetY = Math.min(targetY, maxScroll());
    }, { passive: true });

    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const hash = a.getAttribute("href");
      if (!hash || hash === "#") return;
      const targetEl = document.querySelector(hash);
      if (!targetEl) return;
      e.preventDefault();
      const top = Math.max(0, Math.min(maxScroll(), targetEl.getBoundingClientRect().top + window.scrollY - 92));
      currentY = window.scrollY;
      targetY = top;
      history.replaceState(null, "", hash);
      kick();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    initCustomCursor();
    initSmoothScroll();
    // Run after page scripts finish dynamic DOM injection
    setTimeout(initAnimations, 30);
  });
})();
