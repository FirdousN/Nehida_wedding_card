/**
 * Interactive Muslim Wedding Invitation — Modular Vanilla JavaScript
 * Deep Burgundy Velvet · Translucent Vellum · Blush Parchment · Antique Gold
 * Zero external dependencies · GitHub Pages compatible · Accessible
 *
 * HOW TO PERSONALIZE:
 * Update the values inside WEDDING_CONFIG below. All sections, wax seal
 * monogram, editorial date watermark, countdown, interactive blessings,
 * Google Maps directions, calendar invite, and share links update automatically.
 */

'use strict';

/* ==========================================================================
   1. CENTRALIZED WEDDING CONFIGURATION
   ========================================================================== */

const WEDDING_CONFIG = {
  couple: {
    groomName: 'Shabeer Faiz',
    groomShort: 'Shabeer',
    brideName: 'Nahida Zemeen',
    brideShort: 'Nahida',
    monogram: 'S & N',
    waxLeft: 'S',
    waxRight: 'N'
  },

  event: {
    dateDisplay: 'Sunday, 10 January 2027',
    // Optional Islamic date — leave empty '' to keep the row cleanly hidden
    hijriDate: '',
    timeDisplay: '11:00 AM – 2:30 PM',
    scheduleNote: 'Nikah Ceremony & Wedding Gathering',

    // Stacked editorial ghost watermark numerals (auto-derived from weddingDateISO)
    watermarkLines: ['10', '01', '27'],

    // ISO-8601 date-time strings (IST +05:30) for live countdown & Google Calendar
    weddingDateISO: '2027-01-10T11:00:00+05:30',
    weddingEndISO: '2027-01-10T14:30:00+05:30'
  },

  venue: {
    name: 'ALMA CONVENTION CENTER',
    address: 'Ootty Road, Nambikkolly – Kalloor Rd, Nambikolli, Sulthan Bathery',
    // Optional landmark / parking note — leave empty '' to hide
    note: '',
    mapsUrl: 'https://maps.app.goo.gl/53CYHRbcb6pbSJrz8?g_st=ac'
  },

  blessings: [
    {
      arabic: 'بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
      translit: 'Bārakallāhu lakumā wa bāraka ‘alaykumā wa jama‘a baynakumā fī khayr',
      translation: '“May Allah bless you both, send His blessings upon you, and unite you both in goodness.”',
      reference: 'Prophetic Wedding Du‘a'
    },
    {
      arabic: 'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً',
      translit: '',
      translation: '“And of His signs is that He created for you from yourselves mates that you may find tranquility in them; and He placed between you affection and mercy.”',
      reference: 'Surah Ar-Rum · 30:21'
    }
  ],

  messages: {
    invitation:
      'With immense gratitude to Allah (SWT), we joyfully invite you to join us as we begin our new chapter together. Your gracious presence and heartfelt prayers (du‘a) will make this blessed occasion truly unforgettable.',
    welcomeSubline: 'Together with our loving families, we warmly welcome you',
    closing:
      'Your presence, warm wishes, and sincere prayers mean the world to us. We look forward to celebrating this blessed day with you, Insha’Allah.'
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

  function show(message, durationMs = 3200) {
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
    brideName: WEDDING_CONFIG.couple.brideName,
    brideShort: WEDDING_CONFIG.couple.brideShort,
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
    welcomeSubline: WEDDING_CONFIG.messages.welcomeSubline,
    closingMessage: WEDDING_CONFIG.messages.closing
  };

  document.querySelectorAll('[data-field]').forEach((el) => {
    const key = el.getAttribute('data-field');
    if (key && Object.prototype.hasOwnProperty.call(fieldMap, key)) {
      el.textContent = fieldMap[key] || '';
    }
  });

  // Automatically hide optional rows when their configured value is empty
  document.querySelectorAll('[data-optional-row]').forEach((row) => {
    const key = row.getAttribute('data-optional-row');
    const val = key && Object.prototype.hasOwnProperty.call(fieldMap, key) ? fieldMap[key] : '';
    row.hidden = !String(val || '').trim();
  });

  const { groomName, brideName } = WEDDING_CONFIG.couple;
  if (groomName && brideName) {
    document.title = `${groomName} & ${brideName} | Wedding Invitation`;
  }
}

/* ==========================================================================
   4. INTERACTIVE ISLAMIC BLESSING SWITCHER & "SAY AMEEN" MICRO-INTERACTION
   ========================================================================== */

const BlessingCard = (() => {
  const tabs = Array.from(document.querySelectorAll('[data-blessing-index]'));
  const display = document.getElementById('blessingDisplay');
  const arabicEl = document.getElementById('blessingArabic');
  const translitEl = document.getElementById('blessingTranslit');
  const translationEl = document.getElementById('blessingTranslation');
  const refEl = document.getElementById('blessingReference');
  const duaBtn = document.getElementById('sendDuaBtn');
  const duaLabel = document.getElementById('sendDuaLabel');

  let activeIndex = 0;
  let switchTimer = null;

  function renderBlessing(index, animate = true) {
    const item = WEDDING_CONFIG.blessings[index];
    if (!item || !display) return;

    const applyText = () => {
      if (arabicEl) arabicEl.textContent = item.arabic;
      if (translitEl) {
        translitEl.textContent = item.translit || '';
        translitEl.hidden = !item.translit;
      }
      if (translationEl) translationEl.textContent = item.translation;
      if (refEl) refEl.textContent = item.reference;
    };

    tabs.forEach((tab) => {
      const tabIdx = Number(tab.getAttribute('data-blessing-index'));
      const isSelected = tabIdx === index;
      tab.classList.toggle('is-active', isSelected);
      tab.setAttribute('aria-selected', String(isSelected));
    });

    if (!animate || prefersReducedMotion()) {
      applyText();
      return;
    }

    if (switchTimer) window.clearTimeout(switchTimer);
    display.classList.add('is-switching');
    switchTimer = window.setTimeout(() => {
      applyText();
      display.classList.remove('is-switching');
    }, 180);
  }

  function spawnDuaSparkles() {
    if (!duaBtn || prefersReducedMotion()) return;
    const container = duaBtn.parentElement;
    if (!container) return;

    const glyphs = ['✦', '✧', '❀', '✦', '✧', '❀'];
    glyphs.forEach((glyph, idx) => {
      const spark = document.createElement('span');
      spark.className = 'dua-sparkle';
      spark.setAttribute('aria-hidden', 'true');
      spark.textContent = glyph;
      const spreadX = (idx - (glyphs.length - 1) / 2) * 26;
      const liftY = -(36 + (idx % 3) * 14);
      spark.style.setProperty('--dx', `${spreadX}px`);
      spark.style.setProperty('--dy', `${liftY}px`);
      container.appendChild(spark);
      window.setTimeout(() => {
        if (spark.parentNode === container) container.removeChild(spark);
      }, 1100);
    });
  }

  function init() {
    renderBlessing(0, false);

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const nextIdx = Number(tab.getAttribute('data-blessing-index'));
        if (nextIdx === activeIndex) return;
        activeIndex = nextIdx;
        renderBlessing(activeIndex, true);
      });
    });

    if (duaBtn) {
      duaBtn.addEventListener('click', () => {
        duaBtn.setAttribute('aria-pressed', 'true');
        if (duaLabel) {
          duaLabel.textContent = 'Ameen · Du‘a Sent ✓';
        }
        spawnDuaSparkles();
        ToastManager.show(
          `Ameen — thank you for your prayers for ${WEDDING_CONFIG.couple.groomShort} & ${WEDDING_CONFIG.couple.brideShort}.`
        );
      });
    }
  }

  return { init };
})();

/* ==========================================================================
   5. OPTIONAL BACKGROUND MUSIC CONTROLLER (PLAY/PAUSE + MUTE/UNMUTE)
   ========================================================================== */

const AudioController = (() => {
  const audioEl = document.getElementById('bgAudio');
  const playBtn = document.getElementById('musicPlayBtn');
  const playLabel = document.getElementById('musicPlayLabel');
  const muteBtn = document.getElementById('musicMuteBtn');

  let isPlaying = false;
  let isMuted = false;
  let usingFallbackSynth = false;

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

    if (playBtn) playBtn.addEventListener('click', togglePlay);
    if (muteBtn) muteBtn.addEventListener('click', toggleMute);

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && isPlaying) pause();
    });

    window.addEventListener('pagehide', () => {
      if (isPlaying) pause();
    });

    updateUI();
  }

  return { init, play, pause };
})();

/* ==========================================================================
   6. STAGE 1 -> STAGE 2 -> STAGE 3: POCKETFOLD & WAX SEAL UNFOLDING
   ========================================================================== */

const EnvelopeExperience = (() => {
  const stage = document.getElementById('envelopeStage');
  const folio = document.getElementById('envelopeInteractive');
  const openBtn = document.getElementById('openEnvelopeBtn');
  const musicOptIn = document.getElementById('openWithMusicToggle');
  const musicOptInLabel = document.querySelector('.music-opt-in');
  const mainInvitation = document.getElementById('mainInvitation');
  const mainContent = document.getElementById('mainContent');

  let state = 'closed';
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
    if (stage) stage.classList.add('is-hidden');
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

    if (musicOptIn && musicOptIn.checked) {
      AudioController.play();
    }

    if (prefersReducedMotion()) {
      stage.classList.add('is-transitioning');
      schedule(finishOpening, 160);
      return;
    }

    // Phase 1: Wax seal lifts & cover UI fades away
    folio.classList.add('is-unsealing');

    // Phase 2: Right vellum folds back & left burgundy pocketfold opens
    schedule(() => {
      folio.classList.add('is-unfolding');
    }, 280);

    // Phase 3: Diagonal vellum ribbons part outward
    schedule(() => {
      folio.classList.add('is-vellum-parting');
    }, 520);

    // Phase 4: Smooth crossfade into the invitation
    schedule(() => {
      folio.classList.add('is-revealing');
      stage.classList.add('is-transitioning');
      document.body.classList.remove('is-locked');
      if (mainInvitation) {
        mainInvitation.setAttribute('aria-hidden', 'false');
        mainInvitation.classList.add('is-visible');
      }
    }, 1850);

    schedule(finishOpening, 2550);
  }

  function replay() {
    if (!stage || !folio) return;
    clearTimers();
    state = 'closed';

    MobileNav.close();
    ToastManager.clear();
    window.scrollTo({ top: 0, behavior: 'auto' });

    folio.classList.remove('is-unsealing', 'is-unfolding', 'is-vellum-parting', 'is-revealing');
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
    if (musicOptInLabel) {
      musicOptInLabel.addEventListener('click', (event) => event.stopPropagation());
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
   7. LIVE COUNTDOWN & AUTOMATIC WEDDING-DAY MESSAGE
   ========================================================================== */

const WeddingCountdown = (() => {
  const timerGrid = document.getElementById('countdownTimer');
  const weddingDayBanner = document.getElementById('weddingDayBanner');
  const daysEl = document.getElementById('countdownDays');
  const hoursEl = document.getElementById('countdownHours');
  const minutesEl = document.getElementById('countdownMinutes');
  const secondsEl = document.getElementById('countdownSeconds');

  let intervalId = null;

  function resolveTargetMs() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('preview') === 'wedding-day') {
      return Date.now() - 1000;
    }

    const parsed = Date.parse(WEDDING_CONFIG.event.weddingDateISO || '');
    return Number.isNaN(parsed) ? Date.now() + 30 * 86400 * 1000 : parsed;
  }

  function showWeddingDayState() {
    if (timerGrid) timerGrid.hidden = true;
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
    const targetMs = resolveTargetMs();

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
   8. VENUE DIRECTIONS, COPY ADDRESS, GOOGLE CALENDAR & WEB SHARE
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
        ToastManager.show('Add your Google Maps link in js/script.js to enable directions.');
      });
    }
  }

  function initCopyAddress() {
    const copyBtn = document.getElementById('copyAddressBtn');
    const addressTrigger = document.getElementById('venueAddressCopyTrigger');
    const copyLabel = document.getElementById('copyAddressLabel');
    let resetTimer = null;

    async function handleCopyAddress() {
      const fullAddress = `${WEDDING_CONFIG.venue.name}, ${WEDDING_CONFIG.venue.address}`;
      const ok = await copyTextToClipboard(fullAddress);

      if (ok) {
        if (copyLabel) copyLabel.textContent = 'Address Copied ✓';
        ToastManager.show('Venue address copied to clipboard.');
        if (resetTimer) window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
          if (copyLabel) copyLabel.textContent = 'Copy Venue Address';
        }, 2500);
      } else {
        ToastManager.show('Could not copy automatically. Please copy the address manually.');
      }
    }

    if (copyBtn) copyBtn.addEventListener('click', handleCopyAddress);
    if (addressTrigger) addressTrigger.addEventListener('click', handleCopyAddress);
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
        text: `Wedding of ${WEDDING_CONFIG.couple.groomName} & ${WEDDING_CONFIG.couple.brideName}`,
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
    const coupleLine = `${WEDDING_CONFIG.couple.groomName} & ${WEDDING_CONFIG.couple.brideName}`;
    const shareTitle = `Wedding Invitation — ${coupleLine}`;
    const shareText = `You are warmly invited to the Nikah & Wedding of ${coupleLine} on ${WEDDING_CONFIG.event.dateDisplay} (${WEDDING_CONFIG.event.timeDisplay}) at ${WEDDING_CONFIG.venue.name}.`;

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
        if (fallbackPanel) fallbackPanel.hidden = false;
        ToastManager.show(
          copied
            ? 'Invitation link copied! Share via WhatsApp or Email.'
            : 'Use WhatsApp or Copy Link to share this invitation.'
        );
      });
    }

    if (copyUrlBtn) {
      let resetTimer = null;
      copyUrlBtn.addEventListener('click', async () => {
        const ok = await copyTextToClipboard(canonicalUrl);
        if (ok) {
          if (copyUrlLabel) copyUrlLabel.textContent = 'Link Copied ✓';
          ToastManager.show('Invitation link copied to clipboard.');
          if (resetTimer) window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(() => {
            if (copyUrlLabel) copyUrlLabel.textContent = 'Copy Link';
          }, 2500);
        } else {
          ToastManager.show('Could not copy automatically. Please copy from the address bar.');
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
   9. MOBILE NAVIGATION, SCROLL REVEALS, FLOATING PETALS & BACK-TO-TOP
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
    const next = menuBtn.getAttribute('aria-expanded') !== 'true';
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
      { threshold: 0.05, rootMargin: '0px 0px 30px 0px' }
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
      { threshold: 0.3 }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  const backToTopBtn = document.getElementById('backToTopBtn');
  if (backToTopBtn) {
    const updateVisibility = () => {
      backToTopBtn.classList.toggle('is-visible', window.scrollY > 280);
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
   10. APPLICATION BOOTSTRAP
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  populateInvitationContent();
  BlessingCard.init();
  AudioController.init();
  EnvelopeExperience.init();
  WeddingCountdown.init();
  VenueAndShare.init();
  MobileNav.init();
  initScrollRevealsAndNavigation();
  initFloatingPetals();
});
