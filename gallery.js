const viewer = document.querySelector('#photo-viewer');
const preview = viewer.querySelector('img');
const caption = viewer.querySelector('figcaption');

for (const link of document.querySelectorAll('[data-photo]')) {
  link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (typeof viewer.showModal !== 'function') return;

    const thumbnail = link.querySelector('img');
    preview.src = link.href;
    preview.alt = thumbnail.alt;
    caption.textContent = thumbnail.alt;
    viewer.showModal();
    event.preventDefault();
  });
}
