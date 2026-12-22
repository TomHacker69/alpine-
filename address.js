window.PAGES["address"] = {
  title: "Address",
  render: function () {
    return `
      <!-- Notice Card -->
      <section class="card card-info">
        <h2 style="font-size: 16px; margin-bottom: 14px;">
          Your name on your account must match your name on the photo ID you'll use at your exam.
        </h2>
        <p style="margin-bottom: 14px;">
          If you do not have existing exam history and you do not have an exam scheduled within two days, you can self-service your name change. If the field is locked, contact
          <a href="#/address" data-action="noop">AWS Training and Certification customer support</a>
          with your Candidate ID (under your name, top right) to correct your name.
          <a href="#/address" data-action="noop">Learn more about ID requirements</a>.
        </p>
        <p>
          NOTE: Updating your email address below will not change your login email. It is only used to send updates from your certification account (score reports, recertification reminders, etc.)
        </p>
      </section>

      <!-- Mailing Address Form Card -->
      <section class="card" style="padding: 24px 28px 30px;">
        <h2 class="card-section-title">Mailing Address</h2>

        <form id="addressForm">
          <div class="form-grid-single" style="max-width: 680px;">
            <div class="form-field">
              <label class="form-label" for="addrCountry">Country*</label>
              <div class="form-control-wrap">
                <input class="form-input" id="addrCountry" type="text" value="India" required />
                <button class="form-clear-btn" type="button" id="clearCountryBtn" aria-label="Clear country" title="Clear">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            </div>

            <div class="form-field">
              <label class="form-label" for="addrLine1">Address*</label>
              <div class="form-control-wrap">
                <input class="form-input" id="addrLine1" type="text" value="Ghaziabad , Delhi - NCR" maxlength="256" required />
              </div>
              <div class="form-meta-row">
                <span class="form-counter" data-counter-for="addrLine1">23/256</span>
              </div>
            </div>

            <div class="form-field">
              <div class="form-control-wrap">
                <input class="form-input" id="addrLine2" type="text" placeholder="Address (cont.)" maxlength="256" />
              </div>
              <div class="form-meta-row">
                <span class="form-counter" data-counter-for="addrLine2">0/256</span>
              </div>
            </div>

            <div class="form-field">
              <div class="form-control-wrap">
                <input class="form-input" id="addrLine3" type="text" placeholder="Address (cont.)" maxlength="256" />
              </div>
              <div class="form-meta-row">
                <span class="form-counter" data-counter-for="addrLine3">0/256</span>
              </div>
            </div>

            <div class="form-grid-2" style="gap: 22px 28px; max-width: 100%;">
              <div class="form-field">
                <label class="form-label" for="addrCity">City*</label>
                <div class="form-control-wrap">
                  <input class="form-input" id="addrCity" type="text" value="Ghaziabad" maxlength="256" required />
                </div>
                <div class="form-meta-row">
                  <span class="form-counter" data-counter-for="addrCity">9/256</span>
                </div>
              </div>

              <div class="form-field">
                <label class="form-label" for="addrState">State/Province*</label>
                <div class="form-control-wrap">
                  <input class="form-input" id="addrState" type="text" value="Uttar Pradesh" maxlength="256" required />
                </div>
                <div class="form-meta-row">
                  <span class="form-counter" data-counter-for="addrState">13/256</span>
                </div>
              </div>

              <div class="form-field">
                <label class="form-label" for="addrZip">Zip/Postal Code*</label>
                <div class="form-control-wrap">
                  <input class="form-input" id="addrZip" type="text" value="201206" maxlength="15" required />
                </div>
                <div class="form-meta-row">
                  <span class="form-counter" data-counter-for="addrZip">6/15</span>
                </div>
              </div>

              <div class="form-field">
                <label class="form-label" for="addrPhone">Phone*</label>
                <div class="form-control-wrap">
                  <input class="form-input" id="addrPhone" type="tel" value="9696315564" maxlength="90" required />
                </div>
                <div class="form-meta-row">
                  <span class="form-counter" data-counter-for="addrPhone">10/90</span>
                </div>
              </div>

              <div class="form-field">
                <label class="form-label" for="addrFax">&nbsp;</label>
                <div class="form-control-wrap">
                  <input class="form-input" id="addrFax" type="text" placeholder="Fax" maxlength="90" />
                </div>
                <div class="form-meta-row">
                  <span class="form-counter" data-counter-for="addrFax">0/90</span>
                </div>
              </div>

              <div class="form-field" style="justify-content: center;">
                <label class="form-checkbox">
                  <input type="checkbox" id="businessAddrCheck" />
                  <span>This is a Business Address</span>
                </label>
              </div>
            </div>
          </div>

          <div>
            <button type="submit" class="btn-orange">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <polyline points="8.5 12.5 11 15 15.5 9.5" />
              </svg>
              UPDATE ADDRESS
            </button>
            <span class="save-toast" id="addressToast" aria-live="polite"></span>
          </div>
        </form>
      </section>
    `;
  },
  onMount: function (container) {
    container.querySelectorAll('[data-action="noop"]').forEach((el) => {
      el.addEventListener("click", (e) => e.preventDefault());
    });

    const clearBtn = container.querySelector("#clearCountryBtn");
    const countryInput = container.querySelector("#addrCountry");
    clearBtn.addEventListener("click", () => {
      countryInput.value = "";
      countryInput.focus();
    });

    container.querySelectorAll("[data-counter-for]").forEach((counter) => {
      const input = container.querySelector("#" + counter.dataset.counterFor);
      if (!input) return;
      const max = input.getAttribute("maxlength");
      const update = () => {
        counter.textContent = `${input.value.length}/${max}`;
      };
      input.addEventListener("input", update);
      update();
    });

    const form = container.querySelector("#addressForm");
    const toast = container.querySelector("#addressToast");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      toast.textContent = "Address updated (demo).";
      setTimeout(() => (toast.textContent = ""), 2500);
    });
  }
};
