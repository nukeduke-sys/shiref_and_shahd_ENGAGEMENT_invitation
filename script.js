(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const scene = $('#envelopeScene');
  const envelope = $('#envelope');
  const invitation = $('#invitation');
  const music = $('#backgroundMusic');
  const openButton = $('#openTelegram');
  let opened = false;
  let petalTimer = null;

  async function tryMusic() {
    if (!music) return;
    try {
      music.volume = 0.55;
      await music.play();
    } catch (_) {
      // Mobile browsers require a user gesture; opening the seal provides it.
    }
  }

  window.addEventListener('load', tryMusic, { once: true });

  function openInvitation() {
    if (opened) return;
    opened = true;
    tryMusic();
    envelope?.classList.add('opening');
    spawnPetals();

    window.setTimeout(() => {
      invitation?.setAttribute('aria-hidden', 'false');
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }, 650);

    window.setTimeout(() => scene?.classList.add('finished'), 1600);
    window.setTimeout(() => scene?.remove(), 2450);
  }

  openButton?.addEventListener('click', openInvitation);

  $$('[data-scroll]').forEach(button => {
    button.addEventListener('click', () => {
      const destination = $(button.dataset.scroll);
      destination?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
    reveals.forEach(element => observer.observe(element));
  } else {
    reveals.forEach(element => element.classList.add('visible'));
  }

  function spawnPetals() {
    if (petalTimer) return;
    const field = $('#petalField');
    if (!field || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    petalTimer = window.setInterval(() => {
      if (document.hidden) return;
      const petal = document.createElement('i');
      petal.className = 'petal';
      petal.style.left = `${Math.random() * 100}vw`;
      petal.style.setProperty('--drift', `${Math.random() * 180 - 90}px`);
      petal.style.animationDuration = `${7 + Math.random() * 7}s`;
      petal.style.transform = `scale(${0.45 + Math.random()}) rotate(${Math.random() * 180}deg)`;
      field.appendChild(petal);
      window.setTimeout(() => petal.remove(), 15000);
    }, 760);
  }

  const target = new Date('2026-07-27T00:00:00+03:00').getTime();
  const days = $('#days');
  const hours = $('#hours');
  const minutes = $('#minutes');
  const seconds = $('#seconds');

  function updateCountdown() {
    const diff = Math.max(0, target - Date.now());
    if (days) days.textContent = String(Math.floor(diff / 86400000)).padStart(2, '0');
    if (hours) hours.textContent = String(Math.floor(diff / 3600000) % 24).padStart(2, '0');
    if (minutes) minutes.textContent = String(Math.floor(diff / 60000) % 60).padStart(2, '0');
    if (seconds) seconds.textContent = String(Math.floor(diff / 1000) % 60).padStart(2, '0');
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  $$('.studio-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      $$('.studio-tab').forEach(item => item.classList.remove('active'));
      $$('.studio-panel').forEach(panel => panel.classList.remove('active'));
      tab.classList.add('active');
      const panel = $(`#${tab.dataset.panel}`);
      panel?.classList.add('active');
    });
  });

  const messageText = $('#messageText');
  $('#textColor')?.addEventListener('input', event => { if (messageText) messageText.style.color = event.target.value; });
  $('#paperColor')?.addEventListener('input', event => { if (messageText) messageText.style.background = event.target.value; });
  $('#textSize')?.addEventListener('input', event => { if (messageText) messageText.style.fontSize = `${event.target.value}px`; });
  $('#fontChoice')?.addEventListener('change', event => { if (messageText) messageText.style.fontFamily = event.target.value; });
  $('#textAlign')?.addEventListener('change', event => { if (messageText) messageText.style.textAlign = event.target.value; });

  const canvas = $('#messageCanvas');
  const shell = $('#canvasShell');
  const form = $('#messageForm');

  if (canvas) {
    const context = canvas.getContext('2d');
    let drawing = false;
    let activePointer = null;
    const history = [];
    context.lineCap = 'round';
    context.lineJoin = 'round';

    function fillCanvas(color = $('#canvasColor')?.value || '#fffaf3') {
      context.save();
      context.globalCompositeOperation = 'destination-over';
      context.fillStyle = color;
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.restore();
    }

    function canvasPoint(event) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: (event.clientX - rect.left) * (canvas.width / rect.width),
        y: (event.clientY - rect.top) * (canvas.height / rect.height)
      };
    }

    function saveState() {
      history.push(canvas.toDataURL('image/png'));
      if (history.length > 25) history.shift();
    }

    function startDrawing(event) {
      event.preventDefault();
      activePointer = event.pointerId;
      canvas.setPointerCapture?.(event.pointerId);
      saveState();
      drawing = true;
      const point = canvasPoint(event);
      context.beginPath();
      context.moveTo(point.x, point.y);
    }

    function draw(event) {
      if (!drawing || (activePointer !== null && event.pointerId !== activePointer)) return;
      event.preventDefault();
      const point = canvasPoint(event);
      context.strokeStyle = $('#inkColor')?.value || '#5c0712';
      context.lineWidth = Number($('#brushSize')?.value || 6);
      context.lineTo(point.x, point.y);
      context.stroke();
    }

    function stopDrawing(event) {
      if (activePointer !== null && event?.pointerId !== undefined && event.pointerId !== activePointer) return;
      drawing = false;
      activePointer = null;
    }

    fillCanvas();
    canvas.addEventListener('pointerdown', startDrawing);
    canvas.addEventListener('pointermove', draw);
    canvas.addEventListener('pointerup', stopDrawing);
    canvas.addEventListener('pointercancel', stopDrawing);
    canvas.addEventListener('pointerleave', stopDrawing);

    $('#canvasColor')?.addEventListener('input', event => fillCanvas(event.target.value));
    $('#clearCanvas')?.addEventListener('click', () => {
      saveState();
      context.clearRect(0, 0, canvas.width, canvas.height);
      fillCanvas();
    });

    $('#undoCanvas')?.addEventListener('click', () => {
      const data = history.pop();
      if (!data) return;
      const image = new Image();
      image.onload = () => {
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0);
      };
      image.src = data;
    });

    $('#borderChoice')?.addEventListener('change', event => {
      if (!shell) return;
      const rootStyle = getComputedStyle(document.documentElement);
      const red = rootStyle.getPropertyValue('--red').trim();
      const gold = rootStyle.getPropertyValue('--gold').trim();
      shell.style.border = event.target.value === 'none' ? 'none' : event.target.value === 'single' ? `3px solid ${red}` : `6px double ${gold}`;
    });

    form?.addEventListener('submit', event => {
      const drawActive = $('#drawPanel')?.classList.contains('active');
      if (!drawActive) return;

      event.preventDefault();
      fillCanvas();
      canvas.toBlob(blob => {
        if (!blob) {
          form.submit();
          return;
        }

        const drawingFile = $('#drawingFile');
        try {
          if (drawingFile && typeof DataTransfer !== 'undefined') {
            const file = new File([blob], 'engagement-drawing.png', { type: 'image/png' });
            const transfer = new DataTransfer();
            transfer.items.add(file);
            drawingFile.files = transfer.files;
          }
        } catch (_) {
          // The written fields still submit on browsers that block synthetic file assignment.
        }
        form.submit();
      }, 'image/png');
    });
  }
})();
