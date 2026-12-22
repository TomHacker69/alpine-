(function () {
  const NAV_SECTIONS = [
    {
      id: "home",
      label: "HOME",
      items: [
        { slug: "dashboard", label: "Dashboard" }
      ]
    },
    {
      id: "profile",
      label: "PROFILE",
      items: [
        { slug: "account", label: "Account" },
        { slug: "address", label: "Address" },
        { slug: "email-preferences", label: "Email preferences" },
        { slug: "profile-questions", label: "Profile questions" },
        { slug: "request-merge", label: "Request Merge" }
      ]
    },
    {
      id: "exam-registration",
      label: "EXAM REGISTRATION",
      items: [
        { slug: "schedule-exam", label: "Schedule an exam" },
        { slug: "exam-accommodations", label: "Exam accommodations" }
      ]
    },
    {
      id: "exam-history",
      label: "EXAM HISTORY",
      items: [
        { slug: "exam-history", label: "Exam history" },
        { slug: "teen-testing-policy", label: "Teen testing policy" },
        { slug: "training", label: "Training" },
        { slug: "microcredentials", label: "Microcredentials" }
      ]
    },
    {
      id: "certifications",
      label: "CERTIFICATIONS",
      items: [
        { slug: "certification-status", label: "Certification status" },
        { slug: "agreement", label: "Agreement" }
      ]
    },
    {
      id: "benefits",
      label: "BENEFITS",
      items: [
        { slug: "certification-benefits", label: "Certification benefits" }
      ]
    },
    {
      id: "digital-badges",
      label: "DIGITAL BADGES",
      items: [
        { slug: "digital-badges", label: "Digital badges" }
      ]
    }
  ];

  const DEFAULT_SLUG = "certification-status";

  const sidebarEl = document.getElementById("sidebar");
  const mainWrapperEl = document.getElementById("mainWrapper");
  const sidebarNavEl = document.getElementById("sidebarNav");
  const pageTitleEl = document.getElementById("pageTitle");
  const contentAreaEl = document.getElementById("contentArea");
  const menuToggleBtn = document.getElementById("menuToggle");
  const userMenuBtn = document.getElementById("userMenuBtn");
  const userDropdownEl = document.getElementById("userDropdown");
  const signOutBtn = document.getElementById("signOutBtn");

  // Shared helper for placeholder pages
  window.renderPlaceholderPage = function (sectionLabel, title, description) {
    return `
      <section class="card placeholder-card">
        <p class="placeholder-eyebrow">${sectionLabel}</p>
        <h2 class="placeholder-title">${title}</h2>
        <p class="placeholder-text">
          ${description || "This page shell is ready. Share the content or screenshot for this page and it will be built out to match."}
        </p>
      </section>
    `;
  };

  function getChevronSvg() {
    return `
      <svg class="nav-group-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="18 15 12 9 6 15" />
      </svg>
    `;
  }

  function getExternalSvg() {
    return `
      <svg class="external-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        <polyline points="15 3 21 3 21 9" />
        <line x1="10" y1="14" x2="21" y2="3" />
      </svg>
    `;
  }

  function buildSidebar() {
    const groupsHtml = NAV_SECTIONS.map((section) => {
      const itemsHtml = section.items
        .map(
          (item) => `
            <a class="nav-item" href="#/${item.slug}" data-slug="${item.slug}">
              ${item.label}
            </a>
          `
        )
        .join("");

      return `
        <div class="nav-group" data-group="${section.id}">
          <button
            class="nav-group-header${section.tinted ? " tinted" : ""}"
            type="button"
            aria-expanded="true"
          >
            <span>${section.label}</span>
            ${getChevronSvg()}
          </button>
          <div class="nav-group-items">
            ${itemsHtml}
          </div>
        </div>
      `;
    }).join("");

    const supportHtml = `
      <a class="nav-support-link" href="https://skillbuilder.aws/support" target="_blank" rel="noopener noreferrer">
        <span>SUPPORT AND FAQS</span>
        ${getExternalSvg()}
      </a>
    `;

    sidebarNavEl.innerHTML = groupsHtml + supportHtml;

    // Collapsible accordion toggles
    sidebarNavEl.querySelectorAll(".nav-group-header").forEach((btn) => {
      btn.addEventListener("click", () => {
        const group = btn.closest(".nav-group");
        const isCollapsed = group.classList.toggle("is-collapsed");
        btn.setAttribute("aria-expanded", String(!isCollapsed));
      });
    });

    // Close mobile sidebar on link click
    sidebarNavEl.querySelectorAll(".nav-item").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth <= 900) {
          sidebarEl.classList.remove("mobile-open");
        }
      });
    });
  }

  function getSlugFromHash() {
    const raw = window.location.hash.replace(/^#\/?/, "").trim();
    if (!raw || !window.PAGES[raw]) {
      return DEFAULT_SLUG;
    }
    return raw;
  }

  function renderRoute() {
    const slug = getSlugFromHash();
    const page = window.PAGES[slug];

    if (!page) return;

    // Update title
    pageTitleEl.textContent = page.title;
    document.title = `${page.title} | AWS Certification`;

    // Update active sidebar link
    sidebarNavEl.querySelectorAll(".nav-item").forEach((link) => {
      const isActive = link.dataset.slug === slug;
      link.classList.toggle("active", isActive);

      if (isActive) {
        const group = link.closest(".nav-group");
        if (group && group.classList.contains("is-collapsed")) {
          group.classList.remove("is-collapsed");
          const btn = group.querySelector(".nav-group-header");
          if (btn) btn.setAttribute("aria-expanded", "true");
        }
      }
    });

    // Render page HTML
    contentAreaEl.innerHTML = page.render();

    // Run optional page lifecycle hook
    if (typeof page.onMount === "function") {
      page.onMount(contentAreaEl);
    }

    // Close user dropdown on navigation
    userDropdownEl.classList.remove("open");
    userMenuBtn.setAttribute("aria-expanded", "false");
  }

  // Sidebar toggle button
  menuToggleBtn.addEventListener("click", () => {
    if (window.innerWidth <= 900) {
      sidebarEl.classList.toggle("mobile-open");
    } else {
      const isCollapsed = sidebarEl.classList.toggle("collapsed");
      mainWrapperEl.classList.toggle("expanded", isCollapsed);
      menuToggleBtn.setAttribute("aria-expanded", String(!isCollapsed));
    }
  });

  // User dropdown toggle
  userMenuBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = userDropdownEl.classList.toggle("open");
    userMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", () => {
    userDropdownEl.classList.remove("open");
    userMenuBtn.setAttribute("aria-expanded", "false");
  });

  userDropdownEl.addEventListener("click", (event) => {
    event.stopPropagation();
  });

  signOutBtn.addEventListener("click", () => {
    userDropdownEl.classList.remove("open");
    userMenuBtn.setAttribute("aria-expanded", "false");
    alert("Signed out (demo placeholder).");
  });

  window.addEventListener("hashchange", renderRoute);

  // Initialize
  buildSidebar();
  if (!window.location.hash) {
    window.location.hash = `#/${DEFAULT_SLUG}`;
  }
  renderRoute();
})();
