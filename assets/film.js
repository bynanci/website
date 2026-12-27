function renderTrainScene(scene, position) {
  // 0–1 maps both the strip and the editor's story beats onto the same shot.
  const move = (name, x, y) => scene.querySelector(name).setAttribute('transform', 'translate(' + x + ' ' + y + ')');
  move('.sun', position * 71, position * 118);
  move('.glint', position * 66, 0);
  move('.birds', 125 * position, -65 * position);
  move('.clouds', -50 * position, 0);
  const trainX = position * 736 - 176;
  move('.train', trainX, 190);
  move('.train-reflection', trainX, 0);
  scene.querySelectorAll('.birds path').forEach((bird, i) => {
    const lift = .4 + .84 * Math.cos(position * 32 + i);
    bird.setAttribute('transform', 'scale(1 ' + lift + ')');
  });
  scene.style.setProperty('--night', position);
  scene.style.setProperty('--reflection', 1 - position);
}

(() => {
  const modal = document.querySelector('#film');
  if (!modal) return;
  const scene = modal.querySelector('.scene');
  const slider = modal.querySelector('input');
  const counter = modal.querySelector('output');
  const play = modal.querySelector('.play');
  const numberLabel = document.querySelector('.frame-number');
  const chinese = document.documentElement.lang === 'zh-Hant';
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let playback, pointer;

  function render(number) {
    slider.value = Math.max(1, Math.min(36, number));
    number = Number(slider.value);
    numberLabel.textContent = String(number).padStart(2, '0') + 'A';
    counter.textContent = numberLabel.textContent + ' / 36';
    renderTrainScene(scene, (number - 1) / 35);
  }

  function pause() {
    clearInterval(playback);
    playback = null;
    play.classList.remove('playing');
    play.setAttribute('aria-label', chinese ? '播放' : 'Play');
  }

  function start() {
    if (playback) return;
    if (Number(slider.value) === 36) render(1);
    play.classList.add('playing');
    play.setAttribute('aria-label', chinese ? '暫停' : 'Pause');
    playback = setInterval(() => {
      render(Number(slider.value) + 1);
      if (Number(slider.value) === 36) pause();
    }, 160);
  }

  const cover = document.querySelector('.cat');
  cover.disabled = false;
  cover.addEventListener('click', () => {
    modal.showModal();
    render(1);
    if (!reduceMotion.matches) start();
  });
  const togglePlay = () => playback ? pause() : start();
  play.addEventListener('click', togglePlay);
  slider.addEventListener('input', () => {
    pause();
    render(Number(slider.value));
  });
  // Tapping the picture pauses it. A drag runs from frame 1 to frame 36.
  function scrub(event) {
    const { left, width } = scene.getBoundingClientRect();
    render(1 + Math.round(35 * (event.clientX - left) / width));
  }
  scene.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    pointer = { id: event.pointerId, x: event.clientX, moved: false };
    scene.setPointerCapture(event.pointerId);
  });
  scene.addEventListener('pointermove', event => {
    if (event.pointerId !== pointer?.id) return;
    if (!pointer.moved && Math.abs(event.clientX - pointer.x) < 5) return;
    if (!pointer.moved) pause();
    pointer.moved = true;
    scrub(event);
  });
  // Keep a horizontal scrub from swallowing an immediate tap on a control.
  scene.addEventListener('touchmove', event => {
    if (pointer?.moved && event.cancelable) event.preventDefault();
  }, { passive: false });
  scene.addEventListener('pointerup', event => {
    if (event.pointerId !== pointer?.id) return;
    if (pointer.moved) scrub(event);
    else togglePlay();
    pointer = null;
  });
  scene.addEventListener('lostpointercapture', event => {
    if (event.pointerId === pointer?.id) pointer = null;
  });
  modal.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === ' ' && event.target === slider) {
      event.preventDefault();
      if (!event.repeat) togglePlay();
    }
    if (event.target !== slider && ['ArrowLeft','ArrowRight'].includes(event.key)) {
      event.preventDefault();
      pause();
      render(Number(slider.value) + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  reduceMotion.addEventListener('change', () => { if (reduceMotion.matches) pause(); });
  modal.addEventListener('close', () => {
    pause();
    pointer = null;
  });
  const save = modal.querySelector('.save-card');
  const hint = modal.querySelector('#frame-help');
  const instruction = hint.textContent;
  let resetHint;
  save.addEventListener('click', async () => {
    pause();
    const frame = numberLabel.textContent;
    clearTimeout(resetHint);
    hint.textContent = chinese ? '正在製作明信片…' : 'Preparing postcard…';
    save.disabled = true;
    try {
      const card = await makePostcard(scene, frame, document.body.dataset);
      downloadPNG(card, 'Taipei-' + frame);
      hint.textContent = chinese ? frame + ' 明信片已備妥' : 'Postcard ' + frame + ' is ready';
    } catch {
      hint.textContent = chinese ? '未能儲存，請再試一次' : 'Couldn’t save. Try again.';
    } finally {
      save.disabled = false;
      resetHint = setTimeout(() => { hint.textContent = instruction; }, 3500);
    }
  });
})();

// Freeze the selected frame before loading the paper, even if playback resumes.
function frameImage(scene) {
  const print = scene.cloneNode(true);
  print.setAttribute('width', 1440);
  print.setAttribute('height', 616);
  // An SVG used as an image does not inherit the page's CSS.
  const layers = print.querySelectorAll('[class], [style]');
  scene.querySelectorAll('[class], [style]').forEach((source, index) => {
    const style = getComputedStyle(source);
    layers[index].style.opacity = style.opacity;
    if (source.matches('.mountains, .ridges, .city')) layers[index].style.fill = style.fill;
  });
  const xml = new XMLSerializer().serializeToString(print);
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
}

async function makePostcard(scene, frame, images) {
  const photo = new Image();
  photo.src = frameImage(scene);
  const paper = new Image();
  paper.src = images.paper;
  const seal = new Image();
  seal.src = images.stamp;
  await Promise.all([photo.decode(), paper.decode(), seal.decode(), document.fonts.ready]);

  const canvas = makeCanvas(1600, 960);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fbf9f2';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.globalAlpha = .76;
  ctx.drawImage(paper, 0, 0, 1600, 1600);
  ctx.globalAlpha = 1;
  ctx.drawImage(photo, 80, 80, 1440, 616);

  const title = document.querySelector('#film-title').textContent;
  const today = document.querySelector('[data-date]').dateTime.replaceAll('-', ' · ');
  ctx.fillStyle = '#292722';
  ctx.font = '450 53px Newsreader, "River TC", serif';
  ctx.fillText(title, 80, 808);
  ctx.fillStyle = '#625e53';
  ctx.font = '26px Inter, sans-serif';
  ctx.fillText(today + '          ' + frame + '  /  36', 82, 873);
  ctx.textAlign = 'right';
  ctx.font = '450 42px Newsreader, serif';
  ctx.fillStyle = '#292722';
  ctx.fillText('Nan Chun', 1452, 867);
  ctx.drawImage(seal, 1467, 824, 54, 54);
  return canvas;
}
