import "../css/app.css";

// Ported from repecwp/app/assets/javascripts/application.js. Rails pulled jQuery and
// jquery-tablesorter in via Sprockets (`//= require jquery`, `//= require jquery-tablesorter`,
// `//= require jquery-tablesorter/addons/pager/...`); jQuery comes from npm instead (the
// tablesorter plugins -- copied from the jquery-tablesorter gem's vendored JS into vendor/
// here, since that gem isn't an npm package -- are plain UMD scripts that expect a global
// `jQuery`/`$`, same as Rails' asset pipeline gave them).
import "./vendor/jquery-global.js";
import "./vendor/jquery.tablesorter.js";
import "./vendor/jquery.tablesorter.widgets.js";

// Rails' `link_to ..., method: :delete, data: { confirm: "..." }` relies on rails-ujs to
// intercept the click and submit a hidden form; Hanami has no UJS equivalent, and Hanami's
// default Content Security Policy (script-src 'self') blocks inline `onclick` handlers, so
// this is wired up as a delegated listener here instead.
document.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-confirm]");
  if (!trigger) return;

  event.preventDefault();
  if (window.confirm(trigger.dataset.confirm)) {
    document.getElementById(trigger.dataset.confirmForm).submit();
  }
});

// The "Login" link's `[data-method]` click handling lives in public/login-link.js instead of
// here -- a plain static file the layout loads directly, so it works even without running
// `npm install`/`hanami assets compile` (unlike everything else in this bundle).

function boot() {
  const { createApp } = Vue;
  createApp().use(Lux.default).mount("#app");

  jQuery(function () {
    // Now that lux has loaded, we can add the
    // jquery tablesorter, which allows users to
    // filter the table
    $("table").tablesorter({
      widthFixed: true,
      widgets: ["stickyHeaders", "filter", "zebra"],
    });
    const search = document.querySelector(".tablesorter-filter-row.tablesorter-ignoreRow");
    search?.removeAttribute("role");
  });
}

// Rails ran this on `window`'s `load` event; this script tag sits in `<head>` (loaded
// synchronously, same as Rails' asset pipeline script), so `DOMContentLoaded` may well have
// already fired by the time it runs -- check `readyState` too, rather than risk attaching a
// listener for an event that already passed.
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
