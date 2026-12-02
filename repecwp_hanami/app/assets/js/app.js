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

// Same idea, for the "Login" link lux-menu-bar renders as `<a href="/auth/entra_id"
// data-method="post">` (from `method: 'post'` in pul-assets/_menu.html.erb): a plain click
// would navigate there with GET, which OmniAuth's request phase rejects by default
// (`allowed_request_methods` is `[:post]` only) -- so this builds and submits a hidden form
// instead, the same way rails-ujs would have, including the CSRF token rails-ujs would have
// read from the very same meta tags (see `ensure_csrf_token` in app/action.rb and
// `OmniAuth.config.request_validation_phase` in config/app.rb).
document.addEventListener("click", (event) => {
  const trigger = event.target.closest("a[data-method]");
  if (!trigger) return;

  event.preventDefault();
  const form = document.createElement("form");
  form.method = trigger.dataset.method;
  form.action = trigger.getAttribute("href");
  form.hidden = true;

  const csrfParam = document.querySelector('meta[name="csrf-param"]')?.content;
  const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content;
  if (csrfParam && csrfToken) {
    const tokenField = document.createElement("input");
    tokenField.type = "hidden";
    tokenField.name = csrfParam;
    tokenField.value = csrfToken;
    form.appendChild(tokenField);
  }

  document.body.appendChild(form);
  form.submit();
});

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
