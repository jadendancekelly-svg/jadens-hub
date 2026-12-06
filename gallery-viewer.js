const viewer = document.getElementById('gallery-viewer');
const enlarged = document.getElementById('gallery-viewer-image');
const caption = document.getElementById('gallery-viewer-caption');
let previousLink;
for (const link of document.querySelectorAll('.gallery-image-link')) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !viewer.showModal) return;
    event.preventDefault();
    previousLink = link;
    enlarged.src = link.href;
    enlarged.alt = link.querySelector('img').alt;
    caption.textContent = link.closest('figure').querySelector('h3').textContent;
    viewer.showModal();
  });
}
viewer.querySelector('.gallery-close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => {
  const r = viewer.getBoundingClientRect();
  if (event.target === viewer && (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)) viewer.close();
});
viewer.addEventListener('close', () => { if (previousLink) previousLink.focus({preventScroll:true}); });
