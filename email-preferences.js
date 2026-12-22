window.PAGES["email-preferences"] = {
  title: "Options",
  render: function () {
    return `
      <section class="card" style="padding: 24px 28px 34px;">
        <h2 class="card-section-title" style="margin-bottom: 32px;">Email Preferences</h2>

        <form id="emailPrefForm">
          <div class="form-field" style="max-width: 390px;">
            <label class="form-label" for="emailLang">Email Language*</label>
            <div class="form-control-wrap">
              <select class="form-select" id="emailLang" required>
                <option value="en" selected>English (English)</option>
                <option value="ja">Japanese (日本語)</option>
                <option value="ko">Korean (한국어)</option>
                <option value="zh-CN">Simplified Chinese (简体中文)</option>
                <option value="es">Spanish (Español)</option>
                <option value="pt">Portuguese (Português)</option>
                <option value="fr">French (Français)</option>
                <option value="de">German (Deutsch)</option>
              </select>
              <span class="form-trailing-icon" aria-hidden="true">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="6,9 18,9 12,15" />
                </svg>
              </span>
            </div>
          </div>

          <div style="margin-top: 28px;">
            <button type="submit" class="btn-orange">UPDATE</button>
            <span class="save-toast" id="emailPrefToast" aria-live="polite"></span>
          </div>
        </form>
      </section>
    `;
  },
  onMount: function (container) {
    const form = container.querySelector("#emailPrefForm");
    const toast = container.querySelector("#emailPrefToast");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      toast.textContent = "Preferences updated (demo).";
      setTimeout(() => (toast.textContent = ""), 2500);
    });
  }
};
