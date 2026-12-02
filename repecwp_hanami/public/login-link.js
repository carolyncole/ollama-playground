// Plain static file, served as-is by Rack::Static -- deliberately NOT part of the
// esbuild-bundled app.js (app/assets/js/app.js), so this keeps working even when the asset
// pipeline hasn't been (re)built (no `npm install`/`hanami assets compile` needed, nothing to
// go stale). It only has one job: Rails' `link_to ..., method: :post` relies on rails-ujs to
// turn a click into a real POST; Hanami has no UJS equivalent, so this builds and submits a
// hidden form instead, for the "Login" link lux-menu-bar renders as `<a href="/auth/entra_id"
// data-method="post">` (from `method: 'post'` in pul-assets/_menu.html.erb). The CSRF token
// comes from the very same meta tags `csrf_meta_tags` renders (see `ensure_csrf_token` in
// app/action.rb and `OmniAuth.config.request_validation_phase` in config/app.rb).
document.addEventListener("click", function (event) {
  var trigger = event.target.closest("a[data-method]");
  if (!trigger) return;

  event.preventDefault();
  var form = document.createElement("form");
  form.method = trigger.dataset.method;
  form.action = trigger.getAttribute("href");
  form.hidden = true;

  var csrfParamMeta = document.querySelector('meta[name="csrf-param"]');
  var csrfTokenMeta = document.querySelector('meta[name="csrf-token"]');
  if (csrfParamMeta && csrfTokenMeta) {
    var tokenField = document.createElement("input");
    tokenField.type = "hidden";
    tokenField.name = csrfParamMeta.content;
    tokenField.value = csrfTokenMeta.content;
    form.appendChild(tokenField);
  }

  document.body.appendChild(form);
  form.submit();
});
