// Toolbar pins open the matching extension popup in the hero.
const pins = [...document.querySelectorAll('[data-popup]')];
const popup = document.querySelector('#popup');

function placeNotch() {
  const active = pins.find(pin => pin.getAttribute('aria-pressed') === 'true').getBoundingClientRect();
  const right = popup.getBoundingClientRect().right - (active.left + active.width / 2);
  popup.style.setProperty('--notch', `${Math.max(24, right)}px`);
}

pins.forEach(pin => {
  pin.addEventListener('click', () => {
    pins.forEach(other => {
      const active = other === pin;
      other.setAttribute('aria-pressed', String(active));
      document.querySelector(`#pop-${other.dataset.popup}`).hidden = !active;
    });
    placeNotch();
    // The toolbar is sticky, so bring the popup back into view from further down the page.
    if (popup.getBoundingClientRect().top < 0) window.scrollTo({ top: 0 });
  });
});

window.addEventListener('resize', placeNotch);
placeNotch();

const email = 'falakfatma510@gmail.com';
const copyButton = document.querySelector('#copy-email');
const copyStatus = document.querySelector('#copy-status');
let copyTimeout;
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(email);
    copyButton.textContent = 'Copied';
    copyStatus.textContent = 'Email address copied.';
  } catch {
    // Clipboard blocked: select the visible address so it can be copied by hand.
    window.getSelection().selectAllChildren(document.querySelector('.email'));
    copyButton.textContent = 'Press copy';
    copyStatus.textContent = 'Email address selected.';
  }
  clearTimeout(copyTimeout);
  copyTimeout = setTimeout(() => {
    copyButton.textContent = 'Copy email';
    copyStatus.textContent = '';
  }, 4000);
});

document.querySelector('#year').textContent = new Date().getFullYear();
