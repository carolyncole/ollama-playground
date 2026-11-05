// Ported from repecwp's app/assets/javascripts/application.js -- just the
// Vue bootstrap line, the piece actually needed to turn the layout's
// <lux-menu-bar>/<lux-library-header>/etc. tags into real rendered
// components. (The jQuery/tablesorter init there isn't ported -- nothing in
// this app's templates uses it.)
window.addEventListener("load", () => {
  const {createApp} = Vue;
  createApp().use(Lux.default).mount("#app");
});
