// Restores the saved motion settings before the app mounts. The matching <head> script has already set
// data-motion on <html>, so the page is laid out correctly from the first paint.
export default defineNuxtPlugin(() => {
  useMotion().init();
});
