const menu = document.querySelector('.menu');
const photos = document.querySelectorAll('.catalog img, .gallery img, .photos img, img.street');
function releasePhotos() {
  photos.forEach(photo => photo.classList.remove('photo-highlight', 'photo-pressed'));
}
photos.forEach(photo => {
  photo.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') photo.classList.add('photo-highlight');
  });
  photo.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' && event.isPrimary) {
      photo.classList.add('photo-highlight', 'photo-pressed');
    }
  });
  const reset = () => photo.classList.remove('photo-highlight', 'photo-pressed');
  photo.addEventListener('pointerleave', reset);
  photo.addEventListener('pointercancel', reset);
  photo.addEventListener('pointerup', event => {
    if (event.pointerType !== 'mouse') reset();
  });
});
window.addEventListener('scroll', () => {
  if (document.querySelector('.photo-pressed')) releasePhotos();
}, {passive:true});
window.addEventListener('blur', releasePhotos);
document.addEventListener('visibilitychange', releasePhotos);
const nav = document.querySelector('#nav');
function setOpen(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
}
menu.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) setOpen(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setOpen(false);
    menu.focus();
  }
});
document.querySelector('header').addEventListener('focusout', e => {
  if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
});
const choices = document.querySelectorAll('.choices button');
const order = document.querySelector('#order');
const dialog = document.querySelector('dialog');
const statusLine = document.querySelector('#status');
choices.forEach(button => button.addEventListener('click', () => {
  for (const option of choices) {
    option.setAttribute('aria-pressed', String(option === button));
    document.getElementById(option.getAttribute('aria-controls')).hidden = option !== button;
  }
  order.querySelector('span').textContent = 'Заказать ' + button.dataset.kind + ' раков';
  document.querySelector('#order-title').textContent = button.textContent + ' раки';
}));
order.addEventListener('click', () => {
  statusLine.textContent = '';
  dialog.showModal();
});
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => {
  const box = dialog.getBoundingClientRect();
  if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) dialog.close();
});
document.querySelector('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('+79024069009');
    statusLine.textContent = 'Номер скопирован';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(dialog.querySelector('a'));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    statusLine.textContent = 'Скопируйте выделенный номер';
  }
});
