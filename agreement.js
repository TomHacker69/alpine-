window.PAGES["agreement"] = {
  title: "AWS Certification Program Agreement",
  render: function () {
    return `
      <!-- Top Agreement Action Banner Card -->
      <section class="action-banner-card">
        <div class="action-banner-title">AWS Certification Program Agreement</div>
        <div class="action-banner-strip" style="justify-content: flex-end;">
          <button type="button" class="btn-white" data-action="latest">VIEW LATEST AGREEMENT</button>
        </div>
        <div class="action-banner-footer">
          You've already signed the latest agreement.
        </div>
      </section>

      <!-- Search Card -->
      <section class="card filter-card" aria-label="Search agreements">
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
          <input type="text" placeholder="Search" aria-label="Search agreements" />
        </div>

        <div class="view-toggle-group" role="group" aria-label="View mode">
          <button class="view-toggle-btn active" type="button" id="agrViewGridBtn" title="Grid view" aria-label="Grid view">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
            </svg>
          </button>
          <span class="view-toggle-divider" aria-hidden="true"></span>
          <button class="view-toggle-btn" type="button" id="agrViewListBtn" title="List view" aria-label="List view">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="4" />
              <rect x="3" y="10" width="18" height="4" />
              <rect x="3" y="16" width="18" height="4" />
            </svg>
          </button>
        </div>
      </section>

      <!-- Sort & Pagination Bar -->
      <section class="card sort-bar-card">
        <div class="sort-left">
          <span class="sort-label">SORT BY</span>
          <button class="sort-option" type="button">Type</button>
          <button class="sort-option" type="button">Name</button>
          <button class="sort-option" type="button">Active Date</button>
          <button class="sort-option" type="button">Expiration Date</button>
        </div>

        <div class="sort-right">
          <div class="items-per-page">
            <span>Items per page:</span>
            <div class="items-per-page-select">
              <select aria-label="Items per page">
                <option value="10">10</option>
                <option value="25" selected>25</option>
                <option value="50">50</option>
              </select>
              <svg class="select-caret" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <polygon points="6,9 18,9 12,15" />
              </svg>
            </div>
          </div>

          <span>1–2 / 2</span>

          <div class="pagination-controls">
            <button class="page-btn" type="button" disabled aria-label="First page"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="5" x2="6" y2="19" /><polyline points="17 6 11 12 17 18" /></svg></button>
            <button class="page-btn" type="button" disabled aria-label="Previous page"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 6 9 12 15 18" /></svg></button>
            <button class="page-btn" type="button" disabled aria-label="Next page"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 6 15 12 9 18" /></svg></button>
            <button class="page-btn" type="button" disabled aria-label="Last page"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="7 6 13 12 7 18" /><line x1="18" y1="5" x2="18" y2="19" /></svg></button>
          </div>
        </div>
      </section>

      <!-- Agreement Cards Grid -->
      <section class="agreement-cards-grid" id="agreementCardsGrid">
        <article class="agreement-card">
          <div class="agreement-card-bar"></div>
          <div class="agreement-card-body">
            <div class="agreement-card-type">CERTIFICATION AGREEMENT</div>
            <h3 class="agreement-card-title">Candidate Agreement v4</h3>
            <div class="agreement-card-meta">ACTIVE DATE<strong>2026-09-30</strong></div>
            <div class="agreement-card-meta">EXPIRATION DATE<strong>Never</strong></div>
            <div class="agreement-card-footer">
              <button class="text-action-link" type="button" data-action="view">VIEW MORE &rsaquo;</button>
            </div>
          </div>
        </article>

        <article class="agreement-card">
          <div class="agreement-card-bar"></div>
          <div class="agreement-card-body">
            <div class="agreement-card-type">CERTIFICATION AGREEMENT</div>
            <h3 class="agreement-card-title">Candidate Agreement v5</h3>
            <div class="agreement-card-meta">ACTIVE DATE<strong>2026-12-21</strong></div>
            <div class="agreement-card-meta">EXPIRATION DATE<strong>Never</strong></div>
            <div class="agreement-card-footer">
              <button class="text-action-link" type="button" data-action="view">VIEW MORE &rsaquo;</button>
            </div>
          </div>
        </article>
      </section>
    `;
  },
  onMount: function (container) {
    const grid = container.querySelector("#agreementCardsGrid");
    const gridBtn = container.querySelector("#agrViewGridBtn");
    const listBtn = container.querySelector("#agrViewListBtn");

    gridBtn.addEventListener("click", () => {
      grid.classList.remove("list-view");
      gridBtn.classList.add("active");
      listBtn.classList.remove("active");
    });

    listBtn.addEventListener("click", () => {
      grid.classList.add("list-view");
      listBtn.classList.add("active");
      gridBtn.classList.remove("active");
    });

    container.querySelectorAll('[data-action="latest"], [data-action="view"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        alert("Viewing AWS Certification Program Agreement (demo).");
      });
    });
  }
};
