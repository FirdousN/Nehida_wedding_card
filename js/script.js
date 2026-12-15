/**
 * Interactive Muslim Wedding Invitation — Modular Vanilla JavaScript
 * Deep Burgundy Velvet · Translucent Vellum · Blush Parchment · Antique Gold
 * Zero external dependencies · GitHub Pages compatible · Accessible
 *
 * HOW TO PERSONALIZE:
 * Update the placeholder values inside WEDDING_CONFIG below with your real
 * wedding information. All sections, wax seal monogram, editorial date
 * watermark, countdown, Google Maps directions, calendar invite, and share
 * links update automatically.
 */

'use strict';

/* ==========================================================================
   1. CENTRALIZED WEDDING CONFIGURATION (PLACEHOLDERS UNTIL PROVIDED)
   ========================================================================== */

const WEDDING_CONFIG = {
  couple: {
    groomName: "[Groom's Full Name]",
    groomShort: '[Groom]',
    groomParents: "Son of [Groom's Parents' Names]",
    brideName: "[Nahida]",
    brideShort: '[Bride]',
    brideParents: "Daughter of [Bride's Parents' Names]",
    monogram: '[G & B]',
    waxLeft: 'G',
    waxRight: 'B',
    groomFamily: "[Groom's Family Name]",
    brideFamily: "[Bride's Family Name]"
  },

  event: {
    // Display strings shown on the invitation (replace with actual details)
    dateDisplay: '[Day, DD Month YYYY]',
    hijriDate: '[Hijri Date — Optional]',
    timeDisplay: '[Start Time – End Time]',
    scheduleNote: '[Nikah Ceremony & Reception Details — Optional]',

    // Stacked editorial ghost watermark numerals along the right edge
    // Automatically derived from weddingDateISO once configured (DD / MM / YY)
    watermarkLines: ['DD', 'MM', 'YY'],

    // Set to an ISO-8601 date-time string once confirmed, e.g.:
    // weddingDateISO: '2026-12-20T11:30:00+05:30',
    // weddingEndISO:  '2026-12-20T15:00:00+05:30',
    // Leave as null to keep the countdown in clearly labeled Preview Mode.
    weddingDateISO: null,
    weddingEndISO: null
  },

  venue: {
    name: '[Wedding Venue Name]',
    address: '[Street Address, City, State, Postal Code]',
    note: '[Parking Information or Landmark Directions — Optional]',
    // Paste your Google Maps share link here once ready, e.g.:
    // mapsUrl: 'https://maps.google.com/?q=...'
    mapsUrl: ''
  },

  messages: {
    invitation:
      'With immense gratitude to Allah (SWT) and the love of our families, we joyfully invite you to join us as we begin our new chapter together in marriage. Your gracious presence and heartfelt prayers (du’a) will make this blessed occasion truly unforgettable.',
    closing:
      'Your presence, warm wishes, and sincere prayers mean the world to us. We look forward to welcoming you and sharing in the joy of this blessed day, Insha’Allah.'
  },

  audio: {
    defaultVolume: 0.45
  }
};

/* ==========================================================================
   2. UTILITIES: ACCESSIBLE TOASTS, CLIPBOARD FALLBACK & REDUCED MOTION
   ========================================================================== */

const prefersReducedMotion = () =>
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const ToastManager = (() => {
  let activeTimer = null;

  function show(message, durationMs = 3400) {
    const region = document.getElementById('toastRegion');
    if (!region) return;

    region.innerHTML = '';
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    region.appendChild(el);

    if (activeTimer) window.clearTimeout(activeTimer);
    activeTimer = window.setTimeout(() => {
      if (el.parentNode === region) {
        region.removeChild(el);
      }
    }, durationMs);
  }

  function clear() {
    if (activeTimer) {
      window.clearTimeout(activeTimer);
      activeTimer = null;
    }
    const region = document.getElementById('toastRegion');
    if (region) region.innerHTML = '';
  }

  return { show, clear };
})();

async function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_err) {
      // Fall through to legacy textarea copy
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch (_err) {
    return false;
  }
}

function isConfiguredUrl(url) {
  return typeof url === 'string' && /^https?:\/\/.+/i.test(url.trim());
}

function getCanonicalUrl() {
  return window.location.href.split('#')[0];
}

/* ==========================================================================
   3. POPULATE CONFIGURED CONTENT INTO DOM
   ========================================================================== */

function resolveWatermarkLines() {
  const iso = WEDDING_CONFIG.event.weddingDateISO;
  if (iso) {
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
    if (match) {
      return [match[3], match[2], match[1].slice(2)];
    }
  }
  return WEDDING_CONFIG.event.watermarkLines;
}

function populateInvitationContent() {
  const [wm1, wm2, wm3] = resolveWatermarkLines();

  const fieldMap = {
    monogram: WEDDING_CONFIG.couple.monogram,
    waxLeft: WEDDING_CONFIG.couple.waxLeft,
    waxRight: WEDDING_CONFIG.couple.waxRight,
    groomName: WEDDING_CONFIG.couple.groomName,
    groomShort: WEDDING_CONFIG.couple.groomShort,
    groomParents: WEDDING_CONFIG.couple.groomParents,
    brideName: WEDDING_CONFIG.couple.brideName,
    brideShort: WEDDING_CONFIG.couple.brideShort,
    brideParents: WEDDING_CONFIG.couple.brideParents,
    groomFamily: WEDDING_CONFIG.couple.groomFamily,
    brideFamily: WEDDING_CONFIG.couple.brideFamily,
    dateDisplay: WEDDING_CONFIG.event.dateDisplay,
    hijriDate: WEDDING_CONFIG.event.hijriDate,
    timeDisplay: WEDDING_CONFIG.event.timeDisplay,
    scheduleNote: WEDDING_CONFIG.event.scheduleNote,
    watermarkLine1: wm1,
    watermarkLine2: wm2,
    watermarkLine3: wm3,
    venueName: WEDDING_CONFIG.venue.name,
    venueAddress: WEDDING_CONFIG.venue.address,
    venueNote: WEDDING_CONFIG.venue.note,
    invitationMessage: WEDDING_CONFIG.messages.invitation,
    closingMessage: WEDDING_CONFIG.messages.closing
  };

  document.querySelectorAll('[data-field]').forEach((el) => {
    const key = el.getAttribute('data-field');
    if (key && Object.prototype.hasOwnProperty.call(fieldMap, key)) {
      el.textContent = fieldMap[key];
    }
  });

  // Update page title only when real (non-placeholder) names are configured
  const hasRealNames =
    !WEDDING_CONFIG.couple.groomName.startsWith('[') &&
    !WEDDING_CONFIG.couple.brideName.startsWith('[');
  if (hasRealNames) {
    document.title = `${WEDDING_CONFIG.couple.groomName} & ${WEDDING_CONFIG.couple.brideName} | Wedding Invitation`;
  }
}

/* ==========================================================================
   4. OPTIONAL BACKGROUND MUSIC CONTROLLER (PLAY/PAUSE + MUTE/UNMUTE)
   ========================================================================== */

const AudioController = (() => {
  const audioEl = document.getElementById('bgAudio');
  const playBtn = document.getElementById('musicPlayBtn');
  const playLabel = document.getElementById('musicPlayLabel');
  const muteBtn = document.getElementById('musicMuteBtn');

  let isPlaying = false;
  let isMuted = false;
  let usingFallbackSynth = false;

  // Lightweight Web Audio gentle ambient fallback if audio file cannot decode
  let audioCtx = null;
  let masterGain = null;
  let synthInterval = null;
  let synthStep = 0;

  const AMBIENT_NOTES = [293.66, 349.23, 440.0, 523.25, 440.0, 392.0, 349.23, 329.63];

  function updateUI() {
    if (playBtn) {
      playBtn.setAttribute('aria-pressed', String(isPlaying));
      playBtn.setAttribute(
        'aria-label',
        isPlaying ? 'Pause background music' : 'Play background music'
      );
    }
    if (playLabel) {
      playLabel.textContent = isPlaying ? 'Pause' : 'Music';
    }
    if (muteBtn) {
      muteBtn.setAttribute('aria-pressed', String(isMuted));
      muteBtn.setAttribute(
        'aria-label',
        isMuted ? 'Unmute background music' : 'Mute background music'
      );
    }
  }

  function startFallbackSynth() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      ToastManager.show('Background audio is unavailable in this browser.');
      return false;
    }

    if (!audioCtx) {
      audioCtx = new AudioContextClass();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = isMuted ? 0 : 0.14;
      masterGain.connect(audioCtx.destination);
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const playPluck = () => {
      if (!audioCtx || !masterGain || !isPlaying) return;
      const now = audioCtx.currentTime;
      const freq = AMBIENT_NOTES[synthStep % AMBIENT_NOTES.length];
      synthStep += 1;

      const osc = audioCtx.createOscillator();
      const noteGain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.exponentialRampToValueAtTime(0.32, now + 0.08);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

      osc.connect(noteGain);
      noteGain.connect(masterGain);
      osc.start(now);
      osc.stop(now + 2.5);
    };

    usingFallbackSynth = true;
    isPlaying = true;
    playPluck();
    if (synthInterval) window.clearInterval(synthInterval);
    synthInterval = window.setInterval(playPluck, 1850);
    updateUI();
    return true;
  }

  function stopFallbackSynth() {
    if (synthInterval) {
      window.clearInterval(synthInterval);
      synthInterval = null;
    }
    if (audioCtx && audioCtx.state === 'running') {
      audioCtx.suspend();
    }
  }

  async function play() {
    if (isPlaying) return;

    if (audioEl && !usingFallbackSynth) {
      audioEl.volume = WEDDING_CONFIG.audio.defaultVolume;
      audioEl.muted = isMuted;
      try {
        await audioEl.play();
        isPlaying = true;
        updateUI();
        return;
      } catch (_err) {
        // Fallback to gentle Web Audio synthesizer if codec/file unavailable
      }
    }

    startFallbackSynth();
  }

  function pause() {
    if (!isPlaying) return;
    isPlaying = false;

    if (audioEl && !audioEl.paused) {
      audioEl.pause();
    }
    stopFallbackSynth();
    updateUI();
  }

  function togglePlay() {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }

  function toggleMute() {
    isMuted = !isMuted;
    if (audioEl) {
      audioEl.muted = isMuted;
    }
    if (masterGain && audioCtx) {
      masterGain.gain.setTargetAtTime(isMuted ? 0 : 0.14, audioCtx.currentTime, 0.04);
    }
    updateUI();
    ToastManager.show(isMuted ? 'Background music muted.' : 'Background music unmuted.', 2200);
  }

  function init() {
    if (audioEl) {
      audioEl.volume = WEDDING_CONFIG.audio.defaultVolume;
    }

    if (playBtn) {
      playBtn.addEventListener('click', togglePlay);
    }
    if (muteBtn) {
      muteBtn.addEventListener('click', toggleMute);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && isPlaying) {
        pause();
      }
    });

    window.addEventListener('pagehide', () => {
      if (isPlaying) pause();
    });

    updateUI();
  }

  return { init, play, pause };
})();

/* ==========================================================================
   5. STAGE 1 -> STAGE 2 -> STAGE 3: POCKETFOLD & VELLUM UNFOLDING SEQUENCE
   ========================================================================== */

const EnvelopeExperience = (() => {
  const stage = document.getElementById('envelopeStage');
  const folio = document.getElementById('envelopeInteractive');
  const openBtn = document.getElementById('openEnvelopeBtn');
  const musicOptIn = document.getElementById('openWithMusicToggle');
  const musicOptInLabel = document.querySelector('.music-opt-in');
  const mainInvitation = document.getElementById('mainInvitation');
  const mainContent = document.getElementById('mainContent');

  let state = 'closed'; // 'closed' | 'opening' | 'opened'
  let timers = [];

  function schedule(fn, delayMs) {
    const id = window.setTimeout(fn, delayMs);
    timers.push(id);
    return id;
  }

  function clearTimers() {
    timers.forEach((id) => window.clearTimeout(id));
    timers = [];
  }

  function finishOpening() {
    state = 'opened';
    if (stage) {
      stage.classList.add('is-hidden');
    }
    document.body.classList.remove('is-locked');
    if (mainInvitation) {
      mainInvitation.setAttribute('aria-hidden', 'false');
      mainInvitation.classList.add('is-visible');
    }
    if (mainContent) {
      mainContent.focus({ preventScroll: true });
    }
  }

  function open() {
    if (state !== 'closed' || !stage || !folio) return;
    state = 'opening';
    clearTimers();

    // Only start background music if the visitor explicitly opted in
    if (musicOptIn && musicOptIn.checked) {
      AudioController.play();
    }

    // Reduced-motion path: clean, calm immediate reveal
    if (prefersReducedMotion()) {
      stage.classList.add('is-transitioning');
      schedule(finishOpening, 160);
      return;
    }

    // Phase 1 (0ms): Antique brass wax seal lifts & cover UI fades cleanly away
    folio.classList.add('is-unsealing');

    // Phase 2 (280ms): Right frosted vellum folds back in 3D, left burgundy
    // pocketfold glides open with baby's breath, and wax seal rides onto left edge
    schedule(() => {
      folio.classList.add('is-unfolding');
    }, 280);

    // Phase 3 (520ms): Diagonal translucent vellum ribbons part outward to frame
    // the warm sunlit cotton parchment invitation card
    schedule(() => {
      folio.classList.add('is-vellum-parting');
    }, 520);

    // Phase 4 (1900ms): Smoothly bloom and crossfade into the full Stage 3 SPA
    schedule(() => {
      folio.classList.add('is-revealing');
      stage.classList.add('is-transitioning');
      document.body.classList.remove('is-locked');
      if (mainInvitation) {
        mainInvitation.setAttribute('aria-hidden', 'false');
        mainInvitation.classList.add('is-visible');
      }
    }, 1900);

    // Finalize DOM state (2650ms)
    schedule(finishOpening, 2650);
  }

  function replay() {
    if (!stage || !folio) return;
    clearTimers();
    state = 'closed';

    MobileNav.close();
    ToastManager.clear();

    window.scrollTo({ top: 0, behavior: 'auto' });

    folio.classList.remove(
      'is-unsealing',
      'is-unfolding',
      'is-vellum-parting',
      'is-revealing'
    );
    stage.classList.remove('is-transitioning', 'is-hidden');

    if (mainInvitation) {
      mainInvitation.classList.remove('is-visible');
      mainInvitation.setAttribute('aria-hidden', 'true');
    }
    document.body.classList.add('is-locked');

    if (openBtn) {
      openBtn.focus({ preventScroll: true });
    }
  }

  function init() {
    // Prevent toggling the optional music checkbox from accidentally triggering folio click
    if (musicOptInLabel) {
      musicOptInLabel.addEventListener('click', (event) => {
        event.stopPropagation();
      });
    }

    if (openBtn) {
      openBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        open();
      });
    }

    if (folio) {
      folio.addEventListener('click', open);
      folio.addEventListener('keydown', (event) => {
        if (event.target === folio && (event.key === 'Enter' || event.key === ' ')) {
          event.preventDefault();
          open();
        }
      });
    }

    ['replayBtnHeader', 'replayBtnMobile', 'replayBtnFooter', 'heroSealReplayBtn'].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener('click', replay);
    });

    const params = new URLSearchParams(window.location.search);
    if (params.get('opened') === '1') {
      finishOpening();
    }
  }

  return { init, open, replay };
})();

/* ==========================================================================
   6. LIVE COUNTDOWN & AUTOMATIC WEDDING-DAY CELEBRATION MESSAGE
   ========================================================================== */

const WeddingCountdown = (() => {
  const timerGrid = document.getElementById('countdownTimer');
  const previewNote = document.getElementById('countdownPreviewNote');
  const weddingDayBanner = document.getElementById('weddingDayBanner');

  const daysEl = document.getElementById('countdownDays');
  const hoursEl = document.getElementById('countdownHours');
  const minutesEl = document.getElementById('countdownMinutes');
  const secondsEl = document.getElementById('countdownSeconds');

  let intervalId = null;

  function resolveTargetDate() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('preview') === 'wedding-day') {
      return { targetMs: Date.now() - 1000, isPreview: false };
    }

    const configuredISO = WEDDING_CONFIG.event.weddingDateISO;
    if (configuredISO) {
      const parsed = Date.parse(configuredISO);
      if (!Number.isNaN(parsed)) {
        return { targetMs: parsed, isPreview: false };
      }
    }

    // Dynamic preview offset (no fake date displayed anywhere on page)
    const thirtyDaysMs = (30 * 24 * 60 * 60 + 5 * 60 * 60 + 18 * 60) * 1000;
    return { targetMs: Date.now() + thirtyDaysMs, isPreview: true };
  }

  function showWeddingDayState() {
    if (timerGrid) timerGrid.hidden = true;
    if (previewNote) previewNote.hidden = true;
    if (weddingDayBanner) weddingDayBanner.hidden = false;
    if (intervalId) {
      window.clearInterval(intervalId);
      intervalId = null;
    }
  }

  function pad(value) {
    return String(value).padStart(2, '0');
  }

  function init() {
    const { targetMs, isPreview } = resolveTargetDate();

    if (previewNote) {
      previewNote.hidden = !isPreview;
    }

    function renderTick() {
      const remainingMs = targetMs - Date.now();
      if (remainingMs <= 0) {
        showWeddingDayState();
        return;
      }

      const totalSeconds = Math.floor(remainingMs / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      if (daysEl) daysEl.textContent = pad(days);
      if (hoursEl) hoursEl.textContent = pad(hours);
      if (minutesEl) minutesEl.textContent = pad(minutes);
      if (secondsEl) secondsEl.textContent = pad(seconds);
    }

    renderTick();
    if (targetMs > Date.now()) {
      intervalId = window.setInterval(renderTick, 1000);
    }
  }

  return { init };
})();

/* ==========================================================================
   7. VENUE DIRECTIONS, COPY ADDRESS, CALENDAR & WEB SHARE WITH FALLBACK
   ========================================================================== */

const VenueAndShare = (() => {
  function formatCalendarDateUTC(isoString) {
    const d = new Date(isoString);
    if (Number.isNaN(d.getTime())) return null;
    return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  }

  function initMapsLink() {
    const mapsBtn = document.getElementById('mapsDirectionBtn');
    if (!mapsBtn) return;

    const url = WEDDING_CONFIG.venue.mapsUrl;
    if (isConfiguredUrl(url)) {
      mapsBtn.href = url.trim();
    } else {
      mapsBtn.href = '#venue';
      mapsBtn.removeAttribute('target');
      mapsBtn.addEventListener('click', (event) => {
        event.preventDefault();
        ToastManager.show('Add your Google Maps link in js/script.js (WEDDING_CONFIG.venue.mapsUrl) to enable directions.');
      });
    }
  }

  function initCopyAddress() {
    const copyBtn = document.getElementById('copyAddressBtn');
    const copyLabel = document.getElementById('copyAddressLabel');
    if (!copyBtn) return;

    let resetTimer = null;

    copyBtn.addEventListener('click', async () => {
      const fullAddress = `${WEDDING_CONFIG.venue.name}, ${WEDDING_CONFIG.venue.address}`;
      const ok = await copyTextToClipboard(fullAddress);

      if (ok) {
        if (copyLabel) copyLabel.textContent = 'Address Copied';
        ToastManager.show('Venue address copied to clipboard.');
        if (resetTimer) window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
          if (copyLabel) copyLabel.textContent = 'Copy Venue Address';
        }, 2500);
      } else {
        ToastManager.show('Could not copy automatically. Please copy the address manually.');
      }
    });
  }

  function initAddToCalendar() {
    const calBtn = document.getElementById('addToCalendarBtn');
    if (!calBtn) return;

    calBtn.addEventListener('click', () => {
      const startISO = WEDDING_CONFIG.event.weddingDateISO;
      if (!startISO) {
        ToastManager.show('Set weddingDateISO in js/script.js to enable Add to Google Calendar.');
        return;
      }

      const startUtc = formatCalendarDateUTC(startISO);
      const endUtc = WEDDING_CONFIG.event.weddingEndISO
        ? formatCalendarDateUTC(WEDDING_CONFIG.event.weddingEndISO)
        : formatCalendarDateUTC(new Date(Date.parse(startISO) + 3 * 3600 * 1000).toISOString());

      if (!startUtc || !endUtc) {
        ToastManager.show('Please check the weddingDateISO format in js/script.js.');
        return;
      }

      const params = new URLSearchParams({
        action: 'TEMPLATE',
        text: `Wedding Celebration of ${WEDDING_CONFIG.couple.groomName} & ${WEDDING_CONFIG.couple.brideName}`,
        dates: `${startUtc}/${endUtc}`,
        details: WEDDING_CONFIG.messages.invitation,
        location: `${WEDDING_CONFIG.venue.name}, ${WEDDING_CONFIG.venue.address}`
      });

      window.open(
        `https://calendar.google.com/calendar/render?${params.toString()}`,
        '_blank',
        'noopener,noreferrer'
      );
    });
  }

  function initSharing() {
    const shareBtn = document.getElementById('shareInvitationBtn');
    const copyUrlBtn = document.getElementById('copyUrlBtn');
    const copyUrlLabel = document.getElementById('copyUrlLabel');
    const fallbackPanel = document.getElementById('shareFallbackPanel');
    const whatsappLink = document.getElementById('shareWhatsappLink');
    const emailLink = document.getElementById('shareEmailLink');

    const canonicalUrl = getCanonicalUrl();
    const shareTitle = `Wedding Invitation — ${WEDDING_CONFIG.couple.groomName} & ${WEDDING_CONFIG.couple.brideName}`;
    const shareText = `Bismillah. You are warmly invited to the wedding celebration of ${WEDDING_CONFIG.couple.groomName} & ${WEDDING_CONFIG.couple.brideName}.`;

    if (whatsappLink) {
      whatsappLink.href = `https://wa.me/?text=${encodeURIComponent(`${shareText}\n${canonicalUrl}`)}`;
    }
    if (emailLink) {
      emailLink.href = `mailto:?subject=${encodeURIComponent(shareTitle)}&body=${encodeURIComponent(`${shareText}\n\nOpen the invitation: ${canonicalUrl}`)}`;
    }

    if (shareBtn) {
      shareBtn.addEventListener('click', async () => {
        if (navigator.share) {
          try {
            await navigator.share({
              title: shareTitle,
              text: shareText,
              url: canonicalUrl
            });
            ToastManager.show('Thank you for sharing our invitation.');
            return;
          } catch (err) {
            if (err && err.name === 'AbortError') return;
          }
        }

        const copied = await copyTextToClipboard(canonicalUrl);
        if (fallbackPanel) {
          fallbackPanel.hidden = false;
        }
        ToastManager.show(
          copied
            ? 'Invitation link copied! You can also share directly below.'
            : 'Use the share options below to share this invitation.'
        );
      });
    }

    if (copyUrlBtn) {
      let resetTimer = null;
      copyUrlBtn.addEventListener('click', async () => {
        const ok = await copyTextToClipboard(canonicalUrl);
        if (ok) {
          if (copyUrlLabel) copyUrlLabel.textContent = 'Link Copied';
          ToastManager.show('Invitation URL copied to clipboard.');
          if (resetTimer) window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(() => {
            if (copyUrlLabel) copyUrlLabel.textContent = 'Copy Invitation Link';
          }, 2500);
        } else {
          ToastManager.show('Could not copy URL automatically. Please copy from the address bar.');
        }
      });
    }
  }

  function init() {
    initMapsLink();
    initCopyAddress();
    initAddToCalendar();
    initSharing();
  }

  return { init };
})();

/* ==========================================================================
   8. MOBILE NAVIGATION, SCROLL REVEALS, FLOATING PETALS & BACK-TO-TOP
   ========================================================================== */

const MobileNav = (() => {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileNavDrawer');

  function close() {
    if (!menuBtn || !drawer) return;
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Open navigation menu');
    drawer.hidden = true;
  }

  function toggle() {
    if (!menuBtn || !drawer) return;
    const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
    const next = !isExpanded;
    menuBtn.setAttribute('aria-expanded', String(next));
    menuBtn.setAttribute('aria-label', next ? 'Close navigation menu' : 'Open navigation menu');
    drawer.hidden = !next;
  }

  function init() {
    if (!menuBtn || !drawer) return;
    menuBtn.addEventListener('click', toggle);

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', close);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') close();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 920) close();
    });
  }

  return { init, close };
})();

function initScrollRevealsAndNavigation() {
  const revealEls = document.querySelectorAll('.reveal-on-scroll');

  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-revealed'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px 40px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  const navLinks = Array.from(document.querySelectorAll('.desktop-nav a'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === id);
            });
          }
        });
      },
      { threshold: 0.35 }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  const backToTopBtn = document.getElementById('backToTopBtn');
  if (backToTopBtn) {
    const updateVisibility = () => {
      backToTopBtn.classList.toggle('is-visible', window.scrollY > 320);
    };

    window.addEventListener('scroll', updateVisibility, { passive: true });
    updateVisibility();

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth'
      });
    });
  }
}

function initFloatingPetals() {
  const container = document.getElementById('floatingPetals');
  if (!container || prefersReducedMotion()) return;

  const symbols = ['✦', '❀', '✧'];
  const count = 9;

  for (let i = 0; i < count; i += 1) {
    const mote = document.createElement('span');
    mote.className = 'petal';
    mote.textContent = symbols[i % symbols.length];
    mote.style.left = `${(i * 11 + 4) % 94}%`;
    mote.style.fontSize = `${10 + (i % 3) * 3}px`;
    mote.style.animationDuration = `${12 + (i % 5) * 2.4}s`;
    mote.style.animationDelay = `${-i * 2.1}s`;
    container.appendChild(mote);
  }
}

/* ==========================================================================
   9. APPLICATION BOOTSTRAP
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  populateInvitationContent();
  AudioController.init();
  EnvelopeExperience.init();
  WeddingCountdown.init();
  VenueAndShare.init();
  MobileNav.init();
  initScrollRevealsAndNavigation();
  initFloatingPetals();
});
