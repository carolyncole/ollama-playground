import "../css/app.css";
import { createApp } from "vue";
import "lux-design-system/dist/style.css";
import lux from "lux-design-system";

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
