/* Optional privacy-conscious analytics.
   Configure GoatCounter (or another approved analytics endpoint) in contact form.
   GitHub itself does not offer a live public site visitor counter. */
(function () {
  "use strict";
  var host = ""; // Set this to your GoatCounter site host after creating an account.
  if (!host || host.indexOf("YOUR-SITE") >= 0) return;
  var script = document.createElement("script");
  script.async = true;
  script.src = "https://" + host + "/count.js";
  script.dataset.goatcounter = "https://" + host + "/count";
  document.head.appendChild(script);
})();