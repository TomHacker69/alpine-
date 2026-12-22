window.PAGES["microcredentials"] = {
  title: "Microcredentials",
  render: function () {
    return `
      <!-- Info Card -->
      <section class="card card-info" style="padding: 20px 26px;">
        <p>
          <strong>Microcredentials</strong> are hands-on exam labs designed to help you validate your AWS skills in specific domains. In these timed assessments, you work in a live AWS environment to solve real business problems, diagnose issues, and implement solutions using AWS services. Those who receive a passing score will receive a digital badge from Credly. Microcredential exam labs can be found on
          <a href="https://skillbuilder.aws/" target="_blank" rel="noopener noreferrer">AWS Skill Builder</a>.
        </p>
      </section>

      <!-- Search Card -->
      <section class="card filter-card" aria-label="Search microcredentials">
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
          <input type="text" placeholder="Search" aria-label="Search microcredentials" />
        </div>

        <div class="view-toggle-group" role="group" aria-label="View mode">
          <button class="view-toggle-btn" type="button" title="Grid view" aria-label="Grid view">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
            </svg>
          </button>
          <span class="view-toggle-divider" aria-hidden="true"></span>
          <button class="view-toggle-btn active" type="button" title="List view" aria-label="List view">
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
          <button class="sort-option" type="button">Group</button>
          <button class="sort-option" type="button">Name</button>
          <button class="sort-option" type="button">Active Date</button>
          <button class="sort-option" type="button">Expire Date</button>
          <button class="sort-option" type="button">Status</button>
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

          <span>1–0 / 0</span>

          <div class="pagination-controls">
            <button class="page-btn" type="button" disabled aria-label="First page"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="5" x2="6" y2="19" /><polyline points="17 6 11 12 17 18" /></svg></button>
            <button class="page-btn" type="button" disabled aria-label="Previous page"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 6 9 12 15 18" /></svg></button>
            <button class="page-btn" type="button" disabled aria-label="Next page"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 6 15 12 9 18" /></svg></button>
            <button class="page-btn" type="button" disabled aria-label="Last page"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="7 6 13 12 7 18" /><line x1="18" y1="5" x2="18" y2="19" /></svg></button>
          </div>
        </div>
      </section>

      <!-- Empty State -->
      <section class="no-data-card">No data to show</section>
    `;
  }
};
