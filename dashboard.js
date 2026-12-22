window.PAGES["dashboard"] = {
  title: "Dashboard",
  render: function () {
    return `
      <!-- Top Promo & Notice Card -->
      <section class="card" style="padding: 28px 26px 24px;">
        <div class="promo-banner-wrap">
          <div class="promo-banner">
            <div class="promo-cert-mockup" aria-hidden="true">
              <div class="promo-cert-top">aws certified</div>
              <div class="promo-cert-name">John Doe</div>
              <div class="promo-cert-foot">AWS Certified Solutions Architect</div>
            </div>
            <div class="promo-copy">
              <h2>You've earned it. Display it.</h2>
              <p>Turn yours into a professionally printed showpiece for<br />your office, home, and anywhere success matters.</p>
            </div>
            <a href="#/certification-status" class="promo-cta">PREVIEW YOURS &rarr;</a>
          </div>
        </div>

        <div class="notice-box notice-center">
          <strong>Attention!</strong> The Pearson accommodation process is changing.<br />
          Go to the accommodation section to get more information.
        </div>
      </section>

      <!-- Welcome Card -->
      <section class="card card-info" style="padding: 24px 28px 30px;">
        <h2 style="font-size: 16px; font-weight: 400; margin-bottom: 24px; color: #222222;">
          Welcome to your AWS Certification Account
        </h2>

        <p style="margin-bottom: 18px;">
          Launch, reschedule, or cancel your exam by navigating to the
          <a href="#/schedule-exam">Schedule an exam</a> page.
        </p>

        <p style="margin-bottom: 18px;">
          <strong>Attention:</strong> Please verify that your
          <a href="#/account">candidate profile information</a> is up-to-date.
        </p>

        <p style="margin-bottom: 10px;"><strong>Review these tips before scheduling your exam:</strong></p>
        <ul style="margin-bottom: 20px; padding-left: 34px;">
          <li><a href="#/schedule-exam">Learn what to expect before, during, and after your exam</a>.</li>
          <li><a href="#/account">Review ID policy and requirements</a></li>
          <li><a href="#/schedule-exam">Review options for taking exams</a></li>
          <li><a href="#/exam-accommodations">Request accommodations</a> (additional testing time for non-native English speakers)</li>
          <li>If you are already AWS Certified, <a href="#/certification-benefits">review your available benefits including discount vouchers</a></li>
        </ul>

        <p style="margin-bottom: 18px;">
          <a href="#/exam-accommodations"><strong>Manage my Accommodations at Pearson</strong></a>
        </p>

        <p style="margin-bottom: 12px;">
          <a href="#/schedule-exam"><strong>Manage my Pearson account</strong></a>
        </p>
        <ul style="margin-bottom: 0; padding-left: 34px;">
          <li>Launch online exams</li>
          <li>Download receipts for your exam</li>
          <li>Use the <a href="#/schedule-exam">Pearson</a> search feature to find answers to common questions about scheduling, accommodations, test day policies, and other frequently asked topics.</li>
        </ul>
      </section>

      <!-- Announcements Header Bar -->
      <section class="card announcements-header">
        <h2>Announcements</h2>
        <div class="announcements-actions">
          <a href="#/dashboard" class="text-action-link" data-action="noop">VIEW ALL</a>
          <button class="page-btn" type="button" disabled aria-label="Previous announcements">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="15 6 9 12 15 18" />
            </svg>
          </button>
          <button class="page-btn" type="button" aria-label="Next announcements" style="color: #666666;">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="9 6 15 12 9 18" />
            </svg>
          </button>
        </div>
      </section>

      <!-- Announcements Grid -->
      <section class="announcements-grid" aria-label="Announcements">
        <article class="announcement-card">
          <div class="announcement-card-bar"></div>
          <div class="announcement-card-body">
            <div class="announcement-date">2026-06-23</div>
            <h3 class="announcement-title">New way to maintain your AWS Certification</h3>
            <p class="announcement-desc">Extend for 1 year by training on AWS Skill Builder</p>
            <div class="announcement-footer">
              <a href="#/dashboard" class="text-action-link" data-action="noop">VIEW MORE &rsaquo;</a>
            </div>
          </div>
        </article>

        <article class="announcement-card">
          <div class="announcement-card-bar"></div>
          <div class="announcement-card-body">
            <div class="announcement-date">2026-09-01</div>
            <h3 class="announcement-title">AWS Certified AI Business Strategist</h3>
            <p class="announcement-desc">Beta Registration Open</p>
            <div class="announcement-footer">
              <a href="#/dashboard" class="text-action-link" data-action="noop">VIEW MORE &rsaquo;</a>
            </div>
          </div>
        </article>

        <article class="announcement-card">
          <div class="announcement-card-bar"></div>
          <div class="announcement-card-body">
            <div class="announcement-date">2026-07-14</div>
            <h3 class="announcement-title">Machine Learning Engineer - Associate Update</h3>
            <p class="announcement-desc">Updated Version of MLA coming soon.</p>
            <div class="announcement-footer">
              <a href="#/dashboard" class="text-action-link" data-action="noop">VIEW MORE &rsaquo;</a>
            </div>
          </div>
        </article>
      </section>
    `;
  },
  onMount: function (container) {
    container.querySelectorAll('[data-action="noop"]').forEach((el) => {
      el.addEventListener("click", (e) => e.preventDefault());
    });
  }
};
