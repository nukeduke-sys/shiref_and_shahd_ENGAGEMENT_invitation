from pathlib import Path

script = r"""(() => {
  'use strict';

  /*
   * Shiref & Shahd engagement invitation
   * Replace the existing script.js with this complete file.
   */

  const RETURN_URL =
    'https://nukeduke-sys.github.io/shiref_and_shahd_ENGAGEMENT_invitation/';

  const FORM_EMAIL = 'shirefhamdy2338@gmail.com';
  const FORM_ACTION = `https://formsubmit.co/${FORM_EMAIL}`;
  const FORM_AJAX_ACTION = `https://formsubmit.co/ajax/${FORM_EMAIL}`;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) =>
    Array.from(root.querySelectorAll(selector));

  /*
   * ------------------------------------------------------------
   * Opening envelope and background music
   * ------------------------------------------------------------
   */

  const scene = $('#envelopeScene');
  const envelope = $('#envelope');
  const invitation = $('#invitation');
  const music = $('#backgroundMusic');
  const openButton = $('#openTelegram');

  let invitationOpened = false;
  let petalTimer = null;

  async function tryMusic() {
    if (!music) return;

    try {
      music.volume = 0.55;
      await music.play();
    } catch (error) {
      /*
       * Autoplay is commonly blocked until the guest taps the seal.
       * The same function runs again from openInvitation().
       */
      console.info('Music will start after the opening interaction.', error);
    }
  }

  function openInvitation() {
    if (invitationOpened) return;

    invitationOpened = true;
    tryMusic();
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

  window.addEventListener('load', tryMusic, { once: true });
  openButton?.addEventListener('click', openInvitation);

  /*
   * ------------------------------------------------------------
   * Smooth scrolling
   * ------------------------------------------------------------
   */

  $$('[data-scroll]').forEach(button => {
    button.addEventListener('click', () => {
      const selector = button.dataset.scroll;
      if (!selector) return;

      const destination = $(selector);
      destination?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    });
  });

  /*
   * ------------------------------------------------------------
   * Reveal animations
   * ------------------------------------------------------------
   */

  const revealElements = $$('.reveal');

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

    revealElements.forEach(element => observer.observe(element));
  } else {
    revealElements.forEach(element => element.classList.add('visible'));
  }

  /*
   * ------------------------------------------------------------
   * Falling petals
   * ------------------------------------------------------------
   */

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

  /*
   * ------------------------------------------------------------
   * Engagement countdown
   * Egypt time: 27 July 2026 at 12:00 AM
   * Change the time below when the engagement time is confirmed.
   * ------------------------------------------------------------
   */

  const countdownTarget =
    new Date('2026-07-27T00:00:00+03:00').getTime();

  const daysElement = $('#days');
  const hoursElement = $('#hours');
  const minutesElement = $('#minutes');
  const secondsElement = $('#seconds');

  function updateCountdown() {
    const difference = Math.max(0, countdownTarget - Date.now());

    if (daysElement) {
      daysElement.textContent =
        String(Math.floor(difference / 86400000)).padStart(2, '0');
    }

    if (hoursElement) {
      hoursElement.textContent =
        String(Math.floor(difference / 3600000) % 24).padStart(2, '0');
    }

    if (minutesElement) {
      minutesElement.textContent =
        String(Math.floor(difference / 60000) % 60).padStart(2, '0');
    }

    if (secondsElement) {
      secondsElement.textContent =
        String(Math.floor(difference / 1000) % 60).padStart(2, '0');
    }
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  /*
   * ------------------------------------------------------------
   * Message form configuration
   * ------------------------------------------------------------
   */

  const form = $('#messageForm');
  const sendButton = $('#sendMessage');

  function ensureHiddenInput(name, value) {
    if (!form) return null;

    let input = $(`input[type="hidden"][name="${name}"]`, form);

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
    ensureHiddenInput('_subject', 'New engagement message for Shiref and Shahd');
    ensureHiddenInput('_captcha', 'false');
    ensureHiddenInput('_template', 'table');
    ensureHiddenInput(
      'event',
      'Shiref and Shahd Engagement — 27 July 2026'
    );
    ensureHiddenInput('submission_type', 'Written message');

    /*
     * The old synthetic file input is no longer used.
     * Disabling it prevents an empty drawing field from being submitted.
     */
    const legacyDrawingInput = $('#drawingFile');
    if (legacyDrawingInput) {
      legacyDrawingInput.disabled = true;
    }
  }

  /*
   * ------------------------------------------------------------
   * Write / Draw tabs and validation
   * ------------------------------------------------------------
   */

  function setStudioMode(panelId) {
    const drawMode = panelId === 'drawPanel';

    $$('.studio-tab').forEach(tab => {
      const active = tab.dataset.panel === panelId;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    $$('.studio-panel').forEach(panel => {
      panel.classList.toggle('active', panel.id === panelId);
    });

    /*
     * Disabled fields are not included in FormData.
     * This keeps written-message fields out of drawing emails and
     * drawing fields out of written-message emails.
     */
    $$('#writePanel input, #writePanel textarea, #writePanel select')
      .forEach(element => {
        element.disabled = drawMode;
      });

    $$('#drawPanel input, #drawPanel select')
      .forEach(element => {
        element.disabled = !drawMode;
      });

    const guestName = $('#writePanel input[name="guest_name"]');
    const message = $('#writePanel textarea[name="message"]');
    const drawingName = $('#drawPanel input[name="drawing_from"]');

    if (guestName) guestName.required = !drawMode;
    if (message) message.required = !drawMode;
    if (drawingName) drawingName.required = drawMode;

    ensureHiddenInput(
      'submission_type',
      drawMode ? 'Drawing' : 'Written message'
    );

    ensureHiddenInput(
      '_subject',
      drawMode
        ? 'New engagement drawing for Shiref and Shahd'
        : 'New engagement message for Shiref and Shahd'
    );
  }

  $$('.studio-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const panelId = tab.dataset.panel;
      if (panelId) setStudioMode(panelId);
    });
  });

  setStudioMode(
    $('#drawPanel')?.classList.contains('active')
      ? 'drawPanel'
      : 'writePanel'
  );

  /*
   * ------------------------------------------------------------
   * Written-message editor
   * ------------------------------------------------------------
   */

  const messageText = $('#messageText');

  $('#textColor')?.addEventListener('input', event => {
    if (messageText) {
      messageText.style.color = event.target.value;
    }
  });

  $('#paperColor')?.addEventListener('input', event => {
    if (messageText) {
      messageText.style.backgroundColor = event.target.value;
    }
  });

  $('#textSize')?.addEventListener('input', event => {
    if (messageText) {
      messageText.style.fontSize = `${event.target.value}px`;
    }
  });

  $('#fontChoice')?.addEventListener('change', event => {
    if (messageText) {
      messageText.style.fontFamily = event.target.value;
    }
  });

  $('#textAlign')?.addEventListener('change', event => {
    if (messageText) {
      messageText.style.textAlign = event.target.value;
    }
  });

  /*
   * ------------------------------------------------------------
   * Drawing studio
   * ------------------------------------------------------------
   */

  const canvas = $('#messageCanvas');
  const canvasShell = $('#canvasShell');

  let drawingContext = null;
  let isDrawing = false;
  let activePointerId = null;
  let drawingHasInk = false;
  const drawingHistory = [];

  function getCanvasBackground() {
    return $('#canvasColor')?.value || '#fffaf3';
  }

  function getInkColor() {
    return $('#inkColor')?.value || '#5c0712';
  }

  function getBrushSize() {
    return Number($('#brushSize')?.value || 6);
  }

  function getBorderChoice() {
    return $('#borderChoice')?.value || 'double';
  }

  function updateCanvasAppearance() {
    if (canvas) {
      canvas.style.backgroundColor = getCanvasBackground();
    }

    if (!canvasShell) return;

    const rootStyle = getComputedStyle(document.documentElement);
    const red =
      rootStyle.getPropertyValue('--red').trim() || '#5c0712';
    const gold =
      rootStyle.getPropertyValue('--gold').trim() || '#d3af37';

    const borderChoice = getBorderChoice();

    if (borderChoice === 'none') {
      canvasShell.style.border = 'none';
    } else if (borderChoice === 'single') {
      canvasShell.style.border = `3px solid ${red}`;
    } else {
      canvasShell.style.border = `6px double ${gold}`;
    }
  }

  function canvasPoint(event) {
    if (!canvas) {
      return { x: 0, y: 0 };
    }

    const rectangle = canvas.getBoundingClientRect();

    return {
      x:
        (event.clientX - rectangle.left) *
        (canvas.width / rectangle.width),
      y:
        (event.clientY - rectangle.top) *
        (canvas.height / rectangle.height)
    };
  }

  function saveDrawingState() {
    if (!canvas) return;

    drawingHistory.push({
      image: canvas.toDataURL('image/png'),
      hasInk: drawingHasInk
    });

    if (drawingHistory.length > 25) {
      drawingHistory.shift();
    }
  }

  function restoreDrawingState(state) {
    if (!canvas || !drawingContext || !state) return;

    const image = new Image();

    image.onload = () => {
      drawingContext.clearRect(0, 0, canvas.width, canvas.height);
      drawingContext.drawImage(image, 0, 0);
      drawingHasInk = Boolean(state.hasInk);
    };

    image.src = state.image;
  }

  function startDrawing(event) {
    if (!canvas || !drawingContext) return;

    event.preventDefault();
    saveDrawingState();

    isDrawing = true;
    drawingHasInk = true;
    activePointerId = event.pointerId;

    canvas.setPointerCapture?.(event.pointerId);

    const point = canvasPoint(event);
    drawingContext.beginPath();
    drawingContext.moveTo(point.x, point.y);
  }

  function continueDrawing(event) {
    if (
      !canvas ||
      !drawingContext ||
      !isDrawing ||
      (
        activePointerId !== null &&
        event.pointerId !== activePointerId
      )
    ) {
      return;
    }

    event.preventDefault();

    const point = canvasPoint(event);
    drawingContext.strokeStyle = getInkColor();
    drawingContext.lineWidth = getBrushSize();
    drawingContext.lineTo(point.x, point.y);
    drawingContext.stroke();
  }

  function stopDrawing(event) {
    if (
      activePointerId !== null &&
      event?.pointerId !== undefined &&
      event.pointerId !== activePointerId
    ) {
      return;
    }

    isDrawing = false;
    activePointerId = null;
    drawingContext?.closePath();
  }

  function clearDrawing() {
    if (!canvas || !drawingContext) return;

    saveDrawingState();
    drawingContext.clearRect(0, 0, canvas.width, canvas.height);
    drawingHasInk = false;
  }

  function undoDrawing() {
    const previousState = drawingHistory.pop();
    if (!previousState) return;

    restoreDrawingState(previousState);
  }

  function exportDrawingBlob() {
    return new Promise((resolve, reject) => {
      if (!canvas) {
        reject(new Error('Drawing canvas was not found.'));
        return;
      }

      /*
       * Export on a separate canvas so the selected paper color and
       * border become part of the PNG attachment.
       */
      const exportCanvas = document.createElement('canvas');
      exportCanvas.width = canvas.width;
      exportCanvas.height = canvas.height;

      const exportContext = exportCanvas.getContext('2d');

      if (!exportContext) {
        reject(new Error('Could not create the drawing image.'));
        return;
      }

      exportContext.fillStyle = getCanvasBackground();
      exportContext.fillRect(
        0,
        0,
        exportCanvas.width,
        exportCanvas.height
      );

      exportContext.drawImage(canvas, 0, 0);

      const rootStyle = getComputedStyle(document.documentElement);
      const red =
        rootStyle.getPropertyValue('--red').trim() || '#5c0712';
      const gold =
        rootStyle.getPropertyValue('--gold').trim() || '#d3af37';

      const borderChoice = getBorderChoice();

      if (borderChoice === 'single') {
        exportContext.strokeStyle = red;
        exportContext.lineWidth = 8;
        exportContext.strokeRect(
          18,
          18,
          exportCanvas.width - 36,
          exportCanvas.height - 36
        );
      }

      if (borderChoice === 'double') {
        exportContext.strokeStyle = gold;
        exportContext.lineWidth = 7;
        exportContext.strokeRect(
          18,
          18,
          exportCanvas.width - 36,
          exportCanvas.height - 36
        );

        exportContext.lineWidth = 3;
        exportContext.strokeRect(
          36,
          36,
          exportCanvas.width - 72,
          exportCanvas.height - 72
        );
      }

      exportCanvas.toBlob(
        blob => {
          if (blob) {
            resolve(blob);
          } else {
            reject(
              new Error('The drawing could not be converted to PNG.')
            );
          }
        },
        'image/png',
        1
      );
    });
  }

  if (canvas) {
    drawingContext = canvas.getContext('2d');

    if (drawingContext) {
      drawingContext.lineCap = 'round';
      drawingContext.lineJoin = 'round';
    }

    /*
     * The visible background is controlled by CSS so the raw canvas
     * remains transparent. It is added permanently during PNG export.
     */
    updateCanvasAppearance();

    canvas.addEventListener('pointerdown', startDrawing);
    canvas.addEventListener('pointermove', continueDrawing);
    canvas.addEventListener('pointerup', stopDrawing);
    canvas.addEventListener('pointercancel', stopDrawing);
    canvas.addEventListener('pointerleave', stopDrawing);

    $('#canvasColor')?.addEventListener(
      'input',
      updateCanvasAppearance
    );

    $('#borderChoice')?.addEventListener(
      'change',
      updateCanvasAppearance
    );

    $('#clearCanvas')?.addEventListener('click', clearDrawing);
    $('#undoCanvas')?.addEventListener('click', undoDrawing);
  }

  /*
   * ------------------------------------------------------------
   * Form submission
   *
   * Written messages:
   * - Use the normal FormSubmit endpoint.
   * - FormSubmit reads _next and returns to the invitation.
   *
   * Drawings:
   * - Convert the canvas to a real PNG Blob.
   * - Submit it with multipart FormData to FormSubmit AJAX.
   * - Redirect manually after success.
   * ------------------------------------------------------------
   */

  let submissionInProgress = false;

  function setSendingState(sending, message = 'Sending...') {
    submissionInProgress = sending;

    if (!sendButton) return;

    if (!sendButton.dataset.originalText) {
      sendButton.dataset.originalText = sendButton.textContent || '';
    }

    sendButton.disabled = sending;
    sendButton.textContent = sending
      ? message
      : sendButton.dataset.originalText;
  }

  function addWrittenStyleMetadata() {
    ensureHiddenInput(
      'message_text_color',
      $('#textColor')?.value || '#5c0712'
    );

    ensureHiddenInput(
      'message_paper_color',
      $('#paperColor')?.value || '#fffaf3'
    );

    ensureHiddenInput(
      'message_text_size',
      `${$('#textSize')?.value || 22}px`
    );

    ensureHiddenInput(
      'message_font_style',
      $('#fontChoice')?.value || 'serif'
    );

    ensureHiddenInput(
      'message_alignment',
      $('#textAlign')?.value || 'left'
    );

    const guestEmail =
      $('#writePanel input[name="guest_email"]')?.value.trim();

    if (guestEmail) {
      ensureHiddenInput('_replyto', guestEmail);
    } else {
      const replyTo = $('input[name="_replyto"]', form);
      replyTo?.remove();
    }
  }

  form?.addEventListener('submit', async event => {
    if (submissionInProgress) {
      event.preventDefault();
      return;
    }

    const drawMode =
      $('#drawPanel')?.classList.contains('active') === true;

    /*
     * Written message: keep the normal browser submission so
     * FormSubmit can perform the _next redirect itself.
     */
    if (!drawMode) {
      ensureHiddenInput('_next', RETURN_URL);
      ensureHiddenInput(
        '_subject',
        'New engagement message for Shiref and Shahd'
      );
      ensureHiddenInput('submission_type', 'Written message');

      addWrittenStyleMetadata();

      form.action = FORM_ACTION;
      form.method = 'POST';
      form.enctype = 'multipart/form-data';

      setSendingState(true, 'Sending message...');
      return;
    }

    /*
     * Drawing submission uses AJAX because canvas content is not an
     * ordinary form field and must first become a PNG attachment.
     */
    event.preventDefault();

    const drawingName =
      $('#drawPanel input[name="drawing_from"]')?.value.trim();

    if (!drawingName) {
      alert('Please enter your name before sending the drawing.');
      $('#drawPanel input[name="drawing_from"]')?.focus();
      return;
    }

    if (!drawingHasInk) {
      alert('Please draw something before sending.');
      canvas?.focus();
      return;
    }

    setSendingState(true, 'Sending drawing...');

    try {
      const drawingBlob = await exportDrawingBlob();
      const formData = new FormData(form);

      formData.delete('_next');
      formData.set(
        '_subject',
        `New engagement drawing from ${drawingName}`
      );
      formData.set('submission_type', 'Drawing');
      formData.set('drawing_from', drawingName);
      formData.set('drawing_ink_color', getInkColor());
      formData.set('drawing_paper_color', getCanvasBackground());
      formData.set('drawing_brush_size', String(getBrushSize()));
      formData.set('drawing_border', getBorderChoice());

      formData.append(
        'attachment',
        drawingBlob,
        `engagement-drawing-${Date.now()}.png`
      );

      const response = await fetch(FORM_AJAX_ACTION, {
        method: 'POST',
        headers: {
          Accept: 'application/json'
        },
        body: formData
      });

      let responseData = {};

      try {
        responseData = await response.json();
      } catch (error) {
        console.info(
          'FormSubmit returned a non-JSON response.',
          error
        );
      }

      if (!response.ok) {
        throw new Error(
          responseData.message ||
          `FormSubmit returned HTTP ${response.status}.`
        );
      }

      window.location.assign(RETURN_URL);
    } catch (error) {
      console.error('Drawing submission failed:', error);

      alert(
        'The drawing could not be sent. Please check your internet ' +
        'connection and try again.'
      );

      setSendingState(false);
    }
  });
})();
"""

path = Path("/mnt/data/script.js")
path.write_text(script, encoding="utf-8")
print(path)
print(f"{len(script.splitlines())} lines")
