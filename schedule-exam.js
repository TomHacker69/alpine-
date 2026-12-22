window.PAGES["schedule-exam"] = {
  title: "Schedule an Exam",
  render: function () {
    return `
      <!-- Info & Notices Card -->
      <section class="card card-info" style="padding: 20px 26px 26px;">
        <p style="margin-bottom: 14px;">
          <strong>Launch or update scheduled exams in the Upcoming Appointments section.</strong>
        </p>
        <p style="margin-bottom: 14px;"><strong>How to schedule an exam</strong></p>
        <p style="margin-bottom: 14px;">
          Find the exam you want to take below. Select <strong>Schedule</strong>. You will be sent to the Pearson VUE scheduling system.
        </p>
        <p style="margin-bottom: 16px;">
          Examinees who sign up for a localized exam can also view questions in English during the exam by using the toggle feature.
        </p>

        <div class="notice-box">
          The last day to take the new AWS Certified AI Business Strategist beta exam (AB1-C01) (English and Japanese) is January 13, 2027. The standard version of the exam will be available starting January 14, 2027, in English, Japanese, Korean, Portuguese, Simplified Chinese, and Spanish (Latin America). Learn more on our
          <a href="#/schedule-exam" data-action="noop">exam webpage</a> or read the <a href="#/schedule-exam" data-action="noop">AWS T&amp;C blog post</a>.
        </div>
        <div class="notice-box">
          The last day to take the AWS Certified Machine Learning Engineer - Associate beta exam (ME1-C02) (English only) and the current version of the exam (MLA-C01) is January 13, 2027. The standard version of the updated exam (MLA-C02) will be available in all languages starting January 14, 2027. Learn more on our
          <a href="#/schedule-exam" data-action="noop">exam webpage</a> or read the full breakdown on the <a href="#/schedule-exam" data-action="noop">AWS T&amp;C blog post</a>.
        </div>
        <div class="notice-box">
          The AWS Certified Advanced Networking - Specialty exam retirement date has been extended. The last date to take the exam is now December 31, 2026. If you currently hold this certification or are preparing to take this exam, your certification will remain valid for 3 years from the date you earned/earn the certification.
        </div>
      </section>

      <!-- Upcoming Exams Card -->
      <section class="card" style="padding: 22px 26px 26px;">
        <h2 class="card-section-title" style="margin-bottom: 28px;">Upcoming exams</h2>
        <p style="margin: 0; font-size: 12.5px; color: #222222;">No exams scheduled</p>
      </section>

      <!-- Eligible Exams Header Strip -->
      <section class="card section-strip-card">
        <h2>Eligible Exams</h2>
      </section>

      <!-- Search / Filter Card -->
      <section class="card filter-card" aria-label="Search and filter eligible exams">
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
          <input type="text" id="examSearchInput" placeholder="Search" aria-label="Search eligible exams" />
        </div>

        <div class="filter-group-select">
          <select id="examGroupFilter" aria-label="Filter by Group">
            <option value="">Filter by Group</option>
            <option value="Associate">Associate</option>
            <option value="Business">Business</option>
            <option value="Foundational">Foundational</option>
            <option value="Professional">Professional</option>
            <option value="Specialty">Specialty</option>
          </select>
          <svg class="select-caret" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <polygon points="6,9 18,9 12,15" />
          </svg>
        </div>

        <div class="view-toggle-group" role="group" aria-label="View mode">
          <button class="view-toggle-btn active" type="button" id="examViewGridBtn" title="Grid view" aria-label="Grid view" aria-pressed="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
            </svg>
          </button>
          <span class="view-toggle-divider" aria-hidden="true"></span>
          <button class="view-toggle-btn" type="button" id="examViewListBtn" title="List view" aria-label="List view" aria-pressed="false">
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
          <button class="sort-option" type="button" data-sort="status">Authorization Status</button>
          <button class="sort-option" type="button" data-sort="group">Group</button>
          <button class="sort-option" type="button" data-sort="name">Name</button>
          <button class="sort-option" type="button" data-sort="code">Code</button>
          <button class="sort-option" type="button" data-sort="lastDate">Last Date to Test</button>
        </div>

        <div class="sort-right">
          <div class="items-per-page">
            <span>Items per page:</span>
            <div class="items-per-page-select">
              <select id="examItemsPerPage" aria-label="Items per page">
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

          <span id="examPaginationRange">1–14 / 14</span>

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

      <!-- Exam Cards Grid -->
      <section class="exam-cards-grid" id="examCardsGrid" aria-label="Eligible exams"></section>
    `;
  },
  onMount: function (container) {
    const EXAMS = [
      { group: "Associate", name: "AWS Certified CloudOps Engineer - Associate", code: "SOA-C03" },
      { group: "Associate", name: "AWS Certified Data Engineer - Associate", code: "DEA-C01" },
      { group: "Associate", name: "AWS Certified Developer - Associate", code: "DVA-C03" },
      { group: "Associate", name: "AWS Certified Machine Learning Engineer - Associate", code: "MLA-C01" },
      { group: "Associate", name: "AWS Certified Solutions Architect - Associate", code: "SAA-C03" },
      { group: "Associate", name: "Beta - AWS Certified Machine Learning Engineer - Associate", code: "ME1-C02" },
      { group: "Business", name: "Beta - AWS Certified AI Business Strategist", code: "AB1-C01" },
      { group: "Foundational", name: "AWS Certified AI Practitioner", code: "AIF-C01" },
      { group: "Foundational", name: "AWS Certified Cloud Practitioner", code: "CLF-C02" },
      { group: "Professional", name: "AWS Certified DevOps Engineer - Professional", code: "DOP-C02" },
      { group: "Professional", name: "AWS Certified Generative AI Developer - Professional", code: "AIP-C01" },
      { group: "Professional", name: "AWS Certified Solutions Architect - Professional", code: "SAP-C03" },
      { group: "Specialty", name: "AWS Certified Advanced Networking - Specialty", code: "ANS-C01", lastDate: "2026-12-31" },
      { group: "Specialty", name: "AWS Certified Security - Specialty", code: "SCS-C03" }
    ];

    const gridEl = container.querySelector("#examCardsGrid");
    const searchInput = container.querySelector("#examSearchInput");
    const groupFilter = container.querySelector("#examGroupFilter");
    const rangeEl = container.querySelector("#examPaginationRange");
    const gridBtn = container.querySelector("#examViewGridBtn");
    const listBtn = container.querySelector("#examViewListBtn");

    let currentSort = "";

    function renderCards() {
      const q = searchInput.value.trim().toLowerCase();
      const g = groupFilter.value;

      let list = EXAMS.filter((exam) => {
        const matchGroup = !g || exam.group === g;
        const matchQuery =
          !q ||
          exam.name.toLowerCase().includes(q) ||
          exam.code.toLowerCase().includes(q) ||
          exam.group.toLowerCase().includes(q);
        return matchGroup && matchQuery;
      });

      if (currentSort === "name") {
        list.sort((a, b) => a.name.localeCompare(b.name));
      } else if (currentSort === "code") {
        list.sort((a, b) => a.code.localeCompare(b.code));
      } else if (currentSort === "group") {
        list.sort((a, b) => a.group.localeCompare(b.group));
      } else if (currentSort === "lastDate") {
        list.sort((a, b) => (a.lastDate || "9999").localeCompare(b.lastDate || "9999"));
      }

      rangeEl.textContent = list.length ? `1–${list.length} / ${list.length}` : "1–0 / 0";

      gridEl.innerHTML = list
        .map(
          (exam) => `
            <article class="exam-card">
              <div class="exam-card-banner">${exam.group}</div>
              <div class="exam-card-body">
                <h3 class="exam-card-title">${exam.name}</h3>
                <p class="exam-card-code">${exam.code}</p>
                ${
                  exam.lastDate
                    ? `<div class="exam-card-last-date">LAST DATE TO TEST<strong>${exam.lastDate}</strong></div>`
                    : ""
                }
                <div class="exam-card-footer">
                  <button class="text-action-link" type="button" data-schedule="${exam.code}">
                    SCHEDULE &rsaquo;
                  </button>
                </div>
              </div>
            </article>
          `
        )
        .join("");

      gridEl.querySelectorAll("[data-schedule]").forEach((btn) => {
        btn.addEventListener("click", () => {
          alert(`Redirecting to Pearson VUE to schedule ${btn.dataset.schedule} (demo).`);
        });
      });
    }

    searchInput.addEventListener("input", renderCards);
    groupFilter.addEventListener("change", renderCards);

    gridBtn.addEventListener("click", () => {
      gridEl.classList.remove("list-view");
      gridBtn.classList.add("active");
      gridBtn.setAttribute("aria-pressed", "true");
      listBtn.classList.remove("active");
      listBtn.setAttribute("aria-pressed", "false");
    });

    listBtn.addEventListener("click", () => {
      gridEl.classList.add("list-view");
      listBtn.classList.add("active");
      listBtn.setAttribute("aria-pressed", "true");
      gridBtn.classList.remove("active");
      gridBtn.setAttribute("aria-pressed", "false");
    });

    container.querySelectorAll(".sort-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        container.querySelectorAll(".sort-option").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentSort = btn.dataset.sort;
        renderCards();
      });
    });

    container.querySelectorAll('[data-action="noop"]').forEach((el) => {
      el.addEventListener("click", (e) => e.preventDefault());
    });

    renderCards();
  }
};
