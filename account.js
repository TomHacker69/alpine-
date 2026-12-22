window.PAGES["account"] = {
  title: "Account",
  render: function () {
    return `
      <!-- Notice Card -->
      <section class="card card-info">
        <h2 style="font-size: 16px; margin-bottom: 14px;">
          Your name on your account must match your name on the photo ID you'll use at your exam.
        </h2>
        <p style="margin-bottom: 14px;">
          If you do not have existing exam history and you do not have an exam scheduled within two days, you can self-service your name change. If the field is locked, contact
          <a href="#/account" data-action="noop">AWS Training and Certification customer support</a>
          with your Candidate ID (under your name, top right) to correct your name.
          <a href="#/account" data-action="noop">Learn more about ID requirements</a>.
        </p>
        <p>
          NOTE: Updating your email address below will not change your login email. It is only used to send updates from your certification account (score reports, recertification reminders, etc.)
        </p>
      </section>

      <!-- Personal Information Form Card -->
      <section class="card" style="padding: 24px 28px 30px;">
        <h2 class="card-section-title">Personal Information</h2>

        <form id="accountForm">
          <div class="form-grid-2">
            <div class="form-field is-disabled">
              <label class="form-label" for="firstName">First Name</label>
              <div class="form-control-wrap">
                <input class="form-input" id="firstName" type="text" value="Ankit" disabled />
              </div>
            </div>

            <div class="form-field is-disabled">
              <label class="form-label" for="lastName">Last Name</label>
              <div class="form-control-wrap">
                <input class="form-input" id="lastName" type="text" value="Singh Tomar" disabled />
              </div>
            </div>

            <div class="form-field">
              <label class="form-label" for="accountEmail">Email Address (Notifications and Credly, not your login)*</label>
              <div class="form-control-wrap">
                <input class="form-input" id="accountEmail" type="email" value="sin90cos9@gmail.com" required />
              </div>
            </div>

            <div class="form-field">
              <label class="form-label" for="companyName">&nbsp;</label>
              <div class="form-control-wrap">
                <input class="form-input" id="companyName" type="text" placeholder="Company Name" />
              </div>
            </div>

            <div class="form-field is-disabled">
              <label class="form-label" for="dob">Date of Birth</label>
              <div class="form-control-wrap">
                <input class="form-input" id="dob" type="text" value="2007-03-22" disabled />
                <span class="form-trailing-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#b0b0b0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </span>
              </div>
              <div class="form-meta-row">
                <span class="form-helper">To update your date of birth, please contact support.</span>
              </div>
            </div>
          </div>

          <div>
            <button type="submit" class="btn-orange">UPDATE INFORMATION</button>
            <span class="save-toast" id="accountToast" aria-live="polite"></span>
          </div>
        </form>
      </section>
    `;
  },
  onMount: function (container) {
    container.querySelectorAll('[data-action="noop"]').forEach((el) => {
      el.addEventListener("click", (e) => e.preventDefault());
    });
    const form = container.querySelector("#accountForm");
    const toast = container.querySelector("#accountToast");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      toast.textContent = "Information updated (demo).";
      setTimeout(() => (toast.textContent = ""), 2500);
    });
  }
};
