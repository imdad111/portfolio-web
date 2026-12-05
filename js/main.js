/* Boot: start every registered module once the page is ready. */
(function () {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', App.boot);
  else App.boot();
})();
