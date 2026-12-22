window.PAGES["exam-history"] = {
  title: "Exam history",
  render: function () {
    return `
      <!-- Info Card -->
      <section class="card card-info" style="padding: 20px 26px 22px;">
        <h2 style="margin-bottom: 12px;">What you can do with your exam history</h2>
        <ul style="margin: 0; padding-left: 28px;">
          <li>
            <strong>View your results:</strong> You’ll receive an email when your exam results are available here. This can take up to 5 business days. If your results aren’t listed here within 5 business days after the exam,
            <a href="https://skillbuilder.aws/support" target="_blank" rel="noopener noreferrer">contact AWS Training and Certification Support.</a>
          </li>
          <li>
            <strong>Download your results:</strong> You can download a PDF of your exam score report by selecting the download icon located at the bottom of your exam card in your exam history shown below.
          </li>
        </ul>
      </section>

      <!-- Search / Filter Card -->
      <section class="card filter-card" aria-label="Search and filter exam history">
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
          <input type="text" id="historySearchInput" placeholder="Search" aria-label="Search exam history" />
        </div>

        <div class="filter-group-select">
          <select id="historyGroupFilter" aria-label="Filter by Group">
            <option value="">Filter by Group</option>
            <option value="FOUNDATIONAL">Foundational</option>
          </select>
          <svg class="select-caret" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <polygon points="6,9 18,9 12,15" />
          </svg>
        </div>

        <div class="view-toggle-group" role="group" aria-label="View mode">
          <button class="view-toggle-btn active" type="button" id="histViewGridBtn" title="Grid view" aria-label="Grid view">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
            </svg>
          </button>
          <span class="view-toggle-divider" aria-hidden="true"></span>
          <button class="view-toggle-btn" type="button" id="histViewListBtn" title="List view" aria-label="List view">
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
          <button class="sort-option" type="button">Grade</button>
          <button class="sort-option" type="button">Name</button>
          <button class="sort-option" type="button">Code</button>
          <button class="sort-option" type="button">Exam Date</button>
          <button class="sort-option" type="button">Registration Number</button>
          <button class="sort-option" type="button">Group</button>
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

          <span>1–1 / 1</span>

          <div class="pagination-controls">
            <button class="page-btn" type="button" disabled aria-label="First page">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="5" x2="6" y2="19" /><polyline points="17 6 11 12 17 18" /></svg>
            </button>
            <button class="page-btn" type="button" disabled aria-label="Previous page">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 6 9 12 15 18" /></svg>
            </button>
            <button class="page-btn" type="button" disabled aria-label="Next page">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 6 15 12 9 18" /></svg>
            </button>
            <button class="page-btn" type="button" disabled aria-label="Last page">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="7 6 13 12 7 18" /><line x1="18" y1="5" x2="18" y2="19" /></svg>
            </button>
          </div>
        </div>
      </section>

      <!-- Exam History Card Grid -->
      <section class="history-cards-grid" id="historyCardsGrid" aria-label="Exam history records">
        <article class="history-card">
          <div class="history-card-banner">Fail</div>
          <div class="history-card-badge" aria-hidden="true">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
              <line x1="12" y1="9" x2="12" y2="13" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
          </div>
          <div class="history-card-body">
            <div class="history-card-group">FOUNDATIONAL</div>
            <h3 class="history-card-title">AWS Certified Cloud Practitioner</h3>
            <p class="history-card-code">CLF-C02</p>
            <div class="history-card-meta">EXAM DATE<strong>2026-11-26</strong></div>
            <div class="history-card-meta">REGISTRATION NUMBER<strong>550961545</strong></div>
          </div>
          <div class="history-card-footer">
            <button class="history-download-btn" type="button" id="downloadScoreBtn" title="Download score report" aria-label="Download score report">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
            </button>
          </div>
        </article>
      </section>
    `;
  },
  onMount: function (container) {
    const grid = container.querySelector("#historyCardsGrid");
    const gridBtn = container.querySelector("#histViewGridBtn");
    const listBtn = container.querySelector("#histViewListBtn");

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

    container.querySelector("#downloadScoreBtn").addEventListener("click", () => {
      alert("Score report PDF download (demo placeholder).");
    });
  }
};
