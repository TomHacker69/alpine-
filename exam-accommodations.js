window.PAGES["exam-accommodations"] = {
  title: "Exam accommodations",
  render: function () {
    return `
      <!-- Info Card -->
      <section class="card card-info" style="padding: 20px 26px 26px;">
        <h2 style="margin-bottom: 14px;">Requesting new accommodations</h2>
        <ul style="margin-bottom: 14px; padding-left: 28px;">
          <li>
            <strong>Extra 30 minutes for non-native English speakers:</strong> You must request the “ESL +30” accommodation <em>before</em> scheduling your exam. To request it, select <strong>Request accommodation</strong> below.
          </li>
          <li>
            <strong>NOTE:</strong> If you already scheduled the exam and realized you forgot to add ESL +30, you must cancel the registration at Pearson, return to this page, add the accommodation, then reschedule the exam.
          </li>
          <li>
            <strong>All other accommodations:</strong> Start your application for other Pearson exam accommodations and reasonable adjustments by selecting “Request with Pearson” below. Learn more about the Pearson application process
            <a href="#/exam-accommodations" data-action="noop">here</a>. You must request an accommodation <em>before</em> scheduling your exam. If you have an <em>existing</em>, approved exam accommodation, you can schedule your exam by:
          </li>
        </ul>
        <ul style="margin: 0; padding-left: 56px;">
          <li>Calling Pearson at 1-800-466-0450 (select Option 3), or</li>
          <li>Completing the <a href="#/exam-accommodations" data-action="noop">online Accommodation Scheduling Request Form</a></li>
        </ul>
      </section>

      <!-- Other Accommodations Card -->
      <section class="action-banner-card">
        <div class="action-banner-title">Other Accommodations/Reasonable Adjustments</div>
        <div class="action-banner-strip">
          <span>An approved accommodation doesn’t schedule an exam appointment. Once your accommodations has been approved, navigate back to “Schedule an exam.”</span>
          <button type="button" class="btn-white" data-action="pearson">REQUEST WITH PEARSON</button>
        </div>
      </section>

      <!-- ESL +30 Card -->
      <section class="action-banner-card">
        <div class="action-banner-title">ESL +30 accommodation</div>
        <div class="action-banner-strip" style="justify-content: flex-end;">
          <button type="button" class="btn-white" data-action="esl">REQUEST ACCOMMODATION</button>
        </div>
      </section>

      <!-- Search Card -->
      <section class="card filter-card" aria-label="Search accommodations">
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
          <input type="text" placeholder="Search" aria-label="Search accommodations" />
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
      <section class="card sort-bar-card" aria-label="Sort and pagination controls">
        <div class="sort-left">
          <span class="sort-label">SORT BY</span>
          <button class="sort-option" type="button">Name</button>
          <button class="sort-option" type="button">Expiration Date</button>
          <button class="sort-option" type="button">Review State</button>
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
    `;
  },
  onMount: function (container) {
    container.querySelectorAll('[data-action="noop"]').forEach((el) => {
      el.addEventListener("click", (e) => e.preventDefault());
    });
    container.querySelector('[data-action="pearson"]').addEventListener("click", () => {
      alert("Redirecting to Pearson accommodations portal (demo).");
    });
    container.querySelector('[data-action="esl"]').addEventListener("click", () => {
      alert("ESL +30 accommodation request started (demo).");
    });
  }
};
