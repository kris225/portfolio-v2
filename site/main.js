const root = document.documentElement;
const theme = document.querySelector('.theme');
function updateThemeButton() {
  const dark = root.dataset.theme === 'dark';
  theme.querySelector('use').setAttribute('href', dark ? '#sun' : '#moon');
  theme.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
}
updateThemeButton();
theme.onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  updateThemeButton();
  try {
    localStorage.setItem('kg-theme', root.dataset.theme);
  } catch {}
};

const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
function setMenu(open) {
  menu.setAttribute('aria-expanded', open);
  nav.classList.toggle('open', open);
  menu.querySelector('path').setAttribute('d', open ? 'M4 4l16 16M4 20 20 4' : 'M2 8h20M2 16h20');
}
menu.onclick = () => setMenu(!nav.classList.contains('open'));
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
const sections = [...nav.querySelectorAll('a')].map((a) => [a, document.querySelector(a.hash)]);
function highlightSection() {
  const current =
    window.scrollY + innerHeight >= root.scrollHeight - 2
      ? sections.at(-1)
      : sections.filter(([, section]) => section.getBoundingClientRect().top < 140).at(-1);
  sections.forEach(([link]) => {
    if (link === current?.[0]) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', highlightSection, { passive: true });
highlightSection();

const dialog = document.querySelector('dialog');
document.querySelectorAll('.demo').forEach((link) => {
  link.addEventListener('click', (e) => {
    if (!dialog.showModal || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const title = link.closest('article').querySelector('h3').textContent;
    dialog.querySelector('h3').textContent = title;
    if (link.id === 'simulation') {
      dialog.showModal();
      showSimulation(dialog);
      return;
    }
    const media = document.createElement('video');
    media.controls = media.playsInline = media.autoplay = true;
    media.src = link.href;
    dialog.append(media);
    dialog.showModal();
  });
});
dialog.querySelector('button').onclick = () => dialog.close();
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};
dialog.onclose = () => {
  const media = dialog.lastElementChild;
  media.pause?.();
  media.remove();
};

const statusText = document.querySelector('[role=status]');
document.querySelector('.copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(document.querySelector('.reach a').textContent);
    statusText.textContent = 'Copied!';
  } catch {
    statusText.textContent = 'Select the address to copy it.';
  }
  setTimeout(() => (statusText.textContent = ''), 3000);
};

// Draw each project as a line study of the data it works with.
const repeat = (count, fn) => Array.from({ length: count }, (_, i) => fn(i)).join('');
const covers = {
  reports:
    repeat(
      11,
      (i) =>
        '<path transform="translate(0 ' +
        i * 8 +
        ')" d="M105 100 240 36 375 100 240 164Z" fill="#e1e8ff"/>',
    ) + '<path d="M162 105 202 81l32 10 38-30 39 16" stroke-width="4"/>',
  cache: repeat(
    25,
    (i) =>
      '<rect x="175" y="83" rx="8" width="130" height="130" transform="rotate(' +
      i * 3 +
      ' 240 148) scale(' +
      (1 + i * 0.019) +
      ') translate(' +
      -i * 3.2 +
      ' ' +
      -i * 2 +
      ')"/>',
  ),
  binary:
    repeat(
      26,
      (i) =>
        '<ellipse cx="240" cy="148" rx="160" ry="' +
        (42 + i * 2.3) +
        '" transform="rotate(' +
        (i * 2 - 40) +
        ' 240 148)"/>',
    ) +
    '<g fill="currentColor"><circle cx="178" cy="172" r="29"/><circle cx="305" cy="110" r="16"/></g>',
};
document.querySelectorAll('.cover').forEach((el) => {
  el.innerHTML =
    '<svg aria-hidden="true" viewBox="0 0 480 296" style="color:#254df6;stroke-width:1.3">' +
    covers[el.dataset.art] +
    '</svg>';
});

// Retire the previous Gatsby offline worker only for this project.
if ('serviceWorker' in navigator) {
  const scope = new URL('.', location.href).href;
  navigator.serviceWorker
    .getRegistration(scope)
    .then((worker) => {
      if (worker?.scope === scope && worker.active?.scriptURL === scope + 'sw.js') worker.unregister();
    })
    .catch(() => {});
}
