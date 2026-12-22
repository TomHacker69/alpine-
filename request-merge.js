window.PAGES["request-merge"] = {
  title: "Merge Accounts",
  render: function () {
    return `
      <!-- Conditions & Steps Card -->
      <section class="card card-info" style="padding: 20px 26px 26px;">
        <p style="margin-bottom: 14px;">
          You may use this tool to merge your accounts if <strong>all</strong> of the following conditions are met:
        </p>

        <ol style="margin: 0 0 14px; padding-left: 26px;">
          <li>
            <strong>Matching identity</strong> — The first name, last name, and email address must be identical on both accounts.
            <ul style="margin: 10px 0 6px; padding-left: 22px;">
              <li>
                <strong>Please note:</strong> if you have recently created a new account (e.g. tied to your work email), you can edit these fields if no exam history is tied to this account.
              </li>
            </ul>
          </li>
          <li>
            <strong>Only one duplicate exists</strong> — There is exactly one other account in the system (under Profile &gt; Account) that shares the same email as the account you're currently logged into.
          </li>
          <li>
            <strong>Limited exam history</strong> — Only one of the two accounts (or neither) has exam history.
            <em>(You cannot merge two accounts that both contain exam history or microcredentials.)</em>
          </li>
        </ol>

        <p style="margin-bottom: 14px;">
          <em>If you do not meet these criteria, you must <a href="#/request-merge" data-action="noop">submit a case to our Customer Service team</a>, and they will assist in your request.</em>
        </p>

        <p style="margin-bottom: 4px;"><strong>Follow the below steps to request a merge:</strong></p>
        <ol style="margin: 0; padding-left: 26px;">
          <li>Enter the email address or AWS Candidate ID associated with the account you wish to merge into this account</li>
          <li>Check the verification box “I have access to the email associated with this account”</li>
          <li>Click <strong>REQUEST ACCOUNT MERGE</strong></li>
          <li>Review the message that appears in the top right corner of the page</li>
          <li>Finalize the merge by clicking on a link in an email sent to your inbox</li>
        </ol>
      </section>

      <!-- Request Account Merge Form Card -->
      <section class="card" style="padding: 24px 28px 34px;">
        <h2 class="card-section-title" style="margin-bottom: 30px;">Request Account Merge</h2>

        <form id="mergeForm">
          <div class="form-grid-2" style="max-width: 720px; gap: 24px 24px;">
            <div class="form-field">
              <label class="form-label" for="mergeSearchBy">Search By*</label>
              <div class="form-control-wrap">
                <select class="form-select" id="mergeSearchBy">
                  <option value="email" selected>Email Address (same as the email in this account)</option>
                  <option value="candidateId">AWS Candidate ID</option>
                </select>
                <span class="form-trailing-icon" aria-hidden="true">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="6,9 18,9 12,15" />
                  </svg>
                </span>
              </div>
            </div>

            <div class="form-field">
              <label class="form-label" for="mergeValue">&nbsp;</label>
              <div class="form-control-wrap">
                <input
                  class="form-input"
                  id="mergeValue"
                  type="text"
                  placeholder="Email Address (same as the email in this account)*"
                  required
                />
              </div>
            </div>
          </div>

          <div style="margin-top: 28px;">
            <label class="form-checkbox">
              <input type="checkbox" id="mergeVerifyCheck" required />
              <span>I have access to the email address associated with this account.</span>
              <span class="required-star">*</span>
            </label>
          </div>

          <div style="margin-top: 16px;">
            <button type="submit" class="btn-orange">REQUEST ACCOUNT MERGE</button>
            <span class="save-toast" id="mergeToast" aria-live="polite"></span>
          </div>
        </form>
      </section>
    `;
  },
  onMount: function (container) {
    container.querySelectorAll('[data-action="noop"]').forEach((el) => {
      el.addEventListener("click", (e) => e.preventDefault());
    });

    const searchBy = container.querySelector("#mergeSearchBy");
    const mergeValue = container.querySelector("#mergeValue");
    searchBy.addEventListener("change", () => {
      mergeValue.placeholder =
        searchBy.value === "candidateId"
          ? "AWS Candidate ID*"
          : "Email Address (same as the email in this account)*";
    });

    const form = container.querySelector("#mergeForm");
    const toast = container.querySelector("#mergeToast");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      toast.textContent = "Account merge request submitted (demo).";
      setTimeout(() => (toast.textContent = ""), 3000);
    });
  }
};
