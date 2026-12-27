(() => {
  const sheet = new Image();
  sheet.src = document.body.dataset.paper || document.querySelector('link[as=image]').href;
  const side = 512;
  const clamp = n => Math.min(1, Math.max(0, n));
  const pigments = {
    ink: [33, 32, 29, 247], wash: [54, 55, 51, 109], red: [160, 44, 26, 242],
    moon: [226, 209, 168, 230],
  };
  let fibres;

  // Build one reusable absorption map. The actual paper supplies the fine grain,
  // with longer, irregular channels for the ink to follow between fibres.
  function absorbency() {
    const map = new Float32Array(side * side);
    const sample = makeCanvas(side, side);
    const ctx = sample.getContext('2d');
    if (sheet.naturalWidth) {
      try {
        ctx.drawImage(sheet, 0, 0, side, side);
        const pixels = ctx.getImageData(0, 0, side, side).data;
        for (let i = 0; i < map.length; i++) map[i] = (pixels[4 * i + 1] - 241) / 100;
      } catch { /* A file reader may deny access to local pixels. */ }
    }
    for (const pitch of [64, 32, 16, 8, 4, 2, 1]) {
      const n = side / pitch;
      const cells = Float32Array.from({ length: n * n }, () => Math.random() - .5);
      for (let y = 0; y < side; y++) {
        const top = Math.floor(y / pitch) * n;
        const bottom = (top + n) % cells.length;
        const v = (y % pitch) / pitch;
        for (let x = 0; x < side; x++) {
          const left = Math.floor(x / pitch);
          const right = (left + 1) % n;
          const u = (x % pitch) / pitch;
          const a = cells[top + left] * (1 - u) + cells[top + right] * u;
          const b = cells[bottom + left] * (1 - u) + cells[bottom + right] * u;
          map[y * side + x] += (a * (1 - v) + b * v) * (pitch > 4 ? .21 : .083);
        }
      }
    }
    // A dark fleck can wick a little further, never past the edge of the dab.
    return map.map(value => .3 * Math.tanh(3.7 * value));
  }

  // A wet layer is shared by all the dabs in one stroke. Keep the deepest
  // deposit at each pixel so slow, overlapping dabs don't become solid disks.
  function brush(canvas) {
    fibres ??= absorbency();
    const ctx = canvas.getContext('2d');
    const { width, height } = canvas;
    const image = ctx.createImageData(width, height);
    const pixels = image.data;
    const offset = Math.floor(Math.random() * fibres.length);
    let pending = [], frame;
    let left, top, right, bottom;

    function dab({ x, y, r, color }, age) {
      const [red, green, blue, density] = pigments[color];
      const front = .32 + .89 * Math.sqrt(age);
      const span = Math.ceil(r * Math.min(1.65, (front + .04) / .7));
      const x0 = Math.max(0, Math.floor(x - span)), x1 = Math.min(width, Math.ceil(x + span));
      const y0 = Math.max(0, Math.floor(y - span)), y1 = Math.min(height, Math.ceil(y + span));
      left = Math.min(left, x0); right = Math.max(right, x1);
      top = Math.min(top, y0); bottom = Math.max(bottom, y1);
      for (let j = y0; j < y1; j++) {
        const dy = (j - y) / r;
        for (let i = x0; i < x1; i++) {
          const dx = (i - x) / r;
          const fibre = fibres[(offset + j * side + (i % side)) % fibres.length];
          const d = Math.sqrt(dx * dx + dy * dy) * (1 + fibre) + fibre * .11;
          if (d >= front || d > 1.11) continue;
          const core = .32 + .68 * clamp((.84 - d) * 2.92);
          const edge = .054 * clamp(1 - Math.abs(.97 - d) * 13);
          const wet = clamp((front - d) * 9) * clamp((1.11 - d) * 4.7);
          const alpha = density * (core + edge) * wet * (1 - Math.abs(fibre) * .24);
          const k = (width * j + i) * 4;
          if (pixels[k + 3] >= alpha) continue;
          pixels[k] = red; pixels[k + 1] = green; pixels[k + 2] = blue; pixels[k + 3] = alpha;
        }
      }
    }
    function paint(time) {
      left = width; top = height; right = bottom = 0;
      pending = pending.filter(point => {
        const age = reducedMotion.matches ? 1 : clamp((time - point.born) / (330 + 8 * point.r));
        dab(point, age);
        return age < 1;
      });
      if (right > left) ctx.putImageData(image, 0, 0, left, top, right - left, bottom - top);
      frame = pending.length ? requestAnimationFrame(paint) : null;
    }
    return {
      add(point) {
        pending.push(point);
        if (!frame) frame = requestAnimationFrame(paint);
      },
      finish() {
        cancelAnimationFrame(frame);
        if (pending.length) paint(Infinity);
      },
      reset() {
        cancelAnimationFrame(frame);
        frame = null;
        pending = [];
        pixels.fill(0);
        ctx.clearRect(0, 0, width, height);
      },
    };
  }

  // Short-lived washes sit below the type. Scrolling never draws on paper.
  const ambient = document.createElement('div');
  ambient.className = 'paper-ink';
  ambient.setAttribute('aria-hidden', 'true');
  document.body.prepend(ambient);
  // The moonlit landscape is opaque. Set its ink above the sky but below the caption.
  const river = document.querySelector('.ink-wash');
  const mist = document.createElement('span');
  mist.className = 'paper-ink';
  mist.setAttribute('aria-hidden', 'true');
  river?.after(mist);
  function bloom(event, soft) {
    if (reducedMotion.matches || document.querySelector('dialog[open]')) return;
    if (ambient.childElementCount + mist.childElementCount >= 6) return;
    const layer = river?.contains(event.target) ? mist : ambient;
    const box = layer.getBoundingClientRect();
    const size = soft ? 102 : 224;
    const canvas = makeCanvas(size, size);
    canvas.style.left = (event.clientX - box.left) + 'px';
    canvas.style.top = (event.clientY - box.top) + 'px';
    layer.append(canvas);
    const mark = brush(canvas);
    mark.add({
      x: size / 2, y: size / 2, r: size * .295, born: performance.now(),
      color: document.documentElement.hasAttribute('data-night') ? 'moon' : 'ink',
    });
    const opacity = soft ? .21 : .38;
    const fade = canvas.animate([{ opacity }, { opacity, offset: .22 }, { opacity: 0 }], soft ? 1550 : 2600);
    fade.onfinish = fade.oncancel = () => { mark.reset(); canvas.remove(); };
  }

  const blank = 'body, main, section, article, .masthead, .frontispiece';
  let last = { x: 0, y: 0, time: 0 };
  document.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || event.buttons || reducedMotion.matches) return;
    if (event.timeStamp - last.time < 275 || Math.hypot(event.pageX - last.x, event.pageY - last.y) < 50) return;
    if (!event.target.matches(blank) && !event.target.closest('.ink-wash, .try-ink')) return;
    last = { x: event.pageX, y: event.pageY, time: event.timeStamp };
    bloom(event, true);
  }, { passive: true });
  document.addEventListener('click', event => {
    if (event.detail && event.target.matches(blank) && window.getSelection()?.isCollapsed) bloom(event, false);
  });
  reducedMotion.addEventListener('change', () => {
    if (!reducedMotion.matches) return;
    for (const layer of [ambient, mist]) {
      layer.getAnimations({ subtree: true }).forEach(animation => animation.cancel());
    }
  });

  const dialog = document.querySelector('#ink');
  if (!dialog) return;
  const open = document.querySelector('.try-ink');
  const canvas = dialog.querySelector('canvas');
  const { width, height } = canvas;
  const settled = makeCanvas(width, height);
  settled.className = 'settled';
  settled.setAttribute('aria-hidden', 'true');
  canvas.before(settled);
  const dry = settled.getContext('2d');
  const hint = dialog.querySelector('#ink-guidance');
  const colors = dialog.querySelectorAll('[data-pigment]');
  const undo = dialog.querySelector('.undo');
  const clear = dialog.querySelector('.clear-ink');
  const save = dialog.querySelector('.save-ink');
  const status = dialog.querySelector('.ink-status');
  const nib = dialog.querySelector('.nib');
  let active, wet, feedback, color = 'ink', history = [], cleared;
  open.hidden = false;
  open.addEventListener('click', () => {
    dialog.showModal();
    wet ??= brush(canvas);
  });

  function controls() {
    hint.hidden = history.length > 0;
    clear.disabled = save.disabled = !history.length;
    undo.disabled = !history.length && !cleared;
    status.textContent = '';
  }
  function settle() {
    wet.finish();
    dry.drawImage(canvas, 0, 0);
    wet.reset();
    active = null;
  }
  function add(x, y, r) {
    const point = { x, y, r, color, born: performance.now() };
    history.at(-1).push(point);
    wet.add(point);
  }
  // Keep at most two snapshots. Most undo operations only replay a few strokes.
  const snapshots = [];
  function checkpoint(count) {
    if (!count || count % 10 || snapshots.at(-1)?.count === count) return;
    const layer = snapshots.length < 2 ? makeCanvas(width, height) : snapshots.shift().layer;
    const ctx = layer.getContext('2d');
    ctx.globalCompositeOperation = 'copy';
    ctx.drawImage(settled, 0, 0);
    snapshots.push({ count, layer });
  }
  function begin(x, y, r) {
    settle();
    if (cleared) snapshots.length = 0;
    checkpoint(history.length);
    cleared = null;
    history.push([]);
    add(x, y, r);
    controls();
  }
  undo.addEventListener('click', () => {
    if (active) return;
    if (cleared) history = cleared;
    else history.pop();
    cleared = null;
    wet.reset();
    dry.clearRect(0, 0, width, height);
    while (snapshots.at(-1)?.count > history.length) snapshots.pop();
    const base = snapshots.at(-1);
    if (base) dry.drawImage(base.layer, 0, 0);
    for (let i = base?.count || 0; i < history.length; i++) {
      history[i].forEach(wet.add);
      settle();
      checkpoint(i + 1);
    }
    controls();
  });
  clear.addEventListener('click', () => {
    if (active) return;
    cleared = history;
    history = [];
    wet.reset();
    dry.clearRect(0, 0, width, height);
    controls();
  });
  dialog.addEventListener('close', settle);
  for (const button of colors) {
    button.addEventListener('click', () => {
      color = button.dataset.pigment;
      for (const option of colors) option.setAttribute('aria-pressed', option === button);
    });
  }

  function locationOnPaper(event) {
    const box = canvas.getBoundingClientRect();
    return {
      x: clamp((event.clientX - box.left) / box.width) * width,
      y: clamp((event.clientY - box.top) / box.height) * height,
    };
  }
  canvas.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || active) return;
    canvas.setPointerCapture(event.pointerId);
    nib.hidden = true;
    const { x, y } = locationOnPaper(event);
    const r = event.pointerType === 'pen' ? 5 + event.pressure * 42 : 12;
    begin(x, y, r);
    active = { x, y, r, id: event.pointerId, time: event.timeStamp, moved: false };
  });
  // The tip trails the handle. On lift it tapers over the last few millimetres.
  function drag(event) {
    if (event.pointerId !== active?.id) return;
    const target = locationOnPaper(event);
    const dx = target.x - active.x, dy = target.y - active.y;
    const length = Math.hypot(dx, dy);
    if (length < (active.moved ? 2 : 8)) return;
    const lifted = event.type === 'pointerup';
    const speed = length / Math.max(8, event.timeStamp - active.time);
    const size = event.pointerType === 'pen' ? 5 + 48 * event.pressure : 6 + 43 / (1 + speed * .53);
    const r = lifted ? 1.5 : active.r * .53 + size * .47;
    const lag = lifted ? 0 : Math.min(.57, 1.3 * r / length);
    const x = target.x - lag * dx, y = target.y - lag * dy;
    const steps = Math.ceil(length * (1 - lag) / Math.max(2, Math.min(r, active.r) * .35));
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      add(active.x + (x - active.x) * t, active.y + (y - active.y) * t, active.r + (r - active.r) * t);
    }
    active = { x, y, r, id: event.pointerId, time: event.timeStamp, moved: true };
  }
  canvas.addEventListener('pointermove', drag);
  // End a touch stroke without starting a fling that would consume the next tap.
  canvas.addEventListener('touchmove', event => {
    if (active && event.cancelable) event.preventDefault();
  }, { passive: false });
  canvas.addEventListener('pointerup', event => {
    if (event.pointerId !== active?.id) return;
    drag(event);
    if (!active.moved) add(active.x, active.y, 88);
    active = null;
  });
  canvas.addEventListener('lostpointercapture', event => {
    if (event.pointerId === active?.id) active = null;
  });

  let x = width / 2, y = height / 2;
  function cursor() {
    nib.hidden = false;
    nib.style.left = 100 * x / width + '%';
    nib.style.top = 100 * y / height + '%';
  }
  canvas.addEventListener('focus', () => { if (canvas.matches(':focus-visible')) cursor(); });
  canvas.addEventListener('blur', () => { nib.hidden = true; });
  canvas.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || active) return;
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' ', 'Enter'].includes(event.key)) return;
    event.preventDefault();
    const step = event.shiftKey ? 10 : 45;
    if (event.key === 'ArrowLeft') x = Math.max(0, x - step);
    if (event.key === 'ArrowRight') x = Math.min(width, x + step);
    if (event.key === 'ArrowUp') y = Math.max(0, y - step);
    if (event.key === 'ArrowDown') y = Math.min(height, y + step);
    if ([' ', 'Enter'].includes(event.key) && !event.repeat) begin(x, y, 88);
    cursor();
  });
  save.addEventListener('click', async () => {
    if (active) return;
    settle();
    const print = makeCanvas(width, height);
    const ctx = print.getContext('2d');
    save.disabled = true;
    clearTimeout(feedback);
    status.textContent = chinese ? '正在儲存…' : 'Saving…';
    try {
      await sheet.decode();
      ctx.drawImage(sheet, 0, 0, width, width);
      ctx.globalCompositeOperation = 'multiply';
      ctx.drawImage(settled, 0, 0);
      downloadPNG(print, 'Xuan-' + document.querySelector('[data-date]').dateTime);
      status.textContent = chinese ? '畫作已備妥' : 'Drawing ready';
    } catch {
      status.textContent = chinese ? '未能儲存，請再試一次' : 'Couldn’t save. Try again.';
    } finally {
      save.disabled = !history.length;
      feedback = setTimeout(() => { status.textContent = ''; }, 3000);
    }
  });
})();
