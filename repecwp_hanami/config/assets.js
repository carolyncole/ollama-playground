import * as assets from 'hanami-assets';

// Ported from the reference app (pulibrary/orcid_princeton_hanami)'s
// config/assets.js. The alias is the critical part: without it, esbuild
// resolves `vue` to the runtime-only bundler build, which has no template
// compiler and can't do in-DOM template compilation (what `app.mount('#app')`
// needs, since app/assets/js/app.js mounts with no render/template option).
// See app.js for the full story of why this matters.
await assets.run({
  esbuildOptionsFn: (args, esbuildOptions) => {
    if (typeof esbuildOptions.alias == 'undefined') {
      esbuildOptions.alias = {};
    }
    esbuildOptions.alias.vue = 'vue/dist/vue.esm-bundler.js';
    return esbuildOptions;
  },
});
