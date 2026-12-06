const screenshotDialog = document.querySelector('.screen-dialog');
const screenshotImage = screenshotDialog.querySelector('img');
const screenshotTitle = screenshotDialog.querySelector('h2');
let activePreview;

for (const preview of document.querySelectorAll('.phone-preview')) {
  preview.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !screenshotDialog.showModal) return;
    event.preventDefault();
    activePreview = preview;
    screenshotImage.src = preview.href;
    screenshotImage.alt = preview.querySelector('img').alt;
    screenshotTitle.textContent = preview.dataset.title;
    screenshotDialog.showModal();
  });
}

screenshotDialog.addEventListener('click', (event) => {
  if (event.target === screenshotDialog) screenshotDialog.close();
});

screenshotDialog.addEventListener('close', () => activePreview?.focus());
