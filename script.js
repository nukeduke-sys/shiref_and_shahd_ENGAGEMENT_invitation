(() => {
  'use strict';

  const RETURN_URL =
    'https://nukeduke-sys.github.io/shiref_and_shahd_ENGAGEMENT_invitation/';

  const FORM_EMAIL = 'shirefhamdy2338@gmail.com';
  const FORM_ACTION = `https://formsubmit.co/${FORM_EMAIL}`;
  const FORM_AJAX_ACTION = `https://formsubmit.co/ajax/${FORM_EMAIL}`;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) =>
    Array.from(root.querySelectorAll(selector));

  /* ==========================================================
     Envelope opening and music
     Music remains stopped until the guest taps the seal.
     ========================================================== */

  const scene = $('#envelopeScene');
  const envelope = $('#envelope');
  const invitation = $('#invitation');
  const openButton = $('#openTelegram');
  const music = $('#backgroundMusic');

  let opened = false;
  let petalTimer = null;

  if (music) {
    music.removeAttribute('autoplay');
    music.pause();

    try {
      music.currentTime = 0;
    } catch (_) {
      // Some browsers block seeking before audio metadata loads.
    }

    music.volume = 0.55;
  }

  async function startMusicAfterTap() {
    if (!music) return;

    try {
      await music.play();
    } catch (error) {
      console.info('The browser blocked audio playback.', error);
    }
  }

  function openInvitation() {
    if (opened) return;

    opened = true;

    startMusicAfterTap();
    envelope?.classList.add('opening');
    spawnPetals();

    window.setTimeout(() => {
      invitation?.setAttribute('aria-hidden', 'false');

      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'auto'
      });
    }, 650);

    window.setTimeout(() => {
      scene?.classList.add('finished');
    }, 1600);

    window.setTimeout(() => {
      scene?.remove();
    }, 2450);
  }

  openButton?.addEventListener('click', openInvitation);

  openButton?.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openInvitation();
    }
  });

  /* ==========================================================
     Smooth scrolling
     ========================================================== */

  $$('[data-scroll]').forEach(button => {
    button.addEventListener('click', () => {
      const selector = button.dataset.scroll;
      const destination = selector ? $(selector) : null;

      destination?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    });
  });

  /* ==========================================================
     Reveal animations
     ========================================================== */

  const reveals = $$('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -4% 0px'
      }
    );

    reveals.forEach(element => observer.observe(element));
  } else {
    reveals.forEach(element => element.classList.add('visible'));
  }

  /* ==========================================================
     Falling petals
     ========================================================== */

  function spawnPetals() {
    if (petalTimer) return;

    const field = $('#petalField');

    if (
      !field ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    petalTimer = window.setInterval(() => {
      if (document.hidden) return;

      const petal = document.createElement('i');

      petal.className = 'petal';
      petal.style.left = `${Math.random() * 100}vw`;
      petal.style.setProperty(
        '--drift',
        `${Math.random() * 180 - 90}px`
      );
      petal.style.animationDuration = `${7 + Math.random() * 7}s`;
      petal.style.transform =
        `scale(${0.45 + Math.random()}) ` +
        `rotate(${Math.random() * 180}deg)`;

      field.appendChild(petal);

      window.setTimeout(() => {
        petal.remove();
      }, 15000);
    }, 760);
  }

  /* ==========================================================
     Countdown
     27 July 2026 at midnight, Egypt time.
     ========================================================== */

  const target =
    new Date('2026-07-27T00:00:00+03:00').getTime();

  const days = $('#days');
  const hours = $('#hours');
  const minutes = $('#minutes');
  const seconds = $('#seconds');

  function updateCountdown() {
    const difference = Math.max(0, target - Date.now());

    if (days) {
      days.textContent = String(
        Math.floor(difference / 86400000)
      ).padStart(2, '0');
    }

    if (hours) {
      hours.textContent = String(
        Math.floor(difference / 3600000) % 24
      ).padStart(2, '0');
    }

    if (minutes) {
      minutes.textContent = String(
        Math.floor(difference / 60000) % 60
      ).padStart(2, '0');
    }

    if (seconds) {
      seconds.textContent = String(
        Math.floor(difference / 1000) % 60
      ).padStart(2, '0');
    }
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  /* ==========================================================
     Form configuration
     ========================================================== */

  const form = $('#messageForm');
  const sendButton = $('#sendMessage');

  function ensureHiddenInput(name, value) {
    if (!form) return null;

    let input = $(
      `input[type="hidden"][name="${name}"]`,
      form
    );

    if (!input) {
      input = document.createElement('input');
      input.type = 'hidden';
      input.name = name;
      form.appendChild(input);
    }

    input.value = value;
    return input;
  }

  if (form) {
    form.action = FORM_ACTION;
    form.method = 'POST';
    form.enctype = 'multipart/form-data';

    ensureHiddenInput('_next', RETURN_URL);
    ensureHiddenInput('_captcha', 'false');
    ensureHiddenInput('_template', 'table');
    ensureHiddenInput(
      '_subject',
      'New engagement message for Shiref and Shahd'
    );

    const legacyDrawingInput = $('#drawingFile');

    if (legacyDrawingInput) {
      legacyDrawingInput.disabled = true;
    }
  }

  /* ==========================================================
     Write / Draw tabs
     ========================================================== */

  function setStudioMode(panelId) {
    const drawMode = panelId === 'drawPanel';

    $$('.studio-tab').forEach(tab => {
      const active = tab.dataset.panel === panelId;

      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    $$('.studio-panel').forEach(panel => {
      panel.classList.toggle(
        'active',
        panel.id === panelId
      );
    });

    $$('#writePanel input, #writePanel textarea, #writePanel select')
      .forEach(element => {
        element.disabled = drawMode;
      });

    $$('#drawPanel input, #drawPanel select')
      .forEach(element => {
        element.disabled = !drawMode;
      });

    const guestName =
      $('#writePanel input[name="guest_name"]');

    const message =
      $('#writePanel textarea[name="message"]');

    const drawingName =
      $('#drawPanel input[name="drawing_from"]');

    if (guestName) {
      guestName.required = !drawMode;
    }

    if (message) {
      message.required = !drawMode;
    }

    if (drawingName) {
      drawingName.required = drawMode;
    }

    ensureHiddenInput(
      '_subject',
      drawMode
        ? 'New engagement drawing for Shiref and Shahd'
        : 'New engagement message for Shiref and Shahd'
    );
  }

  $$('.studio-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      if (tab.dataset.panel) {
        setStudioMode(tab.dataset.panel);
      }
    });
  });

  setStudioMode(
    $('#drawPanel')?.classList.contains('active')
      ? 'drawPanel'
      : 'writePanel'
  );

  /* ==========================================================
     Written-message editor
     ========================================================== */

  const messageText = $('#messageText');

  $('#textColor')?.addEventListener('input', event => {
    if (messageText) {
      messageText.style.color = event.target.value;
    }
  });

  $('#paperColor')?.addEventListener('input', event => {
    if (messageText) {
      messageText.style.backgroundColor =
        event.target.value;
    }
  });

  $('#textSize')?.addEventListener('input', event => {
    if (messageText) {
      messageText.style.fontSize =
        `${event.target.value}px`;
    }
  });

  $('#fontChoice')?.addEventListener('change', event => {
    if (messageText) {
      messageText.style.fontFamily =
        event.target.value;
    }
  });

  $('#textAlign')?.addEventListener('change', event => {
    if (messageText) {
      messageText.style.textAlign =
        event.target.value;
    }
  });

  /* ==========================================================
     Drawing studio
     ========================================================== */

  const canvas = $('#messageCanvas');
  const shell = $('#canvasShell');

  let context = null;
  let drawing = false;
  let drawingHasInk = false;
  let activePointer = null;

  const history = [];

  function getCanvasColor() {
    return $('#canvasColor')?.value || '#fffaf3';
  }

  function getInkColor() {
    return $('#inkColor')?.value || '#5c0712';
  }

  function getBrushSize() {
    return Number(
      $('#brushSize')?.value || 6
    );
  }

  function getBorderChoice() {
    return $('#borderChoice')?.value || 'double';
  }

  function updateCanvasAppearance() {
    if (canvas) {
      canvas.style.backgroundColor =
        getCanvasColor();
    }

    if (!shell) return;

    const rootStyle =
      getComputedStyle(document.documentElement);

    const red =
      rootStyle.getPropertyValue('--red').trim() ||
      '#5c0712';

    const gold =
      rootStyle.getPropertyValue('--gold').trim() ||
      '#d3af37';

    const borderChoice =
      getBorderChoice();

    if (borderChoice === 'none') {
      shell.style.border = 'none';
    } else if (borderChoice === 'single') {
      shell.style.border =
        `3px solid ${red}`;
    } else {
      shell.style.border =
        `6px double ${gold}`;
    }
  }

  function canvasPoint(event) {
    const rectangle =
      canvas.getBoundingClientRect();

    return {
      x:
        (event.clientX - rectangle.left) *
        (canvas.width / rectangle.width),

      y:
        (event.clientY - rectangle.top) *
        (canvas.height / rectangle.height)
    };
  }

  function saveState() {
    if (!canvas) return;

    history.push({
      image: canvas.toDataURL('image/png'),
      hasInk: drawingHasInk
    });

    if (history.length > 25) {
      history.shift();
    }
  }

  function restoreState(state) {
    if (!state || !canvas || !context) return;

    const image = new Image();

    image.onload = () => {
      context.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
      );

      context.drawImage(image, 0, 0);
      drawingHasInk = state.hasInk;
    };

    image.src = state.image;
  }

  function startDrawing(event) {
    if (!canvas || !context) return;

    event.preventDefault();

    saveState();

    drawing = true;
    drawingHasInk = true;
    activePointer = event.pointerId;

    canvas.setPointerCapture?.(
      event.pointerId
    );

    const point = canvasPoint(event);

    context.beginPath();
    context.moveTo(point.x, point.y);
  }

  function draw(event) {
    if (
      !drawing ||
      (
        activePointer !== null &&
        event.pointerId !== activePointer
      )
    ) {
      return;
    }

    event.preventDefault();

    const point = canvasPoint(event);

    context.strokeStyle = getInkColor();
    context.lineWidth = getBrushSize();
    context.lineTo(point.x, point.y);
    context.stroke();
  }

  function stopDrawing(event) {
    if (
      activePointer !== null &&
      event?.pointerId !== undefined &&
      event.pointerId !== activePointer
    ) {
      return;
    }

    drawing = false;
    activePointer = null;
    context?.closePath();
  }

  function exportDrawingBlob() {
    return new Promise((resolve, reject) => {
      if (!canvas) {
        reject(
          new Error(
            'Drawing canvas was not found.'
          )
        );
        return;
      }

      const output =
        document.createElement('canvas');

      output.width = canvas.width;
      output.height = canvas.height;

      const outputContext =
        output.getContext('2d');

      if (!outputContext) {
        reject(
          new Error(
            'Could not create the drawing image.'
          )
        );
        return;
      }

      outputContext.fillStyle =
        getCanvasColor();

      outputContext.fillRect(
        0,
        0,
        output.width,
        output.height
      );

      outputContext.drawImage(
        canvas,
        0,
        0
      );

      const rootStyle =
        getComputedStyle(
          document.documentElement
        );

      const red =
        rootStyle
          .getPropertyValue('--red')
          .trim() || '#5c0712';

      const gold =
        rootStyle
          .getPropertyValue('--gold')
          .trim() || '#d3af37';

      const borderChoice =
        getBorderChoice();

      if (borderChoice === 'single') {
        outputContext.strokeStyle = red;
        outputContext.lineWidth = 8;

        outputContext.strokeRect(
          18,
          18,
          output.width - 36,
          output.height - 36
        );
      }

      if (borderChoice === 'double') {
        outputContext.strokeStyle = gold;
        outputContext.lineWidth = 7;

        outputContext.strokeRect(
          18,
          18,
          output.width - 36,
          output.height - 36
        );

        outputContext.lineWidth = 3;

        outputContext.strokeRect(
          36,
          36,
          output.width - 72,
          output.height - 72
        );
      }

      output.toBlob(
        blob => {
          if (blob) {
            resolve(blob);
          } else {
            reject(
              new Error(
                'The drawing could not be converted to PNG.'
              )
            );
          }
        },
        'image/png'
      );
    });
  }

  if (canvas) {
    context = canvas.getContext('2d');

    if (context) {
      context.lineCap = 'round';
      context.lineJoin = 'round';
    }

    updateCanvasAppearance();

    canvas.addEventListener(
      'pointerdown',
      startDrawing
    );

    canvas.addEventListener(
      'pointermove',
      draw
    );

    canvas.addEventListener(
      'pointerup',
      stopDrawing
    );

    canvas.addEventListener(
      'pointercancel',
      stopDrawing
    );

    canvas.addEventListener(
      'pointerleave',
      stopDrawing
    );

    $('#canvasColor')?.addEventListener(
      'input',
      updateCanvasAppearance
    );

    $('#borderChoice')?.addEventListener(
      'change',
      updateCanvasAppearance
    );

    $('#clearCanvas')?.addEventListener(
      'click',
      () => {
        saveState();

        context?.clearRect(
          0,
          0,
          canvas.width,
          canvas.height
        );

        drawingHasInk = false;
      }
    );

    $('#undoCanvas')?.addEventListener(
      'click',
      () => {
        restoreState(history.pop());
      }
    );
  }

  /* ==========================================================
     Form submission
     ========================================================== */

  let submitting = false;

  function setSending(active, text) {
    submitting = active;

    if (!sendButton) return;

    if (!sendButton.dataset.originalText) {
      sendButton.dataset.originalText =
        sendButton.textContent || '';
    }

    sendButton.disabled = active;

    sendButton.textContent = active
      ? text
      : sendButton.dataset.originalText;
  }

  form?.addEventListener(
    'submit',
    async event => {
      if (submitting) {
        event.preventDefault();
        return;
      }

      const drawMode =
        $('#drawPanel')
          ?.classList
          .contains('active') === true;

      /*
       * Written messages use normal form submission.
       */
      if (!drawMode) {
        form.action = FORM_ACTION;
        form.method = 'POST';
        form.enctype =
          'multipart/form-data';

        ensureHiddenInput(
          '_next',
          RETURN_URL
        );

        ensureHiddenInput(
          '_subject',
          'New engagement message for Shiref and Shahd'
        );

        const guestEmail =
          $('#writePanel input[name="guest_email"]')
            ?.value
            .trim();

        if (guestEmail) {
          ensureHiddenInput(
            '_replyto',
            guestEmail
          );
        }

        setSending(
          true,
          'Sending message...'
        );

        return;
      }

      /*
       * Drawings use AJAX because canvas data must be
       * converted into a PNG attachment first.
       */
      event.preventDefault();

      const drawingName =
        $('#drawPanel input[name="drawing_from"]')
          ?.value
          .trim();

      if (!drawingName) {
        alert(
          'Please enter your name before sending the drawing.'
        );

        $('#drawPanel input[name="drawing_from"]')
          ?.focus();

        return;
      }

      if (!drawingHasInk) {
        alert(
          'Please draw something before sending.'
        );

        return;
      }

      setSending(
        true,
        'Sending drawing...'
      );

      try {
        const drawingBlob =
          await exportDrawingBlob();

        const formData =
          new FormData(form);

        formData.delete('_next');

        formData.set(
          '_subject',
          `New engagement drawing from ${drawingName}`
        );

        formData.set(
          'submission_type',
          'Drawing'
        );

        formData.set(
          'drawing_from',
          drawingName
        );

        formData.set(
          'drawing_ink_color',
          getInkColor()
        );

        formData.set(
          'drawing_canvas_color',
          getCanvasColor()
        );

        formData.set(
          'drawing_brush_size',
          String(getBrushSize())
        );

        formData.set(
          'drawing_border',
          getBorderChoice()
        );

        formData.append(
          'attachment',
          drawingBlob,
          `engagement-drawing-${Date.now()}.png`
        );

        const response = await fetch(
          FORM_AJAX_ACTION,
          {
            method: 'POST',

            headers: {
              Accept: 'application/json'
            },

            body: formData
          }
        );

        let result = {};

        try {
          result = await response.json();
        } catch (_) {
          // HTTP status remains authoritative.
        }

        if (!response.ok) {
          throw new Error(
            result.message ||
            `FormSubmit returned HTTP ${response.status}.`
          );
        }

        window.location.assign(
          RETURN_URL
        );
      } catch (error) {
        console.error(
          'Drawing submission failed:',
          error
        );

        alert(
          'The drawing could not be sent. ' +
          'Please check your connection and try again.'
        );

        setSending(false);
      }
    }
  );
})();
