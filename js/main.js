/* ==========================================================================
   ĐẶNG THỦY LINH — PORTFOLIO INTERACTIVITY
   Music Player (Passacaglia - Handel Halvorsen), Piano & Interactive Slots
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const navLinks = document.getElementById('nav-links');

  const curtain = document.getElementById('welcome-curtain');
  const enterMusicBtn = document.getElementById('enter-with-music');
  const enterSilentBtn = document.getElementById('enter-silently');

  const cvModal = document.getElementById('cv-modal');

  // ========================================================================
  // 1. HEADER SCROLL, PROGRESS BAR, HERO PARALLAX & ACTIVE NAV
  // ========================================================================
  const progressEl = document.getElementById('scroll-progress');
  const heroEl = document.getElementById('hero');
  const heroAbstract = document.querySelector('.hero-abstract-art');
  const heroPortraitWrap = document.querySelector('.hero-portrait-wrap');
  const heroFloralLeft = document.querySelector('.hero-floral-left');
  const heroFloralRight = document.querySelector('.hero-floral-right');
  const heroPianoBg = document.querySelector('.hero-piano-bg');
  const heroScrollCue = document.getElementById('hero-scroll-cue');
  const sectionBackdrops = Array.from(document.querySelectorAll('.section-piano-backdrop'));
  const sectionAnchors = Array.from(document.querySelectorAll('main > section[id]'));
  const navAnchorLinks = Array.from(document.querySelectorAll('#nav-links a[href^="#"]'));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let scrollTicking = false;

  const updateScrollEffects = () => {
    const scrollY = window.scrollY || window.pageYOffset;

    if (scrollY > 36) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }

    // Top reading progress hairline
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressEl && docHeight > 0) {
      const ratio = Math.min(1, Math.max(0, scrollY / docHeight));
      progressEl.style.transform = `scaleX(${ratio})`;
    }

    // Subtle Hero parallax depth while Hero is near viewport
    const heroHeight = heroEl ? heroEl.offsetHeight : 900;
    if (!prefersReducedMotion && scrollY > 2 && scrollY <= heroHeight + 120) {
      if (heroAbstract) heroAbstract.style.transform = `translate3d(0, ${(scrollY * 0.14).toFixed(1)}px, 0)`;
      if (heroPortraitWrap) heroPortraitWrap.style.transform = `translate3d(0, ${(scrollY * 0.08).toFixed(1)}px, 0)`;
      if (heroFloralLeft) heroFloralLeft.style.transform = `translate3d(0, ${(scrollY * 0.18).toFixed(1)}px, 0)`;
      if (heroFloralRight) heroFloralRight.style.transform = `translate3d(0, ${(scrollY * 0.12).toFixed(1)}px, 0)`;
      if (heroPianoBg) heroPianoBg.style.transform = `translate3d(0, ${(scrollY * 0.06).toFixed(1)}px, 0)`;
    } else if (scrollY <= 2 || prefersReducedMotion) {
      [heroAbstract, heroPortraitWrap, heroFloralLeft, heroFloralRight, heroPianoBg].forEach((el) => {
        if (el) el.style.transform = '';
      });
    }

    // Subtle scroll depth for piano-themed lower section backdrops
    if (!prefersReducedMotion) {
      const vh = window.innerHeight;
      sectionBackdrops.forEach((bg) => {
        const rect = bg.parentElement.getBoundingClientRect();
        if (rect.bottom >= 0 && rect.top <= vh) {
          const offset = (rect.top * -0.06).toFixed(1);
          bg.style.transform = `translate3d(0, ${offset}px, 0)`;
        }
      });
    } else {
      sectionBackdrops.forEach((bg) => {
        bg.style.transform = '';
      });
    }

    if (heroScrollCue) {
      heroScrollCue.style.opacity = String(Math.max(0, 0.85 - scrollY / 240));
    }

    // Active section highlight in navbar
    const probeY = scrollY + window.innerHeight * 0.35;
    let activeId = '';
    for (const sec of sectionAnchors) {
      if (sec.offsetTop <= probeY) {
        activeId = sec.id;
      }
    }
    navAnchorLinks.forEach((link) => {
      link.classList.toggle('is-current', link.getAttribute('href') === `#${activeId}`);
    });

    scrollTicking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateScrollEffects);
      }
    },
    { passive: true }
  );
  updateScrollEffects();

  menuToggle?.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  // ========================================================================
  // 2. SCROLL REVEAL OBSERVER
  // ========================================================================
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  // ========================================================================
  // 3. CV MODAL
  // ========================================================================
  const openCvModal = () => {
    cvModal.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeCvModal = () => {
    cvModal.hidden = true;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-open-cv]').forEach((btn) => {
    btn.addEventListener('click', openCvModal);
  });

  document.querySelectorAll('[data-close-cv]').forEach((btn) => {
    btn.addEventListener('click', closeCvModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !cvModal.hidden) {
      closeCvModal();
    }
  });

  // ========================================================================
  // 4. VINYL MUSIC PLAYER (Passacaglia - Handel Halvorsen)
  // ========================================================================
  const playerBox = document.getElementById('music-player');
  const playerToggle = document.getElementById('player-toggle');
  const playerStatusText = document.getElementById('player-status-text');
  const playerExpand = document.getElementById('player-expand');
  const playerDrawer = document.getElementById('player-drawer');
  const volumeSlider = document.getElementById('volume-slider');
  const bgAudio = document.getElementById('bg-audio');
  const audioHint = document.getElementById('audio-source-hint');
  const customAudioInput = document.getElementById('custom-audio-input');

  let isPlaying = false;
  let mp3Available = false;
  let synthCtx = null;
  let synthMasterGain = null;
  let synthTimer = null;

  // Check if assets/audio/passacaglia.m4a exists cleanly
  const checkLocalAudio = async () => {
    try {
      const res = await fetch('assets/audio/passacaglia.m4a', { method: 'HEAD' });
      if (res.ok) {
        mp3Available = true;
        audioHint.textContent = 'Playing Passacaglia - Handel Halvorsen';
      } else {
        mp3Available = false;
        audioHint.textContent =
          'Add assets/audio/passacaglia.m4a or pick a local audio file.';
      }
    } catch {
      mp3Available = false;
      audioHint.textContent =
        'Ambient fallback ready. Choose a local audio file below.';
    }
  };
  checkLocalAudio();

  // Gentle Dream-Pop Web Audio Synth (inspired by slow reverb dream-pop chords)
  const startAmbientSynth = () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!synthCtx) {
      synthCtx = new AudioCtx();
      synthMasterGain = synthCtx.createGain();
      synthMasterGain.gain.value = parseFloat(volumeSlider.value) * 0.22;

      const filter = synthCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 820;

      synthMasterGain.connect(filter);
      filter.connect(synthCtx.destination);
    }
    if (synthCtx.state === 'suspended') {
      synthCtx.resume();
    }

    // Lush slow progression: Cmaj7 -> Am9 -> Fmaj7 -> G6
    const chords = [
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 261.63, 329.63, 493.88],
      [174.61, 220.0, 261.63, 329.63],
      [196.0, 246.94, 293.66, 329.63],
    ];
    let step = 0;

    const triggerChord = () => {
      if (!isPlaying || mp3Available) return;
      const now = synthCtx.currentTime;
      const freqs = chords[step % chords.length];
      step++;

      freqs.forEach((f, idx) => {
        const osc = synthCtx.createOscillator();
        const noteGain = synthCtx.createGain();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(f, now);
        osc.detune.setValueAtTime((idx - 1.5) * 4, now);

        noteGain.gain.setValueAtTime(0.0001, now);
        noteGain.gain.linearRampToValueAtTime(0.18 / freqs.length, now + 1.2);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 4.4);

        osc.connect(noteGain);
        noteGain.connect(synthMasterGain);
        osc.start(now);
        osc.stop(now + 4.5);
      });
    };

    triggerChord();
    clearInterval(synthTimer);
    synthTimer = setInterval(triggerChord, 4200);
  };

  const stopAmbientSynth = () => {
    clearInterval(synthTimer);
    if (synthCtx && synthCtx.state === 'running') {
      synthCtx.suspend();
    }
  };

  const setPlayingUI = (playing, label) => {
    isPlaying = playing;
    playerBox.classList.toggle('is-playing', playing);
    playerStatusText.textContent = playing ? label || 'Now Playing' : 'Paused';
  };

  const startPlayback = async () => {
    bgAudio.volume = parseFloat(volumeSlider.value);
    try {
      await bgAudio.play();
      mp3Available = true;
      setPlayingUI(true, 'Now Playing');
      return;
    } catch {
      // Fall through to ambient synth only if audio source is unavailable
    }
    setPlayingUI(true, 'Ambient Mode');
    startAmbientSynth();
  };

  const pausePlayback = () => {
    bgAudio.pause();
    stopAmbientSynth();
    setPlayingUI(false, 'Paused');
  };

  playerToggle?.addEventListener('click', () => {
    if (isPlaying) {
      pausePlayback();
    } else {
      startPlayback();
    }
  });

  playerExpand?.addEventListener('click', () => {
    playerDrawer.hidden = !playerDrawer.hidden;
  });

  volumeSlider?.addEventListener('input', (e) => {
    const val = parseFloat(e.target.value);
    bgAudio.volume = val;
    if (synthMasterGain && synthCtx) {
      synthMasterGain.gain.setTargetAtTime(val * 0.22, synthCtx.currentTime, 0.05);
    }
  });

  customAudioInput?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    stopAmbientSynth();
    bgAudio.src = objectUrl;
    mp3Available = true;
    audioHint.textContent = `Loaded: ${file.name}`;
    startPlayback();
  });

  // Welcome Curtain triggers
  const dismissCurtain = () => {
    curtain.classList.add('is-hidden');
  };

  enterMusicBtn?.addEventListener('click', () => {
    dismissCurtain();
    startPlayback();
  });

  enterSilentBtn?.addEventListener('click', () => {
    dismissCurtain();
  });

  // ========================================================================
  // 5. INTERACTIVE PHOTO SLOTS (Disk Assets + Local Browser Preview)
  // ========================================================================
  const resizeImageToDataUrl = (file, maxWidth = 1200) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const scale = Math.min(1, maxWidth / img.width);
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const preserveAlpha =
            file.type === 'image/png' ||
            file.type === 'image/webp' ||
            file.type === 'image/svg+xml';
          resolve(
            preserveAlpha
              ? canvas.toDataURL('image/png')
              : canvas.toDataURL('image/jpeg', 0.86)
          );
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });

  document.querySelectorAll('.photo-slot').forEach((slot) => {
    const slotId = slot.dataset.slotId;
    const imgEl = slot.querySelector('.slot-img');
    const fileInput = slot.querySelector('input[type="file"]');
    const clearBtn = slot.querySelector('.slot-clear-btn');
    const placeholder = slot.querySelector('.slot-placeholder');
    const storageKey = `dtl_portfolio_photo_${slotId}`;

    const applyImage = (src) => {
      imgEl.src = src;
      slot.classList.add('has-image');
      if (clearBtn) clearBtn.hidden = false;
    };

    const resetSlot = () => {
      localStorage.removeItem(storageKey);
      imgEl.removeAttribute('src');
      slot.classList.remove('has-image');
      if (clearBtn) clearBtn.hidden = true;
      if (fileInput) fileInput.value = '';
    };

    const saved = localStorage.getItem(storageKey);
    if (saved) {
      applyImage(saved);
    }

    placeholder?.addEventListener('click', () => {
      fileInput?.click();
    });

    fileInput?.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const dataUrl = await resizeImageToDataUrl(file);
        try {
          localStorage.setItem(storageKey, dataUrl);
        } catch {
          // Storage full fallback: still preview for this session
        }
        applyImage(dataUrl);
      } catch {
        // Ignore invalid image files
      }
    });

    clearBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      resetSlot();
    });
  });

  // ========================================================================
  // 6. INTERACTIVE GRAND PIANO (Mouse, Touch & Keyboard)
  // ========================================================================
  const pianoKeys = Array.from(document.querySelectorAll('#piano-keyboard [data-note]'));
  const noteReadout = document.getElementById('piano-active-note');
  const sustainBtn = document.getElementById('piano-sustain-btn');
  const demoBtn = document.getElementById('piano-demo-btn');

  let pianoCtx = null;
  let pianoSustain = true;
  let demoRunning = false;

  const ensurePianoCtx = () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!pianoCtx) {
      pianoCtx = new AudioCtx();
    }
    if (pianoCtx.state === 'suspended') {
      pianoCtx.resume();
    }
    return pianoCtx;
  };

  const playGrandPianoNote = (freq, noteName, keyEl) => {
    const ctx = ensurePianoCtx();
    if (!ctx) return;

    const now = ctx.currentTime;
    const duration = pianoSustain ? 2.4 : 0.75;

    const masterGain = ctx.createGain();
    const bodyFilter = ctx.createBiquadFilter();
    bodyFilter.type = 'lowpass';
    bodyFilter.frequency.setValueAtTime(Math.min(4800, freq * 7.5), now);
    bodyFilter.frequency.exponentialRampToValueAtTime(Math.max(600, freq * 2.1), now + duration * 0.85);

    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(0.42, now + 0.008);
    masterGain.gain.exponentialRampToValueAtTime(0.14, now + 0.18);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    bodyFilter.connect(masterGain);
    masterGain.connect(ctx.destination);

    // Harmonics for rich acoustic grand-piano timbre
    const partials = [
      { ratio: 1, type: 'triangle', amp: 0.68 },
      { ratio: 2, type: 'sine', amp: 0.24 },
      { ratio: 3, type: 'sine', amp: 0.09 },
      { ratio: 4, type: 'sine', amp: 0.04 },
    ];

    partials.forEach((p) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = p.type;
      osc.frequency.setValueAtTime(freq * p.ratio, now);
      if (p.ratio === 2) osc.detune.setValueAtTime(1.5, now);
      g.gain.value = p.amp;
      osc.connect(g);
      g.connect(bodyFilter);
      osc.start(now);
      osc.stop(now + duration + 0.05);
    });

    if (noteReadout) noteReadout.textContent = noteName;
    if (keyEl) {
      keyEl.classList.add('is-active');
      setTimeout(() => keyEl.classList.remove('is-active'), 240);
    }
  };

  pianoKeys.forEach((keyEl) => {
    const freq = parseFloat(keyEl.dataset.freq);
    const note = keyEl.dataset.note;
    keyEl.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      playGrandPianoNote(freq, note, keyEl);
    });
  });

  // Keyboard mapping for desktop play
  const kbdMap = new Map();
  pianoKeys.forEach((keyEl) => {
    const k = keyEl.dataset.kbd;
    if (k) kbdMap.set(k.toLowerCase(), keyEl);
  });

  document.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    const keyEl = kbdMap.get(e.key.toLowerCase());
    if (keyEl) {
      playGrandPianoNote(parseFloat(keyEl.dataset.freq), keyEl.dataset.note, keyEl);
    }
  });

  sustainBtn?.addEventListener('click', () => {
    pianoSustain = !pianoSustain;
    sustainBtn.classList.toggle('is-active', pianoSustain);
    sustainBtn.setAttribute('aria-pressed', String(pianoSustain));
    sustainBtn.textContent = pianoSustain ? 'Sustain: On' : 'Sustain: Off';
  });

  demoBtn?.addEventListener('click', () => {
    if (demoRunning) return;
    demoRunning = true;
    const melody = [
      ['C4', 0], ['E4', 280], ['G4', 560], ['B4', 840],
      ['C5', 1140], ['B4', 1480], ['G4', 1800], ['E4', 2120],
      ['F4', 2500], ['A4', 2780], ['C5', 3060], ['E5', 3360],
      ['D5', 3760], ['B4', 4100], ['G4', 4420], ['C5', 4800],
    ];
    melody.forEach(([noteName, delay]) => {
      setTimeout(() => {
        const keyEl = pianoKeys.find((el) => el.dataset.note === noteName);
        if (keyEl) {
          playGrandPianoNote(parseFloat(keyEl.dataset.freq), noteName, keyEl);
        }
      }, delay);
    });
    setTimeout(() => {
      demoRunning = false;
    }, 5200);
  });

  // ========================================================================
  // 7. CONTACT FORM (Mailto Composition + Confirmation)
  // ========================================================================
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('sender-name').value.trim();
    const email = document.getElementById('sender-email').value.trim();
    const msg = document.getElementById('sender-message').value.trim();

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${msg}`);
    window.location.href = `mailto:thuylinhdangdtl@gmail.com?subject=${subject}&body=${body}`;

    formStatus.textContent =
      'Opening your email client to send your message to Đặng Thủy Linh. Thank you for reaching out!';
    contactForm.reset();
  });
});
