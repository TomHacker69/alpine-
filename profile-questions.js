window.PAGES["profile-questions"] = {
  title: "Profile questions",
  render: function () {
    return `
      <!-- Top Description Card -->
      <section class="card card-info" style="padding: 24px 28px;">
        <p>These details will help us prioritize new or updated certifications for you.</p>
      </section>

      <!-- Attributes Card -->
      <section class="card" style="padding: 24px 28px 34px;">
        <h2 class="card-section-title" style="margin-bottom: 30px;">Attributes</h2>

        <form id="profileQuestionsForm">
          <div class="form-grid-2" style="max-width: 720px; gap: 30px 28px;">
            <div class="form-field">
              <label class="form-label" for="recoveryEmail">Recovery email address *</label>
              <div class="form-control-wrap">
                <input class="form-input" id="recoveryEmail" type="email" value="ankit.25003041@kiet.edu" required />
              </div>
              <div class="form-meta-row">
                <span class="form-helper">
                  This email will help you regain access to your account details (exam history, awarded certifications, benefits, etc.) if you get locked out. Make sure to use an email address you can always access.
                </span>
              </div>
            </div>

            <div class="form-field">
              <label class="form-label" for="secPet">What was the name of your first pet? *</label>
              <div class="form-control-wrap">
                <input class="form-input" id="secPet" type="text" value="lulu" required />
              </div>
              <div class="form-meta-row">
                <span class="form-helper">
                  The answer to this question will help verify your identity if you need to recover your account.
                </span>
              </div>
            </div>

            <div class="form-field">
              <label class="form-label" for="secCity">In which city were you born? *</label>
              <div class="form-control-wrap">
                <input class="form-input" id="secCity" type="text" value="lulu" required />
              </div>
              <div class="form-meta-row">
                <span class="form-helper">
                  The answer to this question will help verify your identity if you need to recover your account.
                </span>
              </div>
            </div>

            <div class="form-field">
              <label class="form-label" for="secConcert">What was the first concert you attended? *</label>
              <div class="form-control-wrap">
                <input class="form-input" id="secConcert" type="text" value="lulu" required />
              </div>
              <div class="form-meta-row">
                <span class="form-helper">
                  The answer to this question will help verify your identity if you need to recover your account.
                </span>
              </div>
            </div>
          </div>

          <div style="margin-top: 22px;">
            <button type="submit" class="btn-orange">UPDATE</button>
            <span class="save-toast" id="profileQToast" aria-live="polite"></span>
          </div>
        </form>
      </section>
    `;
  },
  onMount: function (container) {
    const form = container.querySelector("#profileQuestionsForm");
    const toast = container.querySelector("#profileQToast");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      toast.textContent = "Attributes updated (demo).";
      setTimeout(() => (toast.textContent = ""), 2500);
    });
  }
};
