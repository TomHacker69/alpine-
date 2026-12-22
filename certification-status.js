window.PAGES["certification-status"] = {
  title: "Certification status",
  render: function () {
    return `
      <!-- Info Card -->
      <section class="card card-info">
        <h2>Things to know about your certifications</h2>
        <ul>
          <li>
            <strong>You get a badge.</strong> If you'd like to share your certification with your network,
            <a href="#/digital-badges">claim your digital badge on the Credly website</a>.
          </li>
          <li>
            <strong>They're active for 3 years.</strong> Note their expiration date and
            <a href="#/certification-status" data-action="recert-policy">review our recertification policy</a>
            to learn how to keep them active.
          </li>
          <li>
            <strong>They come with benefits.</strong>
            <a href="#/certification-benefits">Visit the Benefits page</a> to access exclusive benefits.
          </li>
        </ul>
        <p>
          <strong>Printed certificates are now available through Certifyd.</strong> Select
          <strong>order certificate</strong> on any active certification card to get a desktop display, wall
          plaque, or linen print, shipped anywhere in the world.
        </p>
      </section>

      <!-- Search / Filter Card -->
      <section class="card filter-card" aria-label="Search and filter certifications">
        <button class="filter-icon-btn" type="button" aria-label="Filter options" title="Filter">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
          </svg>
        </button>

        <div class="search-field">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            id="certSearchInput"
            placeholder="Search"
            aria-label="Search certifications"
          />
        </div>

        <div class="filter-group-select">
          <select id="certGroupFilter" aria-label="Filter by Group">
            <option value="">Filter by Group</option>
          </select>
          <svg class="select-caret" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <polygon points="6,9 18,9 12,15" />
          </svg>
        </div>

        <div class="view-toggle-group" role="group" aria-label="View mode">
          <button
            class="view-toggle-btn"
            type="button"
            id="viewGridBtn"
            title="Grid view"
            aria-label="Grid view"
            aria-pressed="false"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
            </svg>
          </button>
          <span class="view-toggle-divider" aria-hidden="true"></span>
          <button
            class="view-toggle-btn active"
            type="button"
            id="viewListBtn"
            title="List view"
            aria-label="List view"
            aria-pressed="true"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="4" />
              <rect x="3" y="10" width="18" height="4" />
              <rect x="3" y="16" width="18" height="4" />
            </svg>
          </button>
        </div>
      </section>

      <!-- Sort & Pagination Bar -->
      <section class="card sort-bar-card" aria-label="Sort and pagination controls">
        <div class="sort-left">
          <span class="sort-label">SORT BY</span>
          <button class="sort-option" type="button" data-sort="name">Name</button>
          <button class="sort-option" type="button" data-sort="abbr">Name Abbreviation</button>
          <button class="sort-option" type="button" data-sort="group">Group Name</button>
          <button class="sort-option" type="button" data-sort="status">Status</button>
          <button class="sort-option" type="button" data-sort="activeDate">Active Date</button>
          <button class="sort-option" type="button" data-sort="expirationDate">Expiration Date</button>
        </div>

        <div class="sort-right">
          <div class="items-per-page">
            <span>Items per page:</span>
            <div class="items-per-page-select">
              <select id="itemsPerPageSelect" aria-label="Items per page">
                <option value="10">10</option>
                <option value="25" selected>25</option>
                <option value="50">50</option>
                <option value="100">100</option>
              </select>
              <svg class="select-caret" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <polygon points="6,9 18,9 12,15" />
              </svg>
            </div>
          </div>

          <span id="paginationRange">1–0 / 0</span>

          <div class="pagination-controls" aria-label="Pagination">
            <button class="page-btn" type="button" disabled aria-label="First page">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="6" y1="5" x2="6" y2="19" />
                <polyline points="17 6 11 12 17 18" />
              </svg>
            </button>
            <button class="page-btn" type="button" disabled aria-label="Previous page">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="15 6 9 12 15 18" />
              </svg>
            </button>
            <button class="page-btn" type="button" disabled aria-label="Next page">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="9 6 15 12 9 18" />
              </svg>
            </button>
            <button class="page-btn" type="button" disabled aria-label="Last page">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="7 6 13 12 7 18" />
                <line x1="18" y1="5" x2="18" y2="19" />
              </svg>
            </button>
          </div>
        </div>
      </section>
    `;
  },
  onMount: function (container) {
    const gridBtn = container.querySelector("#viewGridBtn");
    const listBtn = container.querySelector("#viewListBtn");

    function setView(mode) {
      const isGrid = mode === "grid";
      gridBtn.classList.toggle("active", isGrid);
      gridBtn.setAttribute("aria-pressed", String(isGrid));
      listBtn.classList.toggle("active", !isGrid);
      listBtn.setAttribute("aria-pressed", String(!isGrid));
    }

    gridBtn.addEventListener("click", () => setView("grid"));
    listBtn.addEventListener("click", () => setView("list"));

    container.querySelectorAll(".sort-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        container.querySelectorAll(".sort-option").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });

    const recertLink = container.querySelector('[data-action="recert-policy"]');
    if (recertLink) {
      recertLink.addEventListener("click", (e) => {
        e.preventDefault();
      });
    }
  }
};
