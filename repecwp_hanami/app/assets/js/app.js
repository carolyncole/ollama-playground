import "../css/app.css";
import { createApp } from "vue";
import "lux-design-system/dist/style.css";
import lux from "lux-design-system";
import $ from "jquery";
import "tablesorter/dist/js/jquery.tablesorter.js";
import "tablesorter/dist/js/jquery.tablesorter.widgets.js";
import "tablesorter/dist/css/theme.default.min.css";

// Ported from the Rails app's app/assets/javascripts/application.js, which
// ran `createApp().use(Lux.default).mount('#app')` loaded from CDN
// <script> tags. That approach (global UMD builds pulled in via unpkg, no
// build step) proved unreliable; this port instead follows the reference
// app's exact pipeline (pulibrary/orcid_princeton_hanami): real npm
// packages, bundled by hanami-assets/esbuild, with config/assets.js
// aliasing `vue` to the "full" `vue/dist/vue.esm-bundler.js` build (the one
// with the template compiler included -- `vue` resolves to a runtime-only
// build by default, which can't do the in-DOM template compilation
// `app.mount('#app')` below relies on, since this root component has no
// render/template option of its own).
//
// Two more things had to line up before this actually worked:
//
// - `javascript_tag "app"` has to be at the end of <body>, not in <head> --
//   see app/templates/layouts/app.html.erb. This bundle is a plain IIFE
//   (not `type="module"`), so in <head> it runs synchronously during HTML
//   parsing, before `#app` exists yet; `app.mount('#app')` then finds no
//   container and silently no-ops (no error, no warning, DOM untouched).
// - The in-DOM template compiler turns the compiled template into a real
//   function via `new Function(...)`, which Hanami's default CSP
//   (`script_src 'self'`, no `'unsafe-eval'`) blocks outright. The
//   reference app hits the same wall -- its config/app.rb widens
//   `content_security_policy[:script_src]` with `'unsafe-eval'` and a
//   comment that says exactly this: "need to allow eval for LUX to do it's
//   magic". See config/app.rb here for the same change.
const app = createApp({});
app.use(lux);
app.mount("#app");

// This app's rails-ujs stand-in -- see the rails-to-hanami skill's §4 and
// app/templates/layouts/app.html.erb. Needs no further CSP allowance: it's
// bundled by hanami-assets and served same-origin like the rest of this
// file.
document.addEventListener("click", function (event) {
  var link = event.target.closest("a[data-method]");
  if (!link) return;
  if (link.dataset.confirm && !confirm(link.dataset.confirm)) {
    event.preventDefault();
    return;
  }
  event.preventDefault();

  var form = document.createElement("form");
  form.method = "post";
  form.action = link.href;
  form.style.display = "none";

  var methodInput = document.createElement("input");
  methodInput.type = "hidden";
  methodInput.name = "_method";
  methodInput.value = link.dataset.method;
  form.appendChild(methodInput);

  var csrfToken = document.querySelector('meta[name="csrf-token"]').content;
  var tokenInput = document.createElement("input");
  tokenInput.type = "hidden";
  tokenInput.name = "_csrf_token";
  tokenInput.value = csrfToken;
  form.appendChild(tokenInput);

  document.body.appendChild(form);
  form.submit();
});

// Ported from the Rails app's Sprockets manifest, which `require`d
// `jquery-tablesorter` and its CSS (see app/assets/css/app.css's header
// comment -- those hand-flattened rules were a stand-in for this real
// theme, written before this library was ported). Started out on the
// `black-ice` theme the Rails app's `jquery-tablesorter` gem shipped, but
// that's a dark theme (black/dark-grey backgrounds, light text) -- swapped
// for the light `default` theme instead. The `tablesorter` npm package is
// the same Mottie/tablesorter fork the
// `jquery-tablesorter` gem bundles. `table.tablesorter`'s markup (plain
// `<th>`s, a `filter-false` class on the action-links header cell) needed
// no changes -- tablesorter progressively enhances it: it adds `data-
// column` attributes to the headers itself, and the filter widget builds
// its own `<tr>` of `input.tablesorter-filter[data-column]` inputs,
// skipping any header marked `filter-false`.
//
// jQuery is pinned to 3.x (package.json), not the latest 4.x -- tablesorter
// 2.32.0 (2024) still calls `$.trim`/`$.isArray`, both removed outright in
// jQuery 4.0 (deprecated since 3.5/3.0 respectively, kept through all of
// 3.x). With jQuery 4.x this throws `TypeError: t.trim is not a function`
// deep in `buildHeaders`, uncaught by anything -- `.tablesorter()` just
// never finishes, so sorting/headers partially init but no filter row
// appears. Bumping jquery here later means checking tablesorter's own
// compatibility first, not just taking the newest jQuery.
// The filter widget hardcodes `role="search"` on its generated filter-row
// `<tr>` (see node_modules/tablesorter/dist/js/jquery.tablesorter.widgets.js,
// `buildRow`), with no option to change it. That row lands inside a
// `<table role="grid">` (tablesorter's own "uitheme"/ARIA-grid behavior),
// and ARIA's `grid` role only allows `row`/`rowgroup` children -- a `search`
// child is invalid, which axe-core's `aria-required-children` rule (part of
// WCAG 2.1 A) flags as a critical violation. The filter row is still really
// a table row (it holds `<td>`s with filter inputs, participates in the
// table's grid layout), so the fix is to correct its role back to the
// implicit one `role="grid"` expects.
//
// `buildRow` runs synchronously inside the `.tablesorter()` call below (the
// filter widget's own `init` calls it directly, not from a callback), so the
// row already exists the moment `.tablesorter()` returns -- fix it right
// there rather than via the widget's own `filterInit` event, which fires
// asynchronously ~100ms later (`setTimeout` in `filterInitComplete`) and
// raced against axe-core running immediately after page load in
// spec/system/accessibility_spec.rb, passing or failing depending on timing.
$("table.tablesorter")
  .tablesorter({
    theme: "default",
    widgets: ["uitheme", "filter"],
  })
  .find('tr[role="search"]')
  .attr("role", "row");
