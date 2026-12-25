/* =====================================================================
   YEAR WRAPPED — DATA FILE  (EDIT EVERYTHING IN THIS FILE)
   ---------------------------------------------------------------------
   - All stories, day counts, key moments, captions and the secret
     vault answer/message live here as manual, editable slots.
   - Nothing in script.js overwrites what you type here.
   - Empty slots ("") render gentle "add this in data.js" fallbacks —
     no fake story is ever invented for you.
   ===================================================================== */
/* ES module — exports WRAPPED_DATA, computeTotalDays, validateWrappedData. */
  var MONTH_IDS = ["jan", "feb", "mar", "apr", "may", "jun",
                   "jul", "aug", "sep", "oct", "nov", "dec"];

  /* Photo slots per month (default 6; Jun 5, May 12, Aug/Sep 18):
     ./images/photos/<month>/<n>.jpg (.png/.webp/.jpeg also auto-fall-back).
     To add a caption, replace slots("jan") with an explicit list, e.g.
       [ { src: "./images/photos/jan/1.jpg", caption: "Our first coffee" }, … ] */
  function slots(monthId, count) {
    var out = [];
    for (var n = 1; n <= (count || 6); n++) {
      out.push({ src: "./images/photos/" + monthId + "/" + n + ".jpg", caption: "" });
    }
    return out;
  }

  /* One restrained eyebrow icon per month (Apr intentionally none). */
  var MONTH_ICONS = {
    jan: "❄️", feb: "💌", mar: "🌿", apr: "", may: "☀️", jun: "🌊",
    jul: "🌧️", aug: "🌇", sep: "🍃", oct: "🎬", nov: "🕯️", dec: "✨"
  };

  function month(id, label, bgExt, photoCount, daysTogether, storyText) {
    return {
      id: id,
      label: label,
      title: label,
      icon: MONTH_ICONS[id] || "",
      daysTogether: daysTogether || 0, /* EDIT: days you spent together this month */
      story: storyText || "", /* EDIT: this month's story (Story sheet only; \n\n for paragraphs) */
      romanticLine: "",     /* EDIT: one romantic line for this month */
      keyMoments: [],       /* EDIT: e.g. ["", ""] */
      photos: slots(id, photoCount),
      /* Responsive full-bleed month background. Direct path per month:
         ./images/bg/<id>/bg.<ext> (Apr is bg.png, all others bg.jpg).
         Optional bgMobileSrc/bgDesktopSrc overrides ("" = use bgSrc).
         bgTone: "light" | "dark" | "auto" (auto = sampled, fallback by month). */
      bgSrc: "./images/bg/" + id + "/bg." + (bgExt || "jpg"),
      bgMobileSrc: "./images/bg/" + id + "/bg-mobile.jpg",
      bgDesktopSrc: "./images/bg/" + id + "/bg-desktop.jpg",
      bgTone: "auto",
      bgFocal: "center", /* optional object-position override, e.g. "top", "50% 25%", "bottom" */
      milestoneNote: "", /* EDIT (optional): one-line milestone shown in the Days drawer */
      audioSrc: "./audio/" + id + "/" + id + ".mp3" /* EDIT: this month's track in its dedicated folder (missing -> ./audio/song.mp3 fallback) */
    };
  }

  export const WRAPPED_DATA = {
    couple: {
      title: "Year Wrapped",
      names: "Aashu & Barbie"
    },

    /* SECRET MESSAGE VAULT — EDIT THESE FOUR VALUES */
    vault: {
      question: "If i asked You What my Heart secretly wishes to do with you someday would you know what i'm talking about what's your answer My love❤️",
      acceptedAnswers: ["Marry you"],   /* EDIT: your secret answer(s) */
      hint: "Hint: think about what my heart secretly wishes…",
      successAudioSrc: "./audio/secret/secret.mp3", /* EDIT: song played when the answer is correct */
      secretMessage:
        "EDIT ME: write your secret message in data.js\n" +
        "It appears here exactly as typed, line breaks preserved."
    },

    /* MONTH BY MONTH — EDIT EACH MONTH BELOW */
    months: [
      month("jan", "January", "jpg", undefined, 0, "Tumhare sath mil to nahi paya tha but itne dur hote hue bhi ham log kitna memories banaye thee bacheeee teri snaps teri smile teri eyes all i love and especially you jaan bht jyada\n\nhamari video calls late evening calls endless talks i cherish all them kash teri pass ho pata to nya saal tere sath mana pata"),
      month("feb", "February", "jpg", undefined, 0, "Mujhe yaad hai tumhare periods aaaye thee aur tum bht pain mei thi tumne mujhse bola tha kuch khane mann kar raha maine pucha tha kya tb aapne bola tha ki kuch chatpata pr mai mana kar raha tha to aapne daant diya tha mujhe pr maine aapko blinkit se dher sara chocplates aur khane ka saman bheja tha to aapne phir dant diya tha itna kaun bhejta\n\nnahi mil paya tha but plan kar liya tha ki march mei to jarur milunga aapse aapke liye valentines day ka ek website bana diya aapka valentine dur hai pr itna nahi ki aapko akela feel kara de wo i loveee youu bacheeeee more than i just say bht pyar hai yarr tujhse bht jyada\n\nBeing and eldest daughter you always stood by my side and being a eldest son i never forgot to admire you love you being a support system to you i loveeeee youuuu more than anything like beyond anything"),
      month("mar", "March", "jpg", undefined, 1),
      month("apr", "April", "png"),
      month("may", "May", "jpg", 12, 2),
      month("jun", "June"),
      month("jul", "July", "jpg", undefined, 1),
      month("aug", "August", "jpg", 18, 3),
      month("sep", "September", "jpg", 18, 3),
      month("oct", "October", "jpg", undefined, 1),
      month("nov", "November", "jpg", undefined, 1),
      month("dec", "December")
    ]
  };

  /* June: bg + audio + photos live (user request 2026-12-25); days = 1. */
  var junMonth = WRAPPED_DATA.months[5];
  junMonth.bgSrc = "./images/bg/jun/bg.jpg";
  junMonth.audioSrc = "./audio/jun/jun.mp3";
  junMonth.daysTogether = 1;

  /* Sum of daysTogether across all months. Never NaN: non-numbers count 0. */
  export function computeTotalDays(data) {
    var months = (data && data.months) || [];
    var total = 0;
    for (var i = 0; i < months.length; i++) {
      var d = months[i] && months[i].daysTogether;
      if (typeof d === "number" && isFinite(d) && d > 0) total += d;
    }
    return total;
  }

  /* Structural check only — never edits data. */
  export function validateWrappedData(data) {
    var errors = [];
    var warnings = [];

    if (!data || typeof data !== "object") {
      return { valid: false, errors: ["WRAPPED_DATA is missing or not an object."], warnings: warnings, totalDays: 0 };
    }
    if (!Array.isArray(data.months) || data.months.length !== 12) {
      errors.push("months must be an array of exactly 12 entries (jan–dec).");
    } else {
      data.months.forEach(function (m, i) {
        var where = "months[" + i + "] (" + MONTH_IDS[i] + ")";
        if (!m || m.id !== MONTH_IDS[i]) errors.push(where + ": id must be '" + MONTH_IDS[i] + "'.");
        if (typeof m.daysTogether !== "number" || !isFinite(m.daysTogether) || m.daysTogether < 0) {
          errors.push(where + ": daysTogether must be a number >= 0.");
        }
        if (!Array.isArray(m.photos) || (m.photos.length > 0 && m.photos.length < 5) || m.photos.length > 18) {
          warnings.push(where + ": expected 0 (blank month) or 5–18 photo slots, found " + (m.photos ? m.photos.length : "none") + ".");
        }
        if (m.bgTone !== undefined && ["light", "dark", "auto"].indexOf(m.bgTone) === -1) {
          warnings.push(where + ": bgTone must be 'light', 'dark' or 'auto'.");
        }
        if (m.bgFocal !== undefined && typeof m.bgFocal !== "string") {
          warnings.push(where + ": bgFocal must be a string like 'center' or '50% 25%'.");
        }
        if (m.milestoneNote !== undefined && typeof m.milestoneNote !== "string") {
          warnings.push(where + ": milestoneNote must be a string.");
        }
        if (m.audioSrc !== undefined && typeof m.audioSrc !== "string") {
          warnings.push(where + ": audioSrc must be a string path.");
        }
      });
    }

    var vault = data.vault || {};
    if (typeof vault.question !== "string" || !vault.question.trim()) {
      warnings.push("vault.question is empty — set it in data.js.");
    }
    if (!Array.isArray(vault.acceptedAnswers) || !vault.acceptedAnswers.length) {
      errors.push("vault.acceptedAnswers must contain at least one answer.");
    }
    if (typeof vault.secretMessage !== "string" || !vault.secretMessage.trim()) {
      warnings.push("vault.secretMessage is empty — set it in data.js.");
    }
    if (vault.successAudioSrc !== undefined && typeof vault.successAudioSrc !== "string") {
      warnings.push("vault.successAudioSrc must be a string path.");
    }

    return {
      valid: errors.length === 0,
      errors: errors,
      warnings: warnings,
      totalDays: computeTotalDays(data)
    };
  }

  /* ES module exports: WRAPPED_DATA, computeTotalDays, validateWrappedData. */
