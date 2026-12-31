/* =====================================================================
   YEAR WRAPPED — app logic (ES module, vanilla JS)
   Content imported from data.js (WRAPPED_DATA). This file never
   writes story/photo/vault content back into data.js.
   ===================================================================== */
import { WRAPPED_DATA, computeTotalDays, validateWrappedData } from "./data.js";

  var STORAGE_KEY = "year_wrapped_vault_v1";
  var MAX_ATTEMPTS = 3;
  var LOCKOUT_MS = 3600000; /* 1 hour */
  /* Full-page transition durations (exit/enter) are defined with the
     state machine below, where reduced-motion is known. */

  var data = WRAPPED_DATA;
  var months = Array.isArray(data.months) ? data.months : [];
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- tiny DOM helpers ---------- */
  function $(id) { return document.getElementById(id); }
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  /* ---------- validate + internal total (homepage renders no stat) ---------- */
  var report = validateWrappedData(data);
  if (report.errors.length || report.warnings.length) {
    console.warn("[Year Wrapped] data issues:", report.errors, report.warnings);
  }
  var totalDays = computeTotalDays(data);
  void totalDays; /* retained for internal logic checks; not rendered on #screen-home */

  /* =====================================================================
     AUDIO — persistent, unlocked only by the CTA tap. Slide changes,
     Back/Next and the toggle never reload or reset playback position.
     ===================================================================== */
  var audio = $("bg-audio");
  var audioToggle = $("audio-toggle");
  var audioLabel = $("audio-toggle-label");
  var audioFadeTimer = null;
  var audioStarted = false;
  var spareAudio = $("bg-audio-2");
  var activeAudio = audio; /* ping-pong pair: overlapping crossfades on month switch */
  var crossfadeTimer = null;
  var crossfading = false;
  var vaultAudioLock = false; /* while true, only the secret track may play */
  var pendingSwitchData = null; /* latest month requested mid-crossfade */
  var FALLBACK_AUDIO = "./audio/song.mp3";
  var currentAudioSrc = FALLBACK_AUDIO; /* matches the markup src */
  var pendingAudioSrc = "";
  var audioFallbackTried = false;
  var forceFadeIn = false;

  /* Single pill toggle: "Play Song" (off) / "Playing" / "Unavailable", with a dot indicator. */
  function setToggle(state) {
    if (audioLabel) {
      audioLabel.textContent = state === "playing" ? "Playing"
        : state === "unavailable" ? "Unavailable" : "Play Song";
    }
    audioToggle.setAttribute("aria-pressed", state === "playing" ? "true" : "false");
    audioToggle.classList.toggle("is-playing", state === "playing");
    audioToggle.classList.toggle("is-unavailable", state === "unavailable");
  }

  function fadeAudioIn() {
    if (!activeAudio) return;
    if (audioFadeTimer) { clearInterval(audioFadeTimer); audioFadeTimer = null; }
    activeAudio.volume = 0;
    audioFadeTimer = setInterval(function () {
      if (activeAudio.volume < 0.85) {
        activeAudio.volume = Math.min(0.85, Math.round((activeAudio.volume + 0.05) * 100) / 100);
      } else {
        clearInterval(audioFadeTimer);
        audioFadeTimer = null;
      }
    }, 60);
  }

  function playAudio() {
    if (!activeAudio) return;
    if (currentAudioSrc && activeAudio.getAttribute("src") !== currentAudioSrc) {
      activeAudio.src = currentAudioSrc;
    }
    var firstPlay = !audioStarted || forceFadeIn;
    forceFadeIn = false;
    var promise;
    try {
      promise = activeAudio.play();
    } catch (err) {
      if (err && err.name === "AbortError") return; /* superseded by a newer play/src change */
      if (err && err.name === "NotAllowedError") { setToggle("off"); return; } /* needs a tap — recoverable, not "Unavailable" */
      if (!tryAudioFallback()) setToggle("unavailable");
      return;
    }
    if (promise && typeof promise.then === "function") {
      promise.then(function () {
        audioStarted = true;
        setToggle("playing");
        if (firstPlay) fadeAudioIn();
      }).catch(function (err) {
        if (err && err.name === "AbortError") return; /* interrupted by a newer switch — that call owns playback now */
        if (err && err.name === "NotAllowedError") { setToggle("off"); return; } /* autoplay-blocked: pill tap retries */
        /* Missing month track: retry the global fallback once, then give up quietly. */
        if (!tryAudioFallback()) setToggle("unavailable");
      });
    } else {
      audioStarted = true;
      setToggle("playing");
      if (firstPlay) fadeAudioIn();
    }
  }

  /* Stop = pause + rewind to the start, so the next play begins the song anew.
     Triggered by tapping the pill while Playing — page turns never call this. */
  function stopAudio() {
    if (crossfading) {
      /* Settle on the incoming track so the next play starts this month's song. */
      currentAudioSrc = pendingAudioSrc || currentAudioSrc;
      activeAudio = spareAudio;
      spareAudio = null;
      crossfading = false;
    }
    if (crossfadeTimer) { clearInterval(crossfadeTimer); crossfadeTimer = null; }
    if (loopFadeTimer) { clearInterval(loopFadeTimer); loopFadeTimer = null; }
    if (audioFadeTimer) { clearInterval(audioFadeTimer); audioFadeTimer = null; }
    /* Pause + rewind BOTH players; spare slots are re-pointed at switch time. */
    stopSpareRefill();
    audioStarted = false;
    setToggle("off");
  }

  function stopSpareRefill() {
    /* Pause + rewind BOTH physical players, whichever roles they currently hold. */
    [audio, $("bg-audio-2")].forEach(function (player) {
      if (!player) return;
      try {
        player.pause();
        player.currentTime = 0;
      } catch (err) { /* no media loaded — nothing to rewind */ }
    });
    spareAudio = (activeAudio === audio) ? $("bg-audio-2") : audio;
  }

  /* Missing month track -> retry the global fallback once (silent). */
  function tryAudioFallback() {
    if (!activeAudio || audioFallbackTried) return false;
    var intended = pendingAudioSrc || currentAudioSrc || "";
    if (!intended || intended === FALLBACK_AUDIO) return false;
    audioFallbackTried = true;
    currentAudioSrc = FALLBACK_AUDIO;
    activeAudio.src = FALLBACK_AUDIO;
    forceFadeIn = true;
    playAudio();
    return true;
  }

  /* Month switch — Apple-Music style overlapping crossfade (ping-pong pair):
     the incoming track fades in on the spare player while the outgoing
     track fades out on the active player (~2.4s Apple-Music-style overlap), then roles swap.
     When stopped/paused the src swaps silently for the next manual play. */
  function switchMonthAudio(monthData) {
    if (!monthData) return;
    var target = monthData.audioSrc || FALLBACK_AUDIO;
    var vaultTarget = (data.vault && data.vault.successAudioSrc) || "./audio/secret/secret.mp3";
    if (vaultAudioLock && target !== vaultTarget) {
      pendingSwitchData = monthData; /* held while the secret song owns playback */
      return;
    }
    pendingAudioSrc = target;
    audioFallbackTried = false;
    if (target === currentAudioSrc) return;
    var wasPlaying = audioStarted && activeAudio && !activeAudio.paused;
    if (!wasPlaying || !spareAudio || !activeAudio) {
      if (activeAudio) {
        currentAudioSrc = target;
        activeAudio.src = target;
      }
      return;
    }
    if (crossfading) { pendingSwitchData = monthData; return; } /* queue latest; chained on settle */
    crossfading = true;
    var outgoing = activeAudio;
    var incoming = spareAudio;
    var fallbackUsed = false;
    function onIncomingError(src) {
      if (!fallbackUsed && src !== FALLBACK_AUDIO) {
        fallbackUsed = true;
        pendingAudioSrc = FALLBACK_AUDIO;
        startIncoming(FALLBACK_AUDIO);
        return;
      }
      /* Both failed: keep the current track playing at full volume. */
      crossfading = false;
      outgoing.volume = 0.85;
      setToggle("playing");
    }
    function beginCrossfade(src) {
      if (audioFadeTimer) { clearInterval(audioFadeTimer); audioFadeTimer = null; }
      var steps = 0;
      crossfadeTimer = setInterval(function () {
        steps++;
        incoming.volume = Math.min(0.85, Math.round(steps * 0.027 * 100) / 100);
        outgoing.volume = Math.max(0, Math.round((0.85 - steps * 0.027) * 100) / 100);
        if (steps >= 32) {
          clearInterval(crossfadeTimer);
          crossfadeTimer = null;
          try { outgoing.pause(); outgoing.currentTime = 0; } catch (err) {}
          activeAudio = incoming;
          spareAudio = outgoing;
          currentAudioSrc = src;
          crossfading = false;
          audioStarted = true;
          setToggle("playing");
          var pendingTarget = pendingSwitchData ? (pendingSwitchData.audioSrc || FALLBACK_AUDIO) : null;
          var vaultTargetNow = (data.vault && data.vault.successAudioSrc) || "./audio/secret/secret.mp3";
          if (pendingTarget && pendingTarget !== src &&
              (!vaultAudioLock || pendingTarget === vaultTargetNow)) {
            var queuedData = pendingSwitchData;
            pendingSwitchData = null;
            switchMonthAudio(queuedData);
          }
        }
      }, 75);
    }
    function startIncoming(src) {
      incoming.src = src;
      incoming.volume = 0;
      var promise;
      try {
        promise = incoming.play();
      } catch (err) {
        onIncomingError(src);
        return;
      }
      if (promise && typeof promise.then === "function") {
        promise.then(function () { beginCrossfade(src); })
          .catch(function (err) {
            if (err && err.name === "AbortError") return; /* interrupted by a newer switch/stop — superseding flow owns playback */
            onIncomingError(src);
          });
      } else {
        beginCrossfade(src);
      }
    }
    startIncoming(target);
  }

  /* Correct vault answer: crossfade to the secret track (or start it if paused). */
  function playVaultTrack() {
    if (!activeAudio) return;
    vaultAudioLock = true; /* secret song owns playback until relock / leaving vault */
    var target = (data.vault && data.vault.successAudioSrc) || "./audio/secret/secret.mp3";
    var wasPlaying = audioStarted && !activeAudio.paused;
    switchMonthAudio({ audioSrc: target });
    if (!wasPlaying) {
      forceFadeIn = true;
      playAudio();
    }
  }

  /* One pill: tap while off/paused plays; tap while Playing stops + rewinds. */
  audioToggle.addEventListener("click", function () {
    if (!activeAudio) return;
    if (activeAudio.paused) {
      audioFallbackTried = false; /* a fresh tap always gets a fresh fallback attempt */
      playAudio();
    } else stopAudio();
  });
  function onPlayerError(event) {
    if (event.target !== activeAudio) return; /* spare-player errors belong to the crossfade */
    var mediaErr = activeAudio.error;
    if (mediaErr && mediaErr.code === 1) return; /* MEDIA_ERR_ABORTED: load interrupted by a src swap — not a failure */
    if (crossfading) return; /* the incoming crossfade flow owns error handling right now */
    var srcNow = activeAudio.getAttribute("src") || "";
    if (srcNow && currentAudioSrc && srcNow !== currentAudioSrc && srcNow !== pendingAudioSrc) return; /* stale error for a superseded track */
    if (!tryAudioFallback()) setToggle("unavailable");
  }
  [audio, spareAudio].forEach(function (player) {
    if (player) player.addEventListener("error", onPlayerError, true);
  });

  /* Natural track end: fade out over the last 3s, restart, fade back in
     (manual loop — elements no longer carry the `loop` attribute). */
  var loopFadeTimer = null;
  function onPlayerTimeUpdate(event) {
    var player = event.target;
    if (player !== activeAudio || crossfading || !audioStarted) return;
    if (!player.duration || !isFinite(player.duration)) return;
    var remaining = player.duration - player.currentTime;
    if (remaining <= 3 && remaining > 0 && !loopFadeTimer) {
      loopFadeTimer = setInterval(function () {
        if (player !== activeAudio || crossfading) {
          clearInterval(loopFadeTimer); loopFadeTimer = null; return;
        }
        var left = player.duration - player.currentTime;
        if (left <= 0) { clearInterval(loopFadeTimer); loopFadeTimer = null; return; }
        player.volume = Math.max(0, Math.min(0.85, (left / 3) * 0.85));
      }, 100);
    }
  }
  function onPlayerEnded(event) {
    var player = event.target;
    if (player !== activeAudio || crossfading || !audioStarted) return;
    try { player.currentTime = 0; } catch (err) {}
    forceFadeIn = true;
    playAudio();
  }
  [audio, spareAudio].forEach(function (player) {
    if (!player) return;
    player.addEventListener("timeupdate", onPlayerTimeUpdate);
    player.addEventListener("ended", onPlayerEnded);
  });

  /* =====================================================================
     BUILD MONTH SLIDES from data.js
     ===================================================================== */
  var slidesRoot = $("slides");
  var slideEls = [];

  function photoEntry(raw, monthId, index) {
    if (typeof raw === "string") return { src: raw, caption: "" };
    if (raw && typeof raw.src === "string" && raw.src) {
      return { src: raw.src, caption: typeof raw.caption === "string" ? raw.caption : "" };
    }
    return { src: "./images/photos/" + monthId + "/" + (index + 1) + ".jpg", caption: "" };
  }

  function markMissing(slotFigure, img) {
    slotFigure.classList.add("is-missing");
    img.hidden = true;
  }

  /* Distinct layout rhythm per month (see style.css [data-month] themes). */
  var MONTH_LAYOUTS = {
    jan: "hero-column", feb: "editorial-spread", mar: "poster-split", apr: "magazine",
    may: "split-masthead", jun: "horizon-split", jul: "left-column", aug: "quote-ledger",
    sep: "ledger-strip", oct: "cinema", nov: "swiss-grid", dec: "finale"
  };

  /* Responsive background engine: every month gets a .month-bg-layer;
     Apr/Nov keep frozen layouts (layer + scrim only, flat DOM, no wrapper). */
  var BG_MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
  var BG_WRAPPED_MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
  var BG_FALLBACK_TONES = {
    jan: "dark", feb: "dark", mar: "light", apr: "light", may: "dark", jun: "dark",
    jul: "dark", aug: "dark", sep: "dark", oct: "dark", nov: "light", dec: "dark"
  };
  var bgMq = window.matchMedia("(max-width: 767px)");
  /* Sample dominant hue + luminance (24x24 canvas, warm/cool tint bias). */
  function sampleBgTheme(img) {
    try {
      var c = document.createElement("canvas");
      c.width = 24; c.height = 24;
      var ctx = c.getContext("2d");
      if (!ctx) return null;
      ctx.drawImage(img, 0, 0, c.width, c.height);
      var d = ctx.getImageData(0, 0, c.width, c.height).data;
      var sum = 0, rSum = 0, gSum = 0, bSum = 0, n = 0;
      for (var i = 0; i < d.length; i += 16) {
        sum += 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
        rSum += d[i]; gSum += d[i + 1]; bSum += d[i + 2];
        n++;
      }
      if (!n) return null;
      var r = rSum / n, g = gSum / n, b = bSum / n;
      var bias = (r - b) / 4; /* warm images read slightly lighter */
      if (bias > 10) bias = 10;
      if (bias < -10) bias = -10;
      var tone = (sum / n + bias) > 140 ? "light" : "dark";
      var max = Math.max(r, g, b), min = Math.min(r, g, b), diff = max - min;
      var hue = 210;
      if (diff > 0) {
        if (max === r) hue = ((g - b) / diff) % 6;
        else if (max === g) hue = (b - r) / diff + 2;
        else hue = (r - g) / diff + 4;
        hue = Math.round(hue * 60);
        if (hue < 0) hue += 360;
      }
      var sat = max === 0 ? 0 : Math.round(100 * diff / max);
      var satClamped = Math.min(70, Math.max(35, sat));
      var accentL = tone === "dark" ? 72 : 42;
      var ink = tone === "dark"
        ? "hsl(" + hue + " 30% 94%)"
        : "hsl(" + hue + " 35% 15%)";
      return {
        tone: tone,
        accent: "hsl(" + hue + " " + satClamped + "% " + accentL + "%)",
        ink: ink,
        surface: "hsl(" + hue + " " + Math.round(sat * 0.5) + "% " + (tone === "dark" ? 13 : 94) + "%)",
        navBg: tone === "dark"
          ? "hsla(" + hue + ", " + satClamped + "%, 10%, .88)"
          : "hsla(" + hue + ", " + satClamped + "%, 96%, .92)",
        navBorder: "hsla(" + hue + ", " + satClamped + "%, " + accentL + "%, .45)"
      };
    } catch (err) {
      return null; /* tainted canvas / file:// CORS — caller falls back */
    }
  }
  /* Candidate discovery: preferred variant, then bgSrc, then any extension
     (jpg/png/webp/jpeg/svg) for either stem already configured. */
  function pickBgSrc(monthData) {
    var preferred = bgMq.matches ? monthData.bgMobileSrc : monthData.bgDesktopSrc;
    return preferred || monthData.bgSrc || "";
  }
  function bgCandidates(monthData) {
    var preferred = bgMq.matches ? monthData.bgMobileSrc : monthData.bgDesktopSrc;
    var list = [];
    function push(src) { if (src && list.indexOf(src) === -1) list.push(src); }
    function stem(src) { return src ? src.replace(/\.[^.]+$/, "") : ""; }
    push(preferred);
    push(monthData.bgSrc);
    var exts = [".jpg", ".png", ".webp", ".jpeg", ".svg"];
    [stem(preferred), stem(monthData.bgSrc)].forEach(function (st) {
      if (!st) return;
      exts.forEach(function (ext) { push(st + ext); });
    });
    return list;
  }
  /* Lazily probe the month's background on entry; re-evaluated on viewport switch. */
  function initMonthBg(slide, monthData) {
    if (!slide || !monthData) return;
    if (BG_MONTHS.indexOf(monthData.id) === -1) return;
    var existing = slide.querySelector(".month-bg-layer");
    var preferredNow = pickBgSrc(monthData);
    if (existing && existing.classList.contains("is-ready") && existing.dataset.bgSrc === preferredNow) {
      /* Already loaded for this viewport: reuse instantly (no re-download/re-decode on Back/resize). */
      var savedTone = slide.getAttribute("data-bg-tone");
      if (savedTone) screenWrapped.setAttribute("data-bg-tone", savedTone);
      if (existing._navVars) {
        screenWrapped.style.setProperty("--nav-bg", existing._navVars.bg);
        screenWrapped.style.setProperty("--nav-ink", existing._navVars.ink);
        screenWrapped.style.setProperty("--nav-border", existing._navVars.border);
      }
      return;
    }
    if (existing) existing.remove();
    slide.removeAttribute("data-bg-tone");
    screenWrapped.removeAttribute("data-bg-tone");
    ["--stage-accent", "--stage-ink", "--stage-surface", "--m-accent"].forEach(function (p) {
      slide.style.removeProperty(p);
    });
    ["--nav-bg", "--nav-ink", "--nav-border"].forEach(function (p) {
      screenWrapped.style.removeProperty(p);
    });
    if (monthData.bgFocal) slide.style.setProperty("--bg-focal", String(monthData.bgFocal));
    var candidates = bgCandidates(monthData);
    if (!candidates.length) return;
    var layer = el("div", "month-bg-layer");
    layer.setAttribute("aria-hidden", "true");
    var bgImg = document.createElement("img");
    bgImg.className = "month-bg-img";
    bgImg.alt = "";
    bgImg.decoding = "async";
    var toneApplied = false;
    var applyBgTone = function () {
      if (toneApplied) return;
      toneApplied = true;
      var sampled = sampleBgTheme(bgImg);
      var tone = monthData.bgTone;
      if (tone !== "light" && tone !== "dark") {
        tone = (sampled && sampled.tone) || BG_FALLBACK_TONES[monthData.id] || "dark";
      }
      if (sampled) {
        slide.style.setProperty("--stage-accent", sampled.accent);
        slide.style.setProperty("--stage-ink", sampled.ink);
        slide.style.setProperty("--stage-surface", sampled.surface);
        if (monthData.id !== "apr" && monthData.id !== "nov") {
          slide.style.setProperty("--m-accent", sampled.accent); /* Apr/Nov keep theme accent */
        }
        screenWrapped.style.setProperty("--nav-bg", sampled.navBg);
        screenWrapped.style.setProperty("--nav-ink", sampled.ink);
        screenWrapped.style.setProperty("--nav-border", sampled.navBorder);
      }
      slide.setAttribute("data-bg-tone", tone);
      screenWrapped.setAttribute("data-bg-tone", tone); /* stage-level nav adaptation (Apr/Nov) */
      layer.classList.add("is-ready");
      layer.dataset.bgSrc = bgImg.getAttribute("src") || ""; /* remember loaded variant for instant reuse */
      if (sampled) layer._navVars = { bg: sampled.navBg, ink: sampled.ink, border: sampled.navBorder };
    };
    var candidateIndex = 0;
    bgImg.addEventListener("load", applyBgTone);
    bgImg.addEventListener("error", function () {
      candidateIndex++;
      if (candidateIndex < candidates.length) {
        bgImg.src = candidates[candidateIndex];
        return;
      }
      layer.remove(); /* missing background: clean hide, no broken icon */
    });
    bgImg.src = candidates[0];
    if (bgImg.complete && bgImg.naturalWidth > 0) applyBgTone();
    layer.appendChild(bgImg);
    slide.insertBefore(layer, slide.firstChild);
  }
  function refreshCurrentBg() {
    if (currentIndex >= 0 && currentIndex <= 11 && slideEls[currentIndex]) {
      initMonthBg(slideEls[currentIndex], months[currentIndex]);
    }
  }
  if (bgMq.addEventListener) bgMq.addEventListener("change", refreshCurrentBg);
  else if (bgMq.addListener) bgMq.addListener(refreshCurrentBg);
  var bgResizeTimer = null;
  function refreshOnResize() {
    if (bgResizeTimer) clearTimeout(bgResizeTimer);
    bgResizeTimer = setTimeout(refreshCurrentBg, 150);
  }
  window.addEventListener("resize", refreshOnResize);
  window.addEventListener("orientationchange", refreshOnResize);

  months.forEach(function (monthData, monthIndex) {
    var slide = el("section", "month-slide");
    slide.setAttribute("data-month", monthData.id || "");
    slide.classList.add("month-layout-" + (MONTH_LAYOUTS[monthData.id] || "hero-column"));
    slide.setAttribute("data-layout", MONTH_LAYOUTS[monthData.id] || "hero-column");
    slide.setAttribute("aria-hidden", "true");

    /* Stage is photo-only on all 12 months: eyebrow/title/days/story text
       lives exclusively in the Days/Story drawers (top-row buttons). */

    /* Story/quote/moments live in the Story sheet now (top-row Story button). */

    /* No inline photo strip on any slide now — photos live in the shared drawer. */

    /* Dec vault lead-in is the Next pill ("Secret vault →") — no inline anchor. */

    slidesRoot.appendChild(slide);
    slideEls.push(slide);
  });

  /* =====================================================================
     LIGHTBOX — one shared viewer for every month
     ===================================================================== */
  var lightbox = $("photo-lightbox");
  var lightboxImg = $("lightbox-img");
  var lightboxFallback = $("lightbox-fallback");
  var lightboxCaption = $("lightbox-caption");
  var lightboxCounter = $("lightbox-counter");
  var lbMonth = -1;
  var lbPhoto = -1;
  var lbReturnFocus = null;

  function currentPhotos() {
    var m = months[lbMonth];
    return m && Array.isArray(m.photos) ? m.photos : [];
  }

  var lbShowingThumb = false; /* true while thumb/medium is showing instead of full */
  function mediumSrcFor(fullSrc) {
    return fullSrc.replace(/\/photos\/([^/]+)\/([^/]+)\.[^.]+$/, "/photos/$1/medium/$2.jpg");
  }
  function preloadNeighborMedium(index) {
    var photos = currentPhotos();
    if (index < 0 || index >= photos.length) return;
    var mediums = months[lbMonth] && months[lbMonth]._mediumPhotos;
    var resolved = months[lbMonth] && months[lbMonth]._resolvedPhotos;
    var src = (mediums && mediums[index]) ||
      mediumSrcFor((resolved && resolved[index]) || photoEntry(photos[index], months[lbMonth].id, index).src);
    var img = new Image();
    img.decoding = "async";
    img.src = src;
  }

  function renderLightboxPhoto() {
    var photos = currentPhotos();
    if (lbPhoto < 0 || lbPhoto >= photos.length) return;
    var photo = photoEntry(photos[lbPhoto], months[lbMonth].id, lbPhoto);
    var resolvedPhotos = months[lbMonth]._resolvedPhotos;
    var mediums = months[lbMonth]._mediumPhotos;
    var fullSrc = (resolvedPhotos && resolvedPhotos[lbPhoto]) || photo.src;
    var mediumSrc = (mediums && mediums[lbPhoto]) || mediumSrcFor(fullSrc);
    var thumbSrc = mediumSrc.replace("/medium/", "/thumbs/");
    lightboxFallback.hidden = true;
    lightboxImg.hidden = false;
    /* Instant open: cached thumbnail now, medium next, full original last. */
    lbShowingThumb = thumbSrc !== fullSrc;
    lightboxImg.src = lbShowingThumb ? thumbSrc : fullSrc;
    lightboxImg.alt = photo.caption || ((months[lbMonth].label || "Month") + " photo " + (lbPhoto + 1));
    lightboxCaption.textContent = photo.caption || "";
    lightboxCounter.textContent = (lbPhoto + 1) + " / " + photos.length;
    if (lbShowingThumb) {
      var wantedThumb = lightboxImg.src; /* absolute URL as resolved by the browser */
      var mediumPreload = new Image();
      mediumPreload.onload = function () {
        if (lbShowingThumb && lightboxImg.src === wantedThumb) {
          lightboxImg.src = mediumSrc;
          var wantedMedium = lightboxImg.src;
          var fullPreload = new Image();
          fullPreload.onload = function () {
            if (lbShowingThumb && lightboxImg.src === wantedMedium) {
              lightboxImg.src = fullSrc;
              lbShowingThumb = false;
            }
          };
          fullPreload.onerror = function () { /* keep the medium visible */ };
          fullPreload.src = fullSrc;
        }
      };
      mediumPreload.onerror = function () {
        if (lbShowingThumb && lightboxImg.src === wantedThumb) {
          lightboxImg.src = fullSrc;
          lbShowingThumb = false;
        }
      };
      mediumPreload.src = mediumSrc;
    }
    preloadNeighborMedium(lbPhoto - 1);
    preloadNeighborMedium(lbPhoto + 1);
  }

  lightboxImg.addEventListener("error", function () {
    var photos = currentPhotos();
    var resolvedPhotos = months[lbMonth] && months[lbMonth]._resolvedPhotos;
    var mediums = months[lbMonth] && months[lbMonth]._mediumPhotos;
    var fullSrc = (resolvedPhotos && resolvedPhotos[lbPhoto]) ||
      (photos[lbPhoto] ? photoEntry(photos[lbPhoto], months[lbMonth].id, lbPhoto).src : "");
    if (lbShowingThumb && lightboxImg.src.indexOf("/thumbs/") !== -1) {
      var mediumSrc = (mediums && mediums[lbPhoto]) || (fullSrc ? mediumSrcFor(fullSrc) : "");
      if (mediumSrc) { lightboxImg.src = mediumSrc; return; }
    }
    if (lbShowingThumb && lightboxImg.src.indexOf("/medium/") !== -1 && fullSrc) {
      lbShowingThumb = false;
      lightboxImg.src = fullSrc;
      return;
    }
    lbShowingThumb = false;
    var photo = photos[lbPhoto] ? photoEntry(photos[lbPhoto], months[lbMonth].id, lbPhoto) : null;
    lightboxImg.hidden = true;
    lightboxFallback.hidden = false;
    lightboxFallback.textContent = photo
      ? "This photo is not here yet. Add it at " + photo.src
      : "This photo is not here yet.";
  });

  function openLightbox(monthIndex, photoIndex, trigger) {
    lbMonth = monthIndex;
    lbPhoto = photoIndex;
    lbReturnFocus = trigger || null;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    renderLightboxPhoto();
    $("lightbox-close").focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow =
      ((photosDrawer && !photosDrawer.hidden) || (storySheet && !storySheet.hidden) ||
       (daysSheet && !daysSheet.hidden)) ? "hidden" : "";
    if (lbReturnFocus && typeof lbReturnFocus.focus === "function") lbReturnFocus.focus();
  }

  function stepLightbox(delta) {
    var photos = currentPhotos();
    if (!photos.length) return;
    lbPhoto = (lbPhoto + delta + photos.length) % photos.length;
    renderLightboxPhoto();
  }

  /* =====================================================================
     PHOTOS DRAWER — per-month gallery overlay (editable months).
     Photos tap through into the shared #photo-lightbox above it.
     ===================================================================== */
  var photosDrawer = $("photos-drawer");
  var photosDrawerGrid = $("photos-drawer-grid");
  var photosDrawerTrigger = null;

  function copySlideThemeVars(targetEl, slideEl) {
    if (!targetEl || !slideEl) return;
    var computed = getComputedStyle(slideEl);
    ["--m-surface", "--m-ink", "--m-accent", "--m-border", "--m-muted", "--nav-bg", "--nav-ink",
     "--stage-surface", "--stage-accent", "--stage-ink"].forEach(function (prop) {
      var value = computed.getPropertyValue(prop);
      if (value) targetEl.style.setProperty(prop, value.trim());
    });
  }

  /* Resolve a photo path against .jpg/.png/.webp/.jpeg silently (first hit wins). */
  function resolvePhotoSrc(src) {
    return new Promise(function (resolve) {
      var stem = src.replace(/\.[^.]+$/, "");
      var candidates = [src, stem + ".png", stem + ".webp", stem + ".jpeg"];
      var seen = [];
      function attempt(i) {
        if (i >= candidates.length) { resolve(src); return; }
        var candidate = candidates[i];
        if (seen.indexOf(candidate) !== -1) { attempt(i + 1); return; }
        seen.push(candidate);
        var probe = new Image();
        probe.onload = function () { resolve(candidate); };
        probe.onerror = function () { attempt(i + 1); };
        probe.src = candidate;
      }
      attempt(0);
    });
  }

  /* Resolve full-size src (ext fallback chain) + thumb/medium candidates in parallel. */
  function resolvePhotoPair(src) {
    function probe(path) {
      return new Promise(function (resolve) {
        if (path === src) { resolve(null); return; }
        var probeImg = new Image();
        probeImg.onload = function () { resolve(path); };
        probeImg.onerror = function () { resolve(null); };
        probeImg.src = path;
      });
    }
    var thumbSrc = src.replace(/\/photos\/([^/]+)\/([^/]+)\.[^.]+$/, "/photos/$1/thumbs/$2.jpg");
    var mediumSrc = src.replace(/\/photos\/([^/]+)\/([^/]+)\.[^.]+$/, "/photos/$1/medium/$2.jpg");
    return Promise.all([resolvePhotoSrc(src), probe(thumbSrc), probe(mediumSrc)]).then(function (results) {
      return { full: results[0], thumb: results[1], medium: results[2] };
    });
  }

  /* Background asset resolution: full original (ext chain) + medium, probed lazily. */
  function resolvePhotoAssets(src) {
    function probe(path) {
      return new Promise(function (resolve) {
        var probeImg = new Image();
        probeImg.onload = function () { resolve(path); };
        probeImg.onerror = function () { resolve(null); };
        probeImg.src = path;
      });
    }
    var stem = src.replace(/\.[^.]+$/, "");
    var fullPromise = new Promise(function (resolve) {
      var candidates = [src, stem + ".png", stem + ".webp"];
      var seen = [];
      function attempt(i) {
        if (i >= candidates.length) { resolve(src); return; }
        var candidate = candidates[i];
        if (seen.indexOf(candidate) !== -1) { attempt(i + 1); return; }
        seen.push(candidate);
        var probeImg = new Image();
        probeImg.onload = function () { resolve(candidate); };
        probeImg.onerror = function () { attempt(i + 1); };
        probeImg.src = candidate;
      }
      attempt(0);
    });
    return Promise.all([fullPromise, probe(mediumSrcFor(src))]).then(function (results) {
      return { full: results[0], medium: results[1] };
    });
  }

  function openPhotosDrawer(monthIndex, trigger) {
    var monthData = months[monthIndex];
    if (!monthData || !photosDrawer) return;
    photosDrawerTrigger = trigger || null;
    $("photos-drawer-title").textContent = monthData.title || monthData.label || "";
    $("photos-drawer-days").textContent =
      (typeof monthData.daysTogether === "number" && monthData.daysTogether > 0)
        ? (monthData.daysTogether === 1 ? "1 day together" : monthData.daysTogether + " days together")
        : "0 days together this month";
    /* Panel inherits the active month's (image-derived) tokens for contrast. */
    copySlideThemeVars(photosDrawer, slideEls[monthIndex]);
    while (photosDrawerGrid.firstChild) photosDrawerGrid.removeChild(photosDrawerGrid.firstChild);
    var drawerPhotos = Array.isArray(monthData.photos)
      ? monthData.photos
      : [1, 2, 3, 4, 5, 6].map(function (n) { return "./images/photos/" + monthData.id + "/" + n + ".jpg"; });
    $("photos-drawer-count").textContent =
      drawerPhotos.length + (drawerPhotos.length === 1 ? " photo" : " photos");
    photosDrawer.hidden = false;
    document.body.style.overflow = "hidden";
    $("photos-drawer-close").focus();
    var entries = drawerPhotos.map(function (rawPhoto, photoIndex) {
      return { photo: photoEntry(rawPhoto, monthData.id, photoIndex), photoIndex: photoIndex };
    });
    /* Thumbnails build instantly; full originals resolve in the background
       (extension fallback) and are cached for the lightbox. */
    entries.forEach(function (entry) {
      var photoIndex = entry.photoIndex;
      var thumbSrc = entry.photo.src.replace(/\/photos\/([^/]+)\/([^/]+)\.[^.]+$/, "/photos/$1/thumbs/$2.jpg");
      var figure = el("figure", "month-gallery-slot drawer-slot");
      figure.setAttribute("data-fallback", "Add photo: " + entry.photo.src);
      var button = el("button", "slot-button");
      button.type = "button";
      button.setAttribute("aria-label", "View photo " + (photoIndex + 1) + " of " + (monthData.label || ""));
      var img = document.createElement("img");
      img.src = thumbSrc;
      img.alt = entry.photo.caption || ((monthData.label || "Month") + " photo " + (photoIndex + 1));
      img.loading = photoIndex < 6 ? "eager" : "lazy";
      img.decoding = "async";
      var triedFull = false;
      img.addEventListener("error", function () {
        if (!triedFull) { triedFull = true; img.src = entry.photo.src; return; }
        markMissing(figure, img);
      });
      if (img.complete && img.naturalWidth === 0 && img.src) {
        if (!triedFull) { triedFull = true; img.src = entry.photo.src; }
        else markMissing(figure, img);
      }
      button.appendChild(img);
      button.addEventListener("click", function () { openLightbox(monthIndex, photoIndex, button); });
      figure.appendChild(button);
      if (entry.photo.caption) figure.appendChild(el("figcaption", "slot-caption", entry.photo.caption));
      photosDrawerGrid.appendChild(figure);
    });
    /* Background: resolve full + medium paths after thumbnails get bandwidth first. */
    setTimeout(function () {
      Promise.all(entries.map(function (entry) {
        return resolvePhotoAssets(entry.photo.src);
      })).then(function (resolvedPairs) {
        monthData._resolvedPhotos = resolvedPairs.map(function (pair) { return pair.full; });
        monthData._mediumPhotos = resolvedPairs.map(function (pair) { return pair.medium; });
      });
    }, 400);
  }

  function closePhotosDrawer() {
    if (!photosDrawer) return;
    photosDrawer.hidden = true;
    document.body.style.overflow =
      (lightbox.hidden && storySheet.hidden && daysSheet.hidden) ? "" : "hidden";
    if (photosDrawerTrigger && typeof photosDrawerTrigger.focus === "function") photosDrawerTrigger.focus();
  }

  if (photosDrawer) {
    $("photos-drawer-close").addEventListener("click", closePhotosDrawer);
    photosDrawer.addEventListener("click", function (event) {
      if (event.target === photosDrawer || event.target.classList.contains("photos-drawer-backdrop")) {
        closePhotosDrawer();
      }
    });
  }

  $("lightbox-close").addEventListener("click", closeLightbox);
  $("lightbox-prev").addEventListener("click", function () { stepLightbox(-1); });
  $("lightbox-next").addEventListener("click", function () { stepLightbox(1); });
  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) closeLightbox();
  });

  /* =====================================================================
     STORY SHEET — month story/quote overlay (editable months, via Story button)
     ===================================================================== */
  var storySheet = $("story-sheet");
  var storyTrigger = null;

  function openStorySheet(monthIndex, trigger) {
    var monthData = months[monthIndex];
    if (!monthData || !storySheet) return;
    storyTrigger = trigger || null;
    $("story-sheet-title").textContent = monthData.title || monthData.label || "";
    $("story-sheet-days").textContent =
      (typeof monthData.daysTogether === "number" && monthData.daysTogether > 0)
        ? (monthData.daysTogether === 1 ? "1 day together" : monthData.daysTogether + " days together")
        : "0 days together this month";
    var storyText = typeof monthData.story === "string" ? monthData.story.trim() : "";
    $("story-sheet-text").textContent =
      storyText || "This month's story is waiting to be written in data.js.";
    var romanticEl = $("story-sheet-romantic");
    var romanticText = typeof monthData.romanticLine === "string" ? monthData.romanticLine.trim() : "";
    romanticEl.textContent = romanticText;
    romanticEl.hidden = !romanticText;
    var momentsList = $("story-sheet-moments");
    if (momentsList) {
      while (momentsList.firstChild) momentsList.removeChild(momentsList.firstChild);
      var sheetMoments = Array.isArray(monthData.keyMoments)
        ? monthData.keyMoments.filter(function (s) { return typeof s === "string" && s.trim(); })
        : [];
      sheetMoments.forEach(function (moment) { momentsList.appendChild(el("li", "", moment)); });
      momentsList.hidden = !sheetMoments.length;
    }
    copySlideThemeVars(storySheet, slideEls[monthIndex]);
    storySheet.hidden = false;
    document.body.style.overflow = "hidden";
    $("story-sheet-close").focus();
  }

  function closeStorySheet() {
    if (!storySheet) return;
    storySheet.hidden = true;
    document.body.style.overflow =
      (lightbox.hidden && photosDrawer.hidden && daysSheet.hidden) ? "" : "hidden";
    if (storyTrigger && typeof storyTrigger.focus === "function") storyTrigger.focus();
  }

  if (storySheet) {
    $("story-sheet-close").addEventListener("click", closeStorySheet);
    storySheet.addEventListener("click", function (event) {
      if (event.target === storySheet || event.target.classList.contains("story-sheet-backdrop")) {
        closeStorySheet();
      }
    });
  }

  /* =====================================================================
     DAYS SHEET — daysTogether (+ optional milestone) for the active month
     ===================================================================== */
  var daysSheet = $("days-sheet");
  var daysTrigger = null;

  function openDaysSheet(monthIndex, trigger) {
    var monthData = months[monthIndex];
    if (!monthData || !daysSheet) return;
    daysTrigger = trigger || null;
    var hasDays = typeof monthData.daysTogether === "number" && monthData.daysTogether > 0;
    $("days-sheet-title").textContent =
      (monthData.icon ? monthData.icon + " " : "") + (monthData.title || monthData.label || "");
    $("days-sheet-days").textContent = hasDays
      ? (monthData.daysTogether === 1 ? "1 day together" : monthData.daysTogether + " days together")
      : "0 days together this month";
    var countEl = $("days-sheet-count");
    countEl.textContent = String(monthData.daysTogether || 0);
    countEl.hidden = false;
    $("days-sheet-fallback").hidden = true;
    var noteEl = $("days-sheet-note");
    var noteText = typeof monthData.milestoneNote === "string" ? monthData.milestoneNote.trim() : "";
    noteEl.textContent = noteText;
    noteEl.hidden = !noteText;
    copySlideThemeVars(daysSheet, slideEls[monthIndex]);
    daysSheet.hidden = false;
    document.body.style.overflow = "hidden";
    $("days-sheet-close").focus();
  }

  function closeDaysSheet() {
    if (!daysSheet) return;
    daysSheet.hidden = true;
    document.body.style.overflow =
      (lightbox.hidden && photosDrawer.hidden && storySheet.hidden) ? "" : "hidden";
    if (daysTrigger && typeof daysTrigger.focus === "function") daysTrigger.focus();
  }

  if (daysSheet) {
    $("days-sheet-close").addEventListener("click", closeDaysSheet);
    daysSheet.addEventListener("click", function (event) {
      if (event.target === daysSheet || event.target.classList.contains("days-sheet-backdrop")) {
        closeDaysSheet();
      }
    });
  }

  /* Single-row top controls: Days + Story + Photos act on the currently active month. */
  var headerStoryBtn = $("month-story-btn");
  var headerPhotosBtn = $("month-photos-btn");
  var headerDaysBtn = $("month-days-btn");
  if (headerDaysBtn) {
    headerDaysBtn.addEventListener("click", function () {
      if (currentIndex >= 0 && currentIndex <= 11) openDaysSheet(currentIndex, headerDaysBtn);
    });
  }
  if (headerStoryBtn) {
    headerStoryBtn.addEventListener("click", function () {
      if (currentIndex >= 0 && currentIndex <= 11) openStorySheet(currentIndex, headerStoryBtn);
    });
  }
  if (headerPhotosBtn) {
    headerPhotosBtn.addEventListener("click", function () {
      if (currentIndex >= 0 && currentIndex <= 11) openPhotosDrawer(currentIndex, headerPhotosBtn);
    });
  }

  /* =====================================================================
     VAULT — 3 attempts, then a persisted 1-hour lockout (MM:SS).
     Empty input never burns an attempt. Key: year_wrapped_vault_v1
     ===================================================================== */
  var vaultState = { attemptsUsed: 0, lockedUntil: 0, unlocked: false };
  var vaultTimer = null;

  function loadVaultState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          vaultState.attemptsUsed = Number(parsed.attemptsUsed) || 0;
          vaultState.lockedUntil = Number(parsed.lockedUntil) || 0;
          vaultState.unlocked = parsed.unlocked === true;
        }
      }
    } catch (err) {
      /* Storage unavailable (e.g. blocked): fall back to memory only. */
    }
    /* A lockout that expired while away resets before first render. */
    if (vaultState.lockedUntil && Date.now() >= vaultState.lockedUntil) {
      vaultState.lockedUntil = 0;
      vaultState.attemptsUsed = 0;
    }
  }

  function saveVaultState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(vaultState));
    } catch (err) { /* memory fallback already holds the state */ }
  }

  function normalizeAnswer(value) {
    return String(value || "").trim().toLowerCase().replace(/\s+/g, " ");
  }

  function formatCountdown(ms) {
    var totalSeconds = Math.max(0, Math.ceil(ms / 1000));
    var mm = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
    var ss = String(totalSeconds % 60).padStart(2, "0");
    return mm + ":" + ss;
  }

  function renderVault() {
    var lockedView = $("vault-locked-view");
    var unlockedView = $("vault-unlocked-view");
    var answerInput = $("vault-answer");
    var submitBtn = $("vault-submit");
    var countdown = $("vault-countdown");
    var hint = $("vault-hint");
    var vaultData = data.vault || {};

    $("vault-question").textContent = vaultData.question || "What is our secret answer?";
    hint.textContent = vaultData.hint || "";
    hint.hidden = !(vaultState.attemptsUsed >= 1 && vaultData.hint);

    if (vaultState.unlocked) {
      lockedView.hidden = true;
      unlockedView.hidden = false;
      $("vault-message").textContent = vaultData.secretMessage || "";
      if (vaultTimer) { clearInterval(vaultTimer); vaultTimer = null; }
      return;
    }

    lockedView.hidden = false;
    unlockedView.hidden = true;
    $("vault-message").textContent = "";

    var isLocked = vaultState.lockedUntil > Date.now();
    answerInput.disabled = isLocked;
    submitBtn.disabled = isLocked;
    countdown.hidden = !isLocked;
    $("vault-attempts").textContent = vaultState.attemptsUsed > 0
      ? "Attempts used: " + vaultState.attemptsUsed + " of " + MAX_ATTEMPTS
      : "";

    if (isLocked) {
      startVaultCountdown();
    } else if (vaultTimer) {
      clearInterval(vaultTimer);
      vaultTimer = null;
    }
  }

  function startVaultCountdown() {
    var timeEl = $("vault-countdown-time");
    function tick() {
      var remaining = vaultState.lockedUntil - Date.now();
      if (remaining <= 0) {
        vaultState.lockedUntil = 0;
        vaultState.attemptsUsed = 0;
        saveVaultState();
        if (vaultTimer) { clearInterval(vaultTimer); vaultTimer = null; }
        $("vault-status").textContent = "Time's up — you can try again.";
        renderVault();
        $("vault-answer").focus();
        return;
      }
      timeEl.textContent = formatCountdown(remaining);
    }
    tick();
    if (vaultTimer) clearInterval(vaultTimer);
    vaultTimer = setInterval(tick, 250);
  }

  $("vault-form").addEventListener("submit", function (event) {
    event.preventDefault();
    if (vaultState.unlocked) return;
    if (vaultState.lockedUntil > Date.now()) return; /* locked: form is disabled anyway */

    var answerInput = $("vault-answer");
    var status = $("vault-status");
    var attempt = normalizeAnswer(answerInput.value);

    if (!attempt) {
      status.textContent = "Please type an answer first.";
      return; /* empty input does NOT burn an attempt */
    }

    var accepted = (data.vault && Array.isArray(data.vault.acceptedAnswers))
      ? data.vault.acceptedAnswers.map(normalizeAnswer)
      : [];
    if (accepted.indexOf(attempt) !== -1) {
      vaultState.unlocked = true;
      vaultState.attemptsUsed = 0;
      vaultState.lockedUntil = 0;
      saveVaultState();
      status.textContent = "";
      renderVault();
      $("btn-vault-relock").focus();
      playVaultTrack(); /* correct answer -> secret song, Apple-style crossfade */
      return;
    }

    vaultState.attemptsUsed += 1;
    if (vaultState.attemptsUsed >= MAX_ATTEMPTS) {
      vaultState.lockedUntil = Date.now() + LOCKOUT_MS;
      status.textContent = "That's " + MAX_ATTEMPTS + " attempts — the vault locks for 1 hour.";
    } else {
      status.textContent = "Not quite. " + (MAX_ATTEMPTS - vaultState.attemptsUsed) + " attempt(s) left.";
    }
    answerInput.value = "";
    saveVaultState();
    renderVault();
    answerInput.focus();
  });

  $("btn-vault-relock").addEventListener("click", function () {
    vaultState = { attemptsUsed: 0, lockedUntil: 0, unlocked: false };
    saveVaultState();
    $("vault-status").textContent = "";
    $("vault-answer").value = "";
    renderVault();
    $("vault-answer").focus();
    vaultAudioLock = false;
    switchMonthAudio(months[11]); /* back to December's track */
  });

  loadVaultState();
  renderVault();

  /* =====================================================================
     SCREEN STATE MACHINE:  -1 home  ->  0..11 months  ->  12 vault
     ===================================================================== */
  var currentIndex = -1; /* -1 home, 0-11 months, 12 vault */
  var isTransitioning = false;
  var pendingNavDir = null; /* latest tap direction queued mid-transition */
  var screenHome = $("screen-home");
  var screenWrapped = $("screen-wrapped");
  var screenVault = $("screen-vault");

  /* Keepsake book page-turn (full-page in/out): the current sheet hinges
     away from its spine edge (380ms), swap + scroll-reset, then the next
     sheet opens and settles flat (480ms + staggered fade-up inside it).
     Next hinges from the left spine, Back from the right — no sliding. */
  var EXIT_MS = reducedMotion ? 120 : 200;
  var ENTER_MS = reducedMotion ? 120 : 320;
  var ENTER_CLEANUP_MS = reducedMotion ? 140 : 640; /* staggered children finish ~560ms after enter */

  function pageElFor(index) {
    if (index === -1) return screenHome;
    if (index === 12) return screenVault;
    return slideEls[index];
  }

  function settlePage(pageEl) {
    if (pageEl) {
      pageEl.classList.remove(
        "page-turn-out-next", "page-turn-out-prev",
        "page-turn-in-next", "page-turn-in-prev", "page-turn-in-active"
      );
    }
  }

  function hidePage(pageEl, index) {
    if (!pageEl) return;
    settlePage(pageEl);
    if (index === -1) {
      pageEl.classList.remove("is-active");
      pageEl.hidden = true;
    } else if (index === 12) {
      pageEl.hidden = true;
    } else {
      pageEl.classList.remove("is-active");
      pageEl.setAttribute("aria-hidden", "true");
    }
  }

  function revealPage(pageEl, index) {
    if (index === -1) {
      pageEl.hidden = false;
      pageEl.classList.add("is-active");
    } else if (index === 12) {
      pageEl.hidden = false;
    } else {
      pageEl.classList.add("is-active");
      pageEl.setAttribute("aria-hidden", "false");
    }
  }

  function resetScrollTop() {
    window.scrollTo(0, 0);
    if (document.documentElement) document.documentElement.scrollTop = 0;
    if (document.body) document.body.scrollTop = 0;
  }

  /* Screen visibility + progress/controls for the target. Month slides live
     inside #screen-wrapped, so the progress bar and audio stay put. */
  function applyTargetUI(target) {
    screenHome.hidden = target !== -1;
    screenHome.classList.toggle("is-active", target === -1);
    screenWrapped.hidden = !(target >= 0 && target <= 11);
    screenVault.hidden = target !== 12;

    if (target >= 0 && target <= 11) {
      /* Stamp the stage so CSS month tokens + nav vars switch with the page. */
      screenWrapped.setAttribute("data-month", months[target].id || "");
      initMonthBg(slideEls[target], months[target]);
      switchMonthAudio(months[target]);
      /* Warm the next month's bg so the following page-turn is instant. */
      if (target < 11) {
        var nextBgSrc = pickBgSrc(months[target + 1]);
        if (nextBgSrc) {
          var prefetchImg = new Image();
          prefetchImg.decoding = "async";
          prefetchImg.src = nextBgSrc;
        }
        var nextPhotos = Array.isArray(months[target + 1].photos) ? months[target + 1].photos : [];
        nextPhotos.slice(0, 6).forEach(function (rawPhoto, i) {
          var thumb = photoEntry(rawPhoto, months[target + 1].id, i).src
            .replace(/\/photos\/([^/]+)\/([^/]+)\.[^.]+$/, "/photos/$1/thumbs/$2.jpg");
          var thumbImg = new Image();
          thumbImg.decoding = "async";
          thumbImg.src = thumb;
        });
      }
      /* Warm this month's mediums shortly after entry so lightbox taps are instant. */
      setTimeout(function () {
        var currentPhotos = Array.isArray(months[target].photos) ? months[target].photos : [];
        currentPhotos.slice(0, 8).forEach(function (rawPhoto, i) {
          var mediumImg = new Image();
          mediumImg.decoding = "async";
          mediumImg.src = photoEntry(rawPhoto, months[target].id, i).src
            .replace(/\/photos\/([^/]+)\/([^/]+)\.[^.]+$/, "/photos/$1/medium/$2.jpg");
        });
      }, 1500);
      $("progress-label").textContent = (target + 1) + " / 12";
      var headerPhotosBtn = $("month-photos-btn");
      if (headerPhotosBtn) {
        var photoCount = Array.isArray(months[target].photos) ? months[target].photos.length : 6;
        headerPhotosBtn.textContent = "Photos (" + photoCount + ")";
      }
      var headerDaysBtn = $("month-days-btn");
      if (headerDaysBtn) {
        var daysValue = months[target].daysTogether;
        headerDaysBtn.textContent = "Days · " +
          (typeof daysValue === "number" && daysValue > 0 ? daysValue : 0);
      }
      $("btn-back").textContent = target === 0 ? "← Home" : "← Back";
      $("btn-next").textContent = target === 11 ? "Secret vault →" : "Next →";
    }
    if (!(target >= 0 && target <= 11)) screenWrapped.removeAttribute("data-month");
    if (target === 12) renderVault(); /* refresh countdown state while away */
  }

  function goToIndex(index, direction) {
    var target = Math.max(-1, Math.min(12, index));
    if (target === currentIndex) return;
    if (isTransitioning) {
      /* Remember the tap direction — executed the instant this transition settles. */
      pendingNavDir = direction || (target > currentIndex ? "next" : "prev");
      return;
    }

    var dir = direction || (target > currentIndex ? "next" : "prev");
    var outClass = dir === "prev" ? "page-turn-out-prev" : "page-turn-out-next";
    var inClass = dir === "prev" ? "page-turn-in-prev" : "page-turn-in-next";

    var outgoingEl = pageElFor(currentIndex);
    var incomingEl = pageElFor(target);
    if (!outgoingEl || !incomingEl) return;

    isTransitioning = true;
    /* Leaving the vault back to a month releases the secret-song lock. */
    if (target >= 0 && target <= 11 && currentIndex === 12) vaultAudioLock = false;
    /* Start the audio crossfade on the tap itself — it overlaps the page turn. */
    if (target >= 0 && target <= 11) switchMonthAudio(months[target]);
    settlePage(outgoingEl); /* finish any in-flight enter on the outgoing page */
    void outgoingEl.offsetWidth;
    outgoingEl.classList.add(outClass);

    setTimeout(function () {
      hidePage(outgoingEl, currentIndex);
      currentIndex = target;
      applyTargetUI(target);
      revealPage(incomingEl, target);
      resetScrollTop();
      settlePage(incomingEl);
      incomingEl.classList.add(inClass);
      void incomingEl.offsetWidth;
      if (typeof requestAnimationFrame === "function") {
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            incomingEl.classList.add("page-turn-in-active");
          });
        });
      } else {
        incomingEl.classList.add("page-turn-in-active");
      }
      setTimeout(function () {
        incomingEl.classList.remove(inClass, "page-turn-in-active");
      }, ENTER_CLEANUP_MS);
      setTimeout(function () {
        isTransitioning = false;
        if (pendingNavDir) {
          var queuedDir = pendingNavDir;
          pendingNavDir = null;
          goToIndex(currentIndex + (queuedDir === "next" ? 1 : -1), queuedDir);
        }
      }, ENTER_MS);
    }, EXIT_MS);
  }

  $("btn-back").addEventListener("click", function () { goToIndex(currentIndex - 1, "prev"); });
  $("btn-next").addEventListener("click", function () { goToIndex(currentIndex + 1, "next"); });
  $("btn-vault-back").addEventListener("click", function () { goToIndex(11, "prev"); });

  /* Keyboard: lightbox first, then slide arrows — never from inputs. */
  document.addEventListener("keydown", function (event) {
    if (!lightbox.hidden) {
      if (event.key === "Escape") { event.preventDefault(); closeLightbox(); }
      else if (event.key === "ArrowRight") { event.preventDefault(); stepLightbox(1); }
      else if (event.key === "ArrowLeft") { event.preventDefault(); stepLightbox(-1); }
      return; /* lightbox keys never shift the active month */
    }

    if (photosDrawer && !photosDrawer.hidden) {
      if (event.key === "Escape") { event.preventDefault(); closePhotosDrawer(); }
      else if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); }
      return; /* drawer keys never shift the active month */
    }

    if (storySheet && !storySheet.hidden) {
      if (event.key === "Escape") { event.preventDefault(); closeStorySheet(); }
      else if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); }
      return; /* story sheet keys never shift the active month */
    }

    if (daysSheet && !daysSheet.hidden) {
      if (event.key === "Escape") { event.preventDefault(); closeDaysSheet(); }
      else if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); }
      return; /* days sheet keys never shift the active month */
    }

    var target = event.target;
    var tag = target && target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (target && target.isContentEditable)) {
      return; /* typing in the vault (or anywhere) blocks slide arrows */
    }
    if (currentIndex < 0 || currentIndex > 11) return; /* home/vault: no slide keys */

    if (event.key === "ArrowRight") { event.preventDefault(); goToIndex(currentIndex + 1, "next"); }
    else if (event.key === "ArrowLeft") { event.preventDefault(); goToIndex(currentIndex - 1, "prev"); }
  });

  /* Public entry point used by the homepage CTA. Loads January's track
     BEFORE the first play so it fades in exactly once (no double-start). */
  window.wrappedApp = {
    startWrapped: function () {
      var jan = months[0];
      if (jan && jan.audioSrc && activeAudio && jan.audioSrc !== currentAudioSrc) {
        activeAudio.src = jan.audioSrc;
        currentAudioSrc = jan.audioSrc;
        pendingAudioSrc = jan.audioSrc;
      }
      playAudio(); /* unlock + fade in on this exact tap; failure is silent */
      goToIndex(0, "next");
    }
  };
