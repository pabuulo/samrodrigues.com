const nav = document.getElementById('nav');
const toggle = document.querySelector('.nav-toggle');

if (toggle) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

document.querySelectorAll('.nav-links a').forEach((a) => {
  a.addEventListener('click', () => {
    nav.classList.remove('open');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
  });
});

window.addEventListener('scroll', () => {
  nav.classList.toggle('sc', scrollY > 8);
  let current = '';
  document.querySelectorAll('section[id]').forEach((section) => {
    if (scrollY >= section.offsetTop - 120) current = section.id;
  });
  document.querySelectorAll('.nav-links a').forEach((a) => {
    const on = a.getAttribute('href') === '#' + current;
    a.classList.toggle('on', on);
    if (on) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  });
}, { passive: true });

function showP(id, el) {
  ['authored', 'panels', 'media'].forEach((name) => {
    const panel = document.getElementById('p-' + name);
    if (panel) panel.style.display = 'none';
  });
  const panel = document.getElementById('p-' + id);
  if (panel) panel.style.display = 'block';
  document.querySelectorAll('.ptab').forEach((tab) => {
    tab.classList.remove('on');
    tab.setAttribute('aria-selected', 'false');
  });
  el.classList.add('on');
  el.setAttribute('aria-selected', 'true');
}
