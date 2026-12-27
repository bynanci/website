const chinese = document.documentElement.lang === 'zh-Hant';
const root = document.documentElement;
const nightSwitch = document.querySelector('.night-switch');

function showNight(night) {
  root.toggleAttribute('data-night', night);
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue('--paper').trim();
  nightSwitch.setAttribute('aria-pressed', night);
  nightSwitch.title = night
    ? (chinese ? '切換至日間模式' : 'Use day mode')
    : (chinese ? '切換至夜間模式' : 'Use night mode');
}

showNight(root.hasAttribute('data-night'));
nightSwitch.hidden = false;
nightSwitch.addEventListener('click', () => {
  const night = !root.hasAttribute('data-night');
  showNight(night);
  try {
    localStorage.setItem('bynanci-night', night);
  } catch { /* The button still works in a private or local document. */ }
});
window.addEventListener('storage', event => {
  if (event.key === 'bynanci-night') showNight(event.newValue === 'true');
});

const date = document.querySelector('[data-date]');
if (date) {
  const narrow = matchMedia('(max-width: 480px)');
  const format = month => new Intl.DateTimeFormat(chinese ? 'zh-TW' : 'en-GB', {
    day: 'numeric', month, timeZone: 'Asia/Taipei',
  });
  const full = format('long');
  const short = format('short');
  const iso = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Taipei' });
  const refresh = () => {
    const now = new Date();
    date.textContent = (narrow.matches ? short : full).format(now);
    date.dateTime = iso.format(now);
  };
  refresh();
  narrow.addEventListener('change', refresh);
  document.addEventListener('visibilitychange', refresh);
  setInterval(refresh, 60000);
}

// Only the open sections and selected demo steps belong to this tab.
function recall(key) {
  try { return sessionStorage.getItem('bynanci.' + key); } catch { return null; }
}

function remember(key, value) {
  try { sessionStorage.setItem('bynanci.' + key, value); } catch { /* Optional. */ }
}

for (const note of document.querySelectorAll('[data-note]')) {
  const key = 'note.' + note.dataset.note;
  note.open = !!note.querySelector(':target') || recall(key) === 'true';
  note.addEventListener('toggle', () => remember(key, note.open));
}

// Open the thesis before the browser scrolls to the fragment.
document.querySelector('.introduction a')?.addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  document.getElementById('research').closest('details').open = true;
});

function bindCopy(button) {
  const source = document.getElementById(button.dataset.copy);
  const status = button.parentElement.querySelector('.copy-status');
  let messageTimer;
  button.addEventListener('click', async () => {
    clearTimeout(messageTimer);
    try {
      await navigator.clipboard.writeText(source.textContent);
      status.textContent = chinese ? '已複製' : 'Copied';
    } catch {
      // In offline copies and restricted browsers, expose the exact text to select.
      source.hidden = false;
      const range = document.createRange();
      range.selectNodeContents(source);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = chinese ? '已選取，請手動複製' : 'Selected for manual copy';
    }
    messageTimer = setTimeout(() => { status.textContent = ''; }, 2500);
  });
}

document.querySelectorAll('[data-copy]').forEach(bindCopy);

// The same example can be opened in the index or on its own page.
function initDemo(demo) {
  const key = 'demo.' + demo.closest('[data-project]').dataset.project;
  const options = [...demo.querySelectorAll('.switches button')];
  const panels = demo.querySelector('.readout').children;
  const slider = demo.querySelector('input');
  const output = demo.querySelector('output');

  function choose(index) {
    if (!panels[index]) index = 0;
    const panel = panels[index];
    options.forEach((option, i) => option.setAttribute('aria-pressed', i === index));
    for (const other of panels) other.hidden = other !== panel;
    if (slider) {
      slider.value = index + 1;
      output.textContent = panel.querySelectorAll('li').length + ' / 12';
      slider.setAttribute('aria-valuetext', output.textContent);
    } else if (panel.dataset.time) {
      output.textContent = '00:00:' + panel.dataset.time + ' · 24 fps';
      renderTrainScene(demo.querySelector('.scene'), [0.1, 0.3, 0.56, 1][index]);
    }
    remember(key, index);
  }

  options.forEach((button, index) => {
    button.addEventListener('click', () => choose(index));
    button.addEventListener('keydown', event => {
      const count = options.length;
      const next = {
        ArrowLeft: (index + count - 1) % count,
        ArrowRight: (index + 1) % count,
        Home: 0, End: count - 1,
      }[event.key];
      if (!Number.isInteger(next) || event.ctrlKey || event.metaKey || event.altKey) return;
      event.preventDefault();
      options[next].focus();
      choose(next);
    });
  });
  slider?.addEventListener('input', () => choose(Number(slider.value) - 1));
  demo.querySelector('.retry')?.addEventListener('click', () => {
    choose(0);
    options[0].focus();
  });
  choose(Number(recall(key)));
}

document.querySelectorAll('article .demo').forEach(initDemo);
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

for (const row of document.querySelectorAll('.project')) {
  const key = 'preview.' + row.dataset.project;
  const button = row.querySelector('.try');
  const panel = row.querySelector('.preview');

  function show(open) {
    const template = panel.querySelector('template');
    if (open && template) {
      template.replaceWith(template.content.cloneNode(true));
      panel.querySelectorAll('[data-copy]').forEach(bindCopy);
      initDemo(panel.querySelector('.demo'));
    }
    panel.hidden = !open;
    button.setAttribute('aria-expanded', open);
    remember(key, open);
  }

  button.hidden = false;
  show(recall(key) === 'true');
  button.addEventListener('click', () => {
    show(panel.hidden);
    if (!panel.hidden) {
      row.scrollIntoView({
        block: row.offsetHeight > innerHeight - 40 ? 'start' : 'nearest',
        behavior: reducedMotion.matches ? 'instant' : 'smooth',
      });
    }
  });
  row.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) {
      show(false);
      button.focus();
    }
  });
}

const topButton = document.querySelector('.to-top');
if (topButton) {
  topButton.addEventListener('click', () => {
    document.querySelector('.home').focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  });
  const ring = topButton.querySelector('.progress');
  const update = () => {
    const distance = document.documentElement.scrollHeight - innerHeight;
    topButton.hidden = scrollY < 90;
    ring.style.strokeDashoffset = 1 - Math.min(1, scrollY / Math.max(1, distance));
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}

for (const dialog of document.querySelectorAll('dialog')) {
  dialog.querySelector('[data-dismiss]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
}

function makeCanvas(width, height) {
  return Object.assign(document.createElement('canvas'), { width, height });
}

// Export the fixed-size print immediately, including in offline browsers that
// schedule canvas.toBlob() only after several seconds of idle time.
function downloadPNG(canvas, filename) {
  const link = document.createElement('a');
  link.href = canvas.toDataURL('image/png');
  if (link.href === 'data:,') throw new Error('PNG export failed');
  link.download = filename + '.png';
  link.click();
}
