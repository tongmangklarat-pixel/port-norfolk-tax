// Phone menu
const burger = document.querySelector('.burger');
const nav = document.getElementById('nav');
if (burger) {
  const setMenu = open => {
    burger.setAttribute('aria-expanded', open);
    nav.classList.toggle('open', open);
  };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', () => setMenu(false));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
}

// Static hosting can't process a form, so the inquiry opens as an email to the practice.
const form = document.getElementById('inquiry');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  const v = Object.fromEntries(new FormData(form));
  const body = [v.message, v.name, v.email].filter(Boolean).join('\n\n');
  location.href = 'mailto:info@portnorfolktax.com?subject=' + encodeURIComponent(v.service) + '&body=' + encodeURIComponent(body);
});
