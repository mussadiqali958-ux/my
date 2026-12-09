(() => {
  'use strict';

  const download = document.querySelector('[data-card-download]');
  if (!download) return;

  // Use the print-ready JPG and refresh any previously cached card.
  const card = new URL(download.href);
  card.searchParams.set('v', 'arch1');
  download.href = card.href;
})();
