window.PAGES["digital-badges"] = {
  title: "Credly SSO",
  render: function () {
    return `
      <!-- Info Card -->
      <section class="card card-info" style="padding: 20px 26px 26px;">
        <h2 style="margin-bottom: 14px;">Share your AWS Certification</h2>
        <p style="margin-bottom: 14px;">
          Digital badges are a benefit of earning an AWS Certification. Take advantage of flexible options for recognition and verification, such as sharing on social media, creating a profile with all your AWS Certification badges, and more. AWS Certification digital badges are provided via Credly’s digital badging platform.
        </p>
        <p style="margin-bottom: 14px;">Learn more about AWS Certification digital badges:</p>
        <ul style="margin-bottom: 24px; padding-left: 28px;">
          <li>Learn more about <a href="#/digital-badges" data-action="noop">benefits of AWS Certification digital badges</a>.</li>
          <li>Looking for help on how to share your badge or add it to your email signature? Check out <a href="#/digital-badges" data-action="noop">tips from Credly</a>.</li>
          <li>
            <strong>Tip:</strong> If your digital badge(s) do not appear in Credly's digital badging platform, you might have more than one AWS Certification Account. Please make sure you are logged into the account which holds your certification(s). If you have more than one AWS Certification Account with the same email address, you will need your accounts merged before you claim your badge(s) on Credly’s digital badging platform. Try the
            <a href="#/request-merge">self-service merge tool</a> to resolve the missing badge.
          </li>
        </ul>
        <p>
          <a href="#/digital-badges" data-action="credly">Sign in to Credly’s digital badging platform</a>
        </p>
      </section>

      <!-- Centered Credly Sign In Button -->
      <div class="credly-cta-wrap">
        <button type="button" class="btn-orange" id="credlySignInBtn" style="margin-top: 0;">
          SIGN IN TO CREDLY
        </button>
      </div>
    `;
  },
  onMount: function (container) {
    container.querySelectorAll('[data-action="noop"]').forEach((el) => {
      el.addEventListener("click", (e) => e.preventDefault());
    });
    container.querySelectorAll('[data-action="credly"], #credlySignInBtn').forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        alert("Redirecting to Credly SSO (demo).");
      });
    });
  }
};
