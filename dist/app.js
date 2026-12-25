const filters = [...document.querySelectorAll('[data-filter]')];
const extensionProjects = document.querySelector('#extension-projects');
const automationProjects = document.querySelector('#automation-projects');
const filterStatus = document.querySelector('#filter-status');

filters.forEach(button => {
  button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    filters.forEach(filter => {
      const active = filter === button;
      filter.classList.toggle('active', active);
      filter.setAttribute('aria-pressed', String(active));
    });
    extensionProjects.hidden = selected === 'automation';
    automationProjects.hidden = selected === 'extension';
    filterStatus.textContent = selected === 'all' ? 'Showing all 11 projects.' : selected === 'extension' ? 'Showing 5 Chrome extensions.' : 'Showing 6 automation tools.';
  });
});

const taskCheckboxes = [...document.querySelectorAll('.demo-tasks input')];
const noteCount = document.querySelector('.note-count');
const completionToast = document.querySelector('.completion-toast');
let toastTimeout;
taskCheckboxes.forEach(checkbox => {
  checkbox.addEventListener('change', () => {
    const completed = taskCheckboxes.filter(task => task.checked).length;
    noteCount.textContent = `${completed} / ${taskCheckboxes.length}`;
    if (completed === taskCheckboxes.length) {
      completionToast.classList.add('visible');
      clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => completionToast.classList.remove('visible'), 3500);
    }
  });
});

const focusToggle = document.querySelector('#focus-toggle');
focusToggle.addEventListener('click', () => {
  const enabled = focusToggle.getAttribute('aria-checked') !== 'true';
  focusToggle.setAttribute('aria-checked', String(enabled));
  document.querySelector('#focus-caption').textContent = enabled ? 'A little less scrolling.' : 'A little break is okay, too.';
  document.querySelector('.hero-playground').classList.toggle('focus-off', !enabled);
});

const email = 'falakfatma510@gmail.com';
const copyButton = document.querySelector('#copy-email');
const copyStatus = document.querySelector('#copy-status');
let copyTimeout;
copyButton.addEventListener('click', async () => {
  try {
    if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(email);
    copyButton.querySelector('span').textContent = 'Copied!';
    copyStatus.textContent = 'Email copied. Looking forward to your hello.';
  } catch {
    copyStatus.textContent = email;
    const range = document.createRange();
    range.selectNodeContents(copyStatus);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  }
  clearTimeout(copyTimeout);
  copyTimeout = setTimeout(() => {
    copyButton.querySelector('span').textContent = 'Copy email';
    copyStatus.textContent = '';
  }, 5000);
});

document.querySelector('#year').textContent = new Date().getFullYear();
