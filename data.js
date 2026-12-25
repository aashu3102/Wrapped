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
      month("mar", "March", "jpg", undefined, 1, "7th March haan jaan yahi wo date jab hamari calls hamari distance khatam hone ko tha i was so excited to meet you and little nervious also like i know i am coming to meet you but kya pata mai pasand aau ya na aau tujhe kya pata tu mujhse mine k baad block na kar de but aisa kuch nahi sochta bht hun\n\nmai college se class karke nikla aur itna excited tha ki 1 class pehle hi chor diya tha aur nikal gaya station tujhse baat karte karte Delhi pahucha bht strange tha wo din delhi pahucha to metro band hone wala tha jaldi jaldi pahcuha last metro tha wo jisme ham gaye thee phir station pahcuhe wo hamko bus wala side utara tha wahan se ghum k jana pada hamko station aur kitna lucky tha train khulne k 5 min k andar ham train board kar gaye\n\nagle din utra apne fav seher kanpur utra to metro liya aur bass ghum raha tha 8 baje pahucha kalyanpur lekin tum late hogayi thi wait kar raha tha baar bula raha tha kyuki itne din wait karne baad ab mujhse wait nai ho raha tha mujhe dekhna tha tumko in real tumko hug karna tha aur baas baatein karni thi tumse pr tum late thi chirkoli kahi ki\n\nphir ham kone mei baith gaye thee wait kar rahe thee tb dekha dur se ek lambi si ladki yellow top pehne mere pass aarahi thi dekh to liya tha lekin pretend karna padta na bubuuuuu phir tum aayi aur tumhara pehla word hi yahi tha aise kyun baitha hai ham uthe aur mujhe samajh nahi aaya to maine tumko side hug de diya pr aap mujhe bhaga din sed hogaya tha lekin koi nahi phir ham log moti jheel gaye\n\nwahan jakar hamne baatein ki maine apni website tujhe dikhayi aur phir tumne apni mere website padhte padhte tumko rona aaraha tha isilye dare dare tumhara hath pakad liye but tum thik thi to pakde rakha phir tumne mujhe apna website dia mai padh raha tha aur tumne mujhse achanak se kiss kar diya tha that moment pata nai mujhe kiya hogaya tha mera pura chehra red hogaya tha that moment mujhe pata chala aap bht touchy touchy ho and i was so happy ki meri bubuuuu itna pyar karti\n\nphir aapko jhula julte dekh raha tha kitna acha lag raha tha yarr phir ham dono tehel rahe thee phir\nmaine kuch majak kar diya tha to aap mujhe daudane lagi lekin pakad to nahi payi naa hehe\npr phir mai aaya aur ek jordar chamat pada mujhe chipak gaya tha kasam se\n\naur phir ham dono baithe thee bench pr ek dum se aap apna thighs mere thighs pr rakh diya aur bola lo ab kheecho photo karlo hard launch aur phir kissi kar di yarrrr 1st meet thi 🫠🫠mujhse bht blush blush aaraha tha aur aap karti ja rahi thi phir ham dono rave moti gaye to nikal rahe thee to maine aapka waist pakada bht dare dare but aapne roka toka nahi to i was like chalo thik hai\n\nphir ham log rawatpur gaye dominos se pizza mangaya ofcourse 1st meet tha i dont know what to order kisse tumko acha lagega aur ur mai bill karwane time thoda gussa hogaya tha cashier to aapne mujhe danta tha isiliye agli baar se iska khas khyal rakha ki nahi sabse ache se baat karenge phir ham dono ne khaya baat ki aur phir aapne niche mart mei le gayin wahan ghume phire aur phir aapke jane ka time hogaya its so heartbreaking tha metro mei mera breakdown hogaya yarrrr bht ajib lag raha tha dur jane mei kalyanpur aaya chorne ja raha tha to pura rasta rona aaraha tha kya bolun aapko jate nahi dekhna chahta tha ham log momos khane gaye pr uska dukan just khula tha aur sasu maa ka phone aagaya aur aapko jana tha isiliye nahi roka apko to aap ja rhi thi apke jane baad mai piche tk nahi mudna chahta tha warna mai phir bht rojata aur aap bhi nahi hoti isiliye tez tez bass nikalna chahta tha but i missed you so much\n\nstation pahucha aur bass soch soch kar hi rona aaraha tha but that day was beutifull\n\nthats all loveeeeeeee youuuuuuu bacheeeeee so much ❤️"),
      month("apr", "April", "png", undefined, 0, "April mei aana chahte thee aapke birthday pr but aapne aane nhi diya tickets karaye hue thee aane ka plan kar liya tha phir aapne bataya ki koi puja hone wali to bahar nahi aapayega aap to isiliye mat aana ham samjhe cheezon ko aur nahi aaye khair dur tha to aapke liye website hi bana diya jisse ham miss na kar paye aapko khus karne ka oppurtunity\n\n1 april k raat mei aapko bola please jagi rehna but aap so gayin 12 baje aapko wish nahi kar paya gussa tha ye soch raha tha ki maine itni mehnat ki itna dur tha phir bhi socha pr bubuuu ko meri efforts nahi dikhe bass 2 min jagne k liye hi bola tha pr fir bhi so gayi haan gussa tha bht jyada gussa tha bht jyada phir bol diya tha subh mei tum dukhi thi ham hurt thee website bheji story lagayi pr gussa itna tha ki baat nahi kar raha tha aapse . aap bhi phir gussa hogayi baat nahi kiya merese mandir chali gayin aur mere gusse k karan aapko birthday pr rula diya tha yarrr sorrrryyy abhi bhi guilt hai ki maine rulaya aapko birthday pr and i remember . Phir dhere dhere din bita ham aapko celebrate karna tha birthday aap chali gayin tayar bhi huin pr aapne photo aaram se bheja aur yaar aapne rula diya mere liye especially wo photo bhej kar aapne rula diya tha yarrr mai bht lucky manta aapke hone se meri life mei ."),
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

  /* March key moments (user text 2026-12-25). */
  WRAPPED_DATA.months[2].keyMoments = [
    "Jab aap baar baar mera ass pinch kar rhi thi aisa kaun karta 😭😭",
    "Jab Aapne bench pr kissi kar diya tha",
    "Mall mei aap mujhe Lingeries k dukan mei le gayi aur mujhse puch di ki ye kaisa lagega aur 2 aunty mujhse hi dekh rhi thi",
    "Jab aapne mujhe apne seene se laga liya tha aur mere ears k piche kissi diya tha"
  ];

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
