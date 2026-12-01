// The tablesorter plugins (plain UMD/global scripts, not ES modules) expect a global
// `jQuery`/`$` to already exist by the time they run. ES module imports all evaluate before
// any of the importing file's own statements, regardless of where those statements appear in
// the source -- so `window.jQuery = $` can't live as a plain statement in app.js between two
// `import` lines, it has to be its own import, evaluated (and so completed) before the next
// one starts.
import $ from "jquery";

window.jQuery = window.$ = $;
