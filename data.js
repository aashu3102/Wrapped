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
        "Before this year ends, I just want to tell you how much you mean to me, Barbie. I know we haven't had a perfect year, we've had our fights, misunderstandings, difficult days and moments when we didn't know how to deal with things, but through all of it, I've got to know you a little more and love you a little deeper. I love your childish side, your endless talks, your little anger, your smile and even those small things you probably don't realise I notice. I know you have so many responsibilities and things to manage every day, yet you still make space for me in your life, and I genuinely value that. I don't expect us to be perfect in the coming year either; I just want us to keep understanding each other, communicating better and never stop putting efforts into what we have. I'm genuinely excited for all the things we are yet to experience together. I hope I get to love you through many more years, celebrate your achievements, hold your hand through difficult days and someday build the home we've talked about. Thank you for being my Barbie. I love you, and I'm really glad it's you. ❤️"
    },

    /* MONTH BY MONTH — EDIT EACH MONTH BELOW */
    months: [
      month("jan", "January", "jpg", undefined, 0, "Tumhare sath mil to nahi paya tha but itne dur hote hue bhi ham log kitna memories banaye thee bacheeee teri snaps teri smile teri eyes all i love and especially you jaan bht jyada\n\nhamari video calls late evening calls endless talks i cherish all them kash teri pass ho pata to nya saal tere sath mana pata"),
      month("feb", "February", "jpg", undefined, 0, "Mujhe yaad hai tumhare periods aaaye thee aur tum bht pain mei thi tumne mujhse bola tha kuch khane mann kar raha maine pucha tha kya tb aapne bola tha ki kuch chatpata pr mai mana kar raha tha to aapne daant diya tha mujhe pr maine aapko blinkit se dher sara chocplates aur khane ka saman bheja tha to aapne phir dant diya tha itna kaun bhejta\n\nnahi mil paya tha but plan kar liya tha ki march mei to jarur milunga aapse aapke liye valentines day ka ek website bana diya aapka valentine dur hai pr itna nahi ki aapko akela feel kara de wo i loveee youu bacheeeee more than i just say bht pyar hai yarr tujhse bht jyada\n\nBeing and eldest daughter you always stood by my side and being a eldest son i never forgot to admire you love you being a support system to you i loveeeee youuuu more than anything like beyond anything"),
      month("mar", "March", "jpg", undefined, 1, "7th March haan jaan yahi wo date jab hamari calls hamari distance khatam hone ko tha i was so excited to meet you and little nervious also like i know i am coming to meet you but kya pata mai pasand aau ya na aau tujhe kya pata tu mujhse mine k baad block na kar de but aisa kuch nahi sochta bht hun\n\nmai college se class karke nikla aur itna excited tha ki 1 class pehle hi chor diya tha aur nikal gaya station tujhse baat karte karte Delhi pahucha bht strange tha wo din delhi pahucha to metro band hone wala tha jaldi jaldi pahcuha last metro tha wo jisme ham gaye thee phir station pahcuhe wo hamko bus wala side utara tha wahan se ghum k jana pada hamko station aur kitna lucky tha train khulne k 5 min k andar ham train board kar gaye\n\nagle din utra apne fav seher kanpur utra to metro liya aur bass ghum raha tha 8 baje pahucha kalyanpur lekin tum late hogayi thi wait kar raha tha baar bula raha tha kyuki itne din wait karne baad ab mujhse wait nai ho raha tha mujhe dekhna tha tumko in real tumko hug karna tha aur baas baatein karni thi tumse pr tum late thi chirkoli kahi ki\n\nphir ham kone mei baith gaye thee wait kar rahe thee tb dekha dur se ek lambi si ladki yellow top pehne mere pass aarahi thi dekh to liya tha lekin pretend karna padta na bubuuuuu phir tum aayi aur tumhara pehla word hi yahi tha aise kyun baitha hai ham uthe aur mujhe samajh nahi aaya to maine tumko side hug de diya pr aap mujhe bhaga din sed hogaya tha lekin koi nahi phir ham log moti jheel gaye\n\nwahan jakar hamne baatein ki maine apni website tujhe dikhayi aur phir tumne apni mere website padhte padhte tumko rona aaraha tha isilye dare dare tumhara hath pakad liye but tum thik thi to pakde rakha phir tumne mujhe apna website dia mai padh raha tha aur tumne mujhse achanak se kiss kar diya tha that moment pata nai mujhe kiya hogaya tha mera pura chehra red hogaya tha that moment mujhe pata chala aap bht touchy touchy ho and i was so happy ki meri bubuuuu itna pyar karti\n\nphir aapko jhula julte dekh raha tha kitna acha lag raha tha yarr phir ham dono tehel rahe thee phir\nmaine kuch majak kar diya tha to aap mujhe daudane lagi lekin pakad to nahi payi naa hehe\npr phir mai aaya aur ek jordar chamat pada mujhe chipak gaya tha kasam se\n\naur phir ham dono baithe thee bench pr ek dum se aap apna thighs mere thighs pr rakh diya aur bola lo ab kheecho photo karlo hard launch aur phir kissi kar di yarrrr 1st meet thi 🫠🫠mujhse bht blush blush aaraha tha aur aap karti ja rahi thi phir ham dono rave moti gaye to nikal rahe thee to maine aapka waist pakada bht dare dare but aapne roka toka nahi to i was like chalo thik hai\n\nphir ham log rawatpur gaye dominos se pizza mangaya ofcourse 1st meet tha i dont know what to order kisse tumko acha lagega aur ur mai bill karwane time thoda gussa hogaya tha cashier to aapne mujhe danta tha isiliye agli baar se iska khas khyal rakha ki nahi sabse ache se baat karenge phir ham dono ne khaya baat ki aur phir aapne niche mart mei le gayin wahan ghume phire aur phir aapke jane ka time hogaya its so heartbreaking tha metro mei mera breakdown hogaya yarrrr bht ajib lag raha tha dur jane mei kalyanpur aaya chorne ja raha tha to pura rasta rona aaraha tha kya bolun aapko jate nahi dekhna chahta tha ham log momos khane gaye pr uska dukan just khula tha aur sasu maa ka phone aagaya aur aapko jana tha isiliye nahi roka apko to aap ja rhi thi apke jane baad mai piche tk nahi mudna chahta tha warna mai phir bht rojata aur aap bhi nahi hoti isiliye tez tez bass nikalna chahta tha but i missed you so much\n\nstation pahucha aur bass soch soch kar hi rona aaraha tha but that day was beutifull\n\nthats all loveeeeeeee youuuuuuu bacheeeeee so much ❤️"),
      month("apr", "April", "png", undefined, 0, "April mei aana chahte thee aapke birthday pr but aapne aane nhi diya tickets karaye hue thee aane ka plan kar liya tha phir aapne bataya ki koi puja hone wali to bahar nahi aapayega aap to isiliye mat aana ham samjhe cheezon ko aur nahi aaye khair dur tha to aapke liye website hi bana diya jisse ham miss na kar paye aapko khus karne ka oppurtunity\n\n1 april k raat mei aapko bola please jagi rehna but aap so gayin 12 baje aapko wish nahi kar paya gussa tha ye soch raha tha ki maine itni mehnat ki itna dur tha phir bhi socha pr bubuuu ko meri efforts nahi dikhe bass 2 min jagne k liye hi bola tha pr fir bhi so gayi haan gussa tha bht jyada gussa tha bht jyada phir bol diya tha subh mei tum dukhi thi ham hurt thee website bheji story lagayi pr gussa itna tha ki baat nahi kar raha tha aapse . aap bhi phir gussa hogayi baat nahi kiya merese mandir chali gayin aur mere gusse k karan aapko birthday pr rula diya tha yarrr sorrrryyy abhi bhi guilt hai ki maine rulaya aapko birthday pr and i remember . Phir dhere dhere din bita ham aapko celebrate karna tha birthday aap chali gayin tayar bhi huin pr aapne photo aaram se bheja aur yaar aapne rula diya mere liye especially wo photo bhej kar aapne rula diya tha yarrr mai bht lucky manta aapke hone se meri life mei ."),
      month("may", "May", "jpg", 12, 2, "finally ek mahine k wait k baad ham dono phirse mil rahe thee mujhe chicken pox hogaya tha tumhari yaad aati thi bht video calls pr ham dono ka pura din jata tha puchti rehti thi babuuu ki kaisa hoon tabyat kaisa hai tumse baat karte rehta tha dekhta rehta tha sote thee ham dono sath mei yarrrr apna wo time bht kamal ka tha bht acha tha maine bola bubuuu red sarie pehno n mujhe dekhna hai tum kaisi lagti ho aur maine jab dekha aapko by god pagal hogaya pura\n\nkhair phir ham 13 may ko mil rahe thee may 13 may 13 karne mai nikla 12 ko train mei tha tb tumne ke shock de diya ki pata nahi mil payenge ki nahi tum thoda wait krogi aur yahi sab soch kr mai bht tension mei tha already delhi pahuch gaya tha aur kuch samajh nahi aaraha tha phir bhi baitha train mei subh pahucha kanpur pakda metro aur 2 chakkar lagane k baad phir 9 baje utra kalyanpur\n\nphir se bubuuuu late aayi pr iss baar thoda tension leke thoda darr leke aur wo dikh bhi raha tha uss din bata nahi raha tha but mai dekh pa raha tujhe bht jyada dar lag raha tha sasu maa se ladayi hogayi thi\ntum pareshan thi bubuuuuu mai ache se dekh rha tha\n\nPar usse pehle mai aapke liye gifts laya tha usko chupana tha aapko isiliye crossing hote aapke ghar pass aaya aapko gifts pakda diye phir aap gayin aur change krke aagayin 😑😑😑\n\nphir ham dono metro liye rawatpur gaye rave moti wahan pr aapne sandwich laya tha aapne diya mujhe\npr khane ka mann nahi tha to rakh diya aapko pyas laga tha to paani laaya bhukh bhi laga tha lekin khul raha tha sab to available nahi tha to ham log mall ghumme mall ghumne k baad rave moti k samne aapne kuch to khilaya tha bread nd butter tha kya tha arr aap samajh gayi hogi ab tk\n\nphir ham dono moti jheel gaye ticket kata raha to phir aap piche se mera bum chiki ko kabhi pinch kar rhi hain jabhi spank kar rhi hain wo bhi road pr 20rs rakhne k bahane 20 baar bad touch kar diya 😭😭😭😭phir ticket leke andar gaye iss time towel laya tha aapke liye aapko diya pasina pocha aur pani piya\n\nphotos liye ham dono dher sari baatein hui aapka kiss yarrrrrr its magical wahan se bored hoke ham dono llr hospital gaye chinese wok ye wohi outlet hai jahan se shirf order hota tha aapke liye aaj pehli baar sath kha raha tha aapke sath baith kr aapke pass baith kar aap khila rhi thi yarrrrr\n\nphir kha pikar aapke ghar jane ka time hogaya sad hogaya tha bht jyada thoda der hi bita paya tha aapke sath upar gaye ticket katwaya kar wapas aaraha tha aapne bola babu please hug me mai itna emotional hogaya yarr mai kya bataun reason hai but mai aaya maine kiya ache se nahi ho pa raha tha maine kiya tha lift pass lekin jaab jeene se chadhne ja raha tha tb aapne bola aur mai aapko ache se apne pass apne chest se laga liya aur aapko wo swing and kiss diya which was just an imagination ki aapko bhi koi kare upar gaye ham dono aapne lip kiss kiya hamare relationship ki 1st lip kiss wowwwwwwwww\n\nupar gaye baithe to babu hamko pakad kar rone lagi yarrrrr mujhe bhi rona aagaya pr khud ko sambhala tujhe suna aur bass gale laga liya sasu maa se ladd kar aayi thi isiliye bachha mera tut gaya ek dum se pr mai hoon na jaan tere pass hamesha bht lamba ho jayega short short batatata ab aapko\n\nphir metro se utre crossing par kiye maine bola ruk rahe ek din aur tumne danta phir bhi nahi sune ruk gaye shantey mei kapde laye nahi thee tumne polo tshirt gift ki white wali agle din mandir gaye puja kiye abhi as a gf bf but future mei husband wife banke aane k liye pray kiye nikal liye\n\nmoti jheel gaye maggie khaye aapne roast kiya aesthetic photos khiche kisses hui . aapke dher sare photos khiche aapne bht bhgaya ek kiss k liye aankh band karwaya to aap bhag rhi thi but mere se kahan bhag payega aapne kissi di aur ham dono rave moti aaye kuch kiya nahi kha nhi paye auto liya aapne mai roya aap sambhali kalyanpur aayein thoda market ghuma aur ek frooti pikar aap auto mei baith kar ghar. bht roya metro mei central se jab delhi k liye nikla tha tb bhi train me room pahuch kar bass rota raha 2 din bht jyada tode"),
      month("jun", "June"),
      month("jul", "July", "jpg", undefined, 1, "Now its time for my Birthday mera birthday tha aur mai kanpur aaraha tha celebrate karne aarah tha\nmera pehla birthday tha bachpan k baad jahan ham full excited thee celebrate karne k liye kyuki tum ho mere pass aur mere se jyada tum excited thi isiliye mai aur tha mai aaya kanpur pahucha metro liya aaya sidha kalyanpur wahan pr gaya subh subh room liya tayar hua naha dho kar pahucha metro station aap aayin ham log utre rawatpur wahan se pahuche rave moti aur subh subh nikal liye Jk temple k liye par sab kuch khul raha tha aur ham log pahuche hi thee just to bass bahar se hi dekh kr ghum kar photos khichane lage aur phir wahan se ham dono zquare gaye same spot same food but i remember aapko manchurian khane ki bht mann tha par aap kha nahi pa rahi thin isiliye maine chowmein aur manchurian order kiya tha chinese wok se ham dono ne khaya dher sari baatein ki aur phir aapne mera surprise dikhaya\n\nTrust me 12 baja tha aur aap 11 56 tk jagi huin thi aur 12 bajne k baad aapka wish nahi aaya tha bht udas hogaya tha bht hi jyada wait karta raha sab wish kar rahe thee shirf aapka wish na aane se mai bht down tha subh bhi aapse mila aapne wish nahi kiya mai aur down hogaya bilkul acha nahi lag raha tha gussa tha hurt feel kar raha tha fir aapne gift dene k baad mujhe sara bataya aur mai bht jyada udas hogaya maine galat samjh liya tha .\n\nPhir ham log wapas rave moti aaye wahan pr aapke liye burger king se chocolate shake liya aur aapke sath pi raha tha share kiya aapne mere sath snaps li aapne ham dono mast pi rahe thee baat kar rhe thee but hamare pass kaafi time tha to ham dono Ganga Barrage chale gaye wahan jake hamne sabse pehle to dekha aapki kuch photos khichi phir ham dono maggie khane gaye wahan maggie khaya aur phir auto kar liya aapko tution padhane jana tha to direct auto kiya\n\nIsi din pantaloons mei aapne ek dress try kiya aur aap mujhe tease karne lagi ki yahan se curve aise tha aisa lag rha tha kya mast lag raha tha kash tum bhi dekh pate aur aapne bht tease kiya mujhe kya bataun aapne bht jyada kia tha aur mai nahi dekh paya iska guilt bhi bht tha phir baat karte karte aagaya aapka tution wala rasta aap chali gayin aur ham bhi nikal gaye room"),
      month("aug", "August", "jpg", 18, 3, "August day 01\nAgle din ham log phir mile zsquare gaye mast khaya piya chinese wok se chinese khana\nbaat kar rahe thee mood nahi kar raha tha ghumte ghumte rest chahiye tha ham dono phir gaye rave moti wahan se mangaya chili potato usko mast khaya baatein kar rahe thee phir maine aapko insist kiya ki wo dress phir se try karo aur iss time phone kaise le jana maine bataya aapko aapne apna phone diya mera wala dala kapdo mei aur aap le gayin ab bahar mai full excited ki ab photo dekhunga ab dekhunga aap kaisi lag rhi hain maine dekha wahan se nikal kar bhayiii o my godddd hot diva you slayy gurl itni hot lag rhi thi yarr andar rehta tere sath to kissi kar hi deta ek dum Phir wahan se ham dono moti jheel gaye wahan photos khichi garmi bht tha to pani refill kar raha tha apne meri photos khichi maine aapki aur kitna mast mast photo aaya Aur most important uss din Girlfriends day tha aapke sath tha mai wow\nPhir moti jheel se nikle aapke jane ka time ho raha tha ham dono ne phir kalyanpur aake wahan se wow momos gaye bada wala momos ka combo order kiya pr uske aane se pehle aap khoyi huin thi\nPhir order aaya ham dono ne khaya baatein ki jane ka time aaya mera aankh pura bhara hua rone ko mana kiya tha aapne ro pa nhi raha tha kya bolun yarr kyun jane deti ho hamko rakh lo n apne pass\n\nAugust 02\nisi mahine mai dobara wapas aaraha tha kyuki mujhe kisi ne to bola tha maann kar raha milne ka lekin nahi aa paoge tum to phir maine ticket kata aur bass pahuch gaya kanpur uss time bauni bhi aayi hui thi to airbnb airbnb kar rhi thi baat ho raha tha apna par mil nahi raha tha to tumne bola ki chalo chor do agli baar dekhna phir ham kanpur utre metro pakde sidha kalyanpur phir room liye fresh hue tayar hue aur aagaye metro wahan pr tum thi already uske sath tumko change karna tha to tum pehle uske room gayi ham metro mei ghum rahe thee tum aagayi change karke phir ham bhi aagaye yarrr kitni mast lag rhi thi tall and sexyy metro pr photos liye aur wahan se aagaye zsquare aaye chinese wok wahan se khana khaya ghuma baatein ki photos liya phir wahan se nikle ham dono gaye spm wahan pr photos khichi mast aapka ek photo tha jahan aap kiss kar rhi thi aur aapka neck wow yarrr kitni pyariii hai yarr meri bubuuuu phir wahan se wapas aap uski room gayin change kiya aur phir aagayin aapko chorne gaya phir wahan se apne room\n\nAugust 03\nnext day milna to tha hi ham dono mile metro station wahan se gaye rave moti baithe khane ko kuch dekh rhe thee pr kuch tha nahi to ham dono niche burger king aagaye phi wahan pr chocolate shake managaya piya masti ki aapke sath wahan se phir rave k samne wale restaurant gaye pav bhaji aur masala dosa order kiya dono khaye mast phir nikal gye kuch samajh nahi aaraha tha to ham dono gaye ganga barrage wahan se atal ghat gaye andar gaye baithe baat kiya aur aapne mujhe baingan khila diya aapko pata hai hamko nahi pasand phir bhi huhh ruko tum shaddi k baad tumko boiled kathal ki sabzi aur paratha khilaunga baad mei maar lena lekin tum ruko yaad hai hamko ache se phir wahan se ghumte ghumte time hogaya tha tumko chorna bhi tha to bass nikal gaye bass yahi tha apna august meet 3 days coutnless memories ."),
      month("sep", "September", "jpg", 18, 3, "maine airbnb book kiya tha sab kuch plan kiya tha pr hamari ladayi hogayi thi kyuki tumne bataya nahi tha ki tumko wapas se wahi sab yaad aajata pr mujhe aisa lag raha tha ki babu kyun nahi aarahi maine aisa kya kar diya ki pehle aane ko ready thi lekin ab achanak se kiya kar diya kya hua bht ladai hua khatam karne aaya tha lekin dur kitna hi reh lunga terese ham kanpur aaye metro liye kalyanpur aaye aur iss time tum time pr thi wahan se ham dono rave moti gaye yahi discussion phirse hua ham log ka tum nahi aarahi thi gussa hoke chala gaya tha pr kaise jata tumko chor kar tu to jaan hai yarr meri\n\npar phir finally tum maan gayi ham log gaye tumko comfortable kiye maine change kiya trousers tumhare liye laya tha lekin tumne pehna hi nahi ham log mast gaana baja kar enjoy kar rahe thee tum aayi mere pass mere arms k around wrap kar gayi cuddle kiye aur jab ham tumko pakde thee yarr tum bht shant  thi bilkul aisa lag raha tha ki ab tum so jaogi par sone nahi diye tumko phir ham log baat kiye tumko bhuk laga tha phir maine order karke mangaya aur ham log khaye phir tum reels dekhne lagi ham tumhare thighs pr sar rakhe tumhara pet pakde aur so gaye tumhara event tha tum ja sakti thi hamko chor kar pr tum nahi gayi bacheee ham uthe ham log dance kiye chai banaye ek to inka chaipati itna gobar ki kya bole room mei aaye tum run karke ham tumko uthaye aur ek mast swinging kiss kar diye hook line pr wow yarr kya mast tha wo abhi bhi sochta to bht acha feel hota\n\nphir yahi sab karte jane ka time aagaya maine change kiya chorne gaya tumko chorkar wapas aaya room mei aur yarrr itna bekar feel ho raha tha n kya bole rona aaraha tha aisa lag raha tha arr yarr abhi to yahi thi kahan chali gayi bht bekar lag raha tha wahi bed wahi room aur so rahe thee to pillow se tumhari smell yarr ye sab hua din khatam phir mai nikla aaya university wahan tum aayi ham log cafe gaye mast khaye sandwhich aur panner roll , roll acha tha wahan ka pr sandwhich ka jaisa tum boli thi wahi bol kar aaye thee wo bc dushra de diye yahan se khane k baad ham dono gaye zsqaure\n\nwahan jaake chinese wok se order kiye khakar phir pura mall ghume aur phir sham mei aaye wow momos pr wahan pr bhi tumhare bataya hua order diya lekin phir dushra de diya aur ladayi hui wo alag pr iss bar ladayi hua to meri galti nahi thi aur tum janti  ho ham galat nahi hote to ham kisi ka nahi sehte to mera koi galti nahi tha\n\nphir ham log gaye spm wahan utre photos khiche aur phir lift se niche utre hug kiya hamne kiss kiya aur phir paidal paidal aagaya tumko chora tution wale rasta mei ghum kar ham bhi chale gaye pr tum diary chor di thi apne hi pass to tum wapas aayi usko dene phir tumse diary leke tumko byee bolke wapas station aagaye train aaya aur jate time itna kharab lag raha tha n yarr kya bole bachaa\n\nsept 03\nisi month mere college mei kaand hogaya tha phir chuthi hogaya tha hamko tumhare pass to aana tha to ham soche ghar bhi ho aate 1 saal ho gaya tha vaise bhi phir ham delhi gaye wahan jakar ghar ka ticket kate aana to hamko 2 ko tha kyuki tumne bulaya tha movie dekhne pr ye gandu k chalte chuthi tha to pehle hi aagaya tumne naya top lia tha aur jeans to tum usme aayi yarrrrrr najar hi nahi hatt rhi thi tumhare upar se itni sexyyy lag rhi thi n yarrr kya bataye ham log metro pr baithe thee mast mast photo khiche phir metro k andar khiche wahan se apna adda pr aaye chinese wok se manaye aur tum hamko chopstick se khana sikha rhi pr ham to desi hai ye sab bht jyada hogaya nahi sikh pata phir khakr baithe baat ka rahe thee wahan se nikle to ham log gaye masala dosa aur pav bhaji khane wahi zsqaure pass mast tent k niche baith kar khaye dono husband wife khane wale hi hai\nwahan se khakr nikle to metro station wala book stall pr gaye wahan pr hamko Haunted adeline deti padhne ko ki padh kar dekho bc kya kya padhti tumlog itna dark fanatsy bhi nahi padhna hota\n\nphir ham log gaye spm hospital wahan pr photos khiche aur aapka badhiya badhiya photos khiche phir kissi hug karke nikl gaye"),
      month("oct", "October", "jpg", undefined, 1, "next day ham log mile iss time to ham log pehle rave moti gaye kuch khane pr unka wo area hi band tha to wahan se burger king aaye piye ham dono chocloate shake piye phir wahan se ham dono college gaye aur canteen gaye kuch tha hi nahi bidh alag se tha to bass ham donut aur tum cup cakke li wahan se square wapas aake ghume tehle wow momos mei khakar phir baat karte karte ghume jane ka time aagaya tha to  tumko chor kar central nikal gaye iss baar tumse dur jane ka dukh bhi thaa aur gharr jane ki khushi lekin mann nahi kar raha tha train laga hua tha lekin jane ka mann nahi kiya pr jana pada"),
      month("nov", "November", "jpg", undefined, 1, "diwali k pehle aana tha lekin without ticket tha uss raat bht kosis kiya aane ka wapas station se station ghum raha tha par seat kahi nahi mila to phir naup pass ruk gaye delhi yarr bht dukhi tha kuch samajh nahi aaraha tha ki hua kya ye phir maine pucha kab aaun tum boli iss date pr aana to  ham class karne wapas aaye class attend karke wapas se nikle train pakadne phir delhi pahucha iss time to aagaya khair phir kanpur pahucha aur train late thi kuch to acha hua iss time train me hi fresh hoke change karke utra aur phir mila tumse aur yayy apna movie date tha ham log turant gaye ramayan dekhne tum itni khus thi yarr kya bole movie to ham room mei dekhe hai tumhare sath to movie se jyada tumko dekhe thee itni pyari lag rhi thi bubuuuu lekin kuch bhi bolo bht acha experince tha tumhare sath movie dekhne mei agle saal part 2 pr bhi aaunga tbhi to complete hoga phir movie dekh kar nikle to gaye zsqaure wahan se khane baat karne mei sham hogaya pr maja aagaya kuch kaho ye ferero roser ka hava banakr rakha hai usse acha to chole bhature kha lete ham dono pr maja aaya jaaan bht"),
      month("dec", "December", "jpg", undefined, 0, "dec nahi mil paye kyuki tumhara semester khatam hogaya aur possible nahi tha so yaa yahi tha pura wrapped iss saal ka aur dekho maine plan kiya tha 31st ko bhejne ko aur kitna bhi pehle bhejne ka kosis kiya par aaj hi bhej pa raha loveeeeeeeeeeeee youuuuuuuuuu soooooooooooooo muchhhhh meri jaaaaannnn shirf ye saal nahi aane wale har saal mei bass tumhare sath rehna hamesha teri shadow banke yarrr kuch bhi ho bc iss saal ka december bc phir kabhi na aaye kabhi nahi jitna pura saal mei ups and down nahi aaye utna to ye month mei aagaya but mai nahi khona chahta tumko hamesha apne pass rakhna chahta hamesha tujhe hi kiss karna chahta tere sth time spend karna travel karna har cheez bass tumhare sath  hi karna bass itna hi tha i hope you have liked what i have made for u please forgive me jaaaaan tera hi hun hamesha galti hota gussa hojata overthink karta par tere se pyar bhi utna hi jyada karta loveeeeee youuuuuu bacheeeee and a Happy new year in advance we have successfully renewed our subscription ❤️")
    ]
  };

  /* June: bg + audio + photos live (user request 2026-12-25); days = 1. */
  var junMonth = WRAPPED_DATA.months[5];
  junMonth.bgSrc = "./images/bg/jun/bg.jpg";
  junMonth.audioSrc = "./audio/jun/jun.mp3";
  junMonth.daysTogether = 1;
  junMonth.story = "June mei ham ujjain gaye hue thee pura trip se thake hare wapas laut rahe thee aapke ghar pe mummy thi nahi aap bahar nikal sakti thin aapne bass bola ki milne aajao mai train mei tha maine socha bhi nahi aur ticket kat lia milne k liye aur mai trip k baad bht excited tha aapse milne k liye mai delhi pahucha usi din raat mei train thi meri jaldi jaldi packing kia aur bass wait karne laga aapse milne k liye sham hua mai nikla metro lia sidha station aagaya wait kar rha tha aapse baat kar raha tha bht raat hogayi thi pr aap mere liye kuch surprise bana rahi thin to aap jagi hui thin aapse baat ho raha tha mast train shuru hogaya tha aur agli subh kanpur mei mai bht excited tha bht khus tha subh utra kanpur metro liya aur aane k liye nikal gaya mai kalyanpur pahucha aap aayin ham dono moti jheel gaye wahan ghume baat kiye maine aapko prasad diya aur phir ek koone mei gaye wahan photos khichayi aapne kiss kiya phir maine kiss kiya ache ache photos khichaye aur wow yarr itna maja aaya naa kya bataun phir ham dono zsquare gaye chinese wok pass baithe apna wo spot you remember babeeey isi din k baad ham dono ka wo spot bana ham dono hakka noodles khaye dher sari baatein ki aur phir jane ka time hogaya bass fir kya tha metro liye aur aapko chor diye kalyanpur phir wapas central aakr usi train se wapas jisse aaye thee";
  junMonth.keyMoments = [
    "Long kissing sessions",
    "maine aapko jhumka diya aapne wo pehna phir dikhaya"
  ];

  /* March key moments (user text 2026-12-25). */
  WRAPPED_DATA.months[2].keyMoments = [
    "Jab aap baar baar mera ass pinch kar rhi thi aisa kaun karta 😭😭",
    "Jab Aapne bench pr kissi kar diya tha",
    "Mall mei aap mujhe Lingeries k dukan mei le gayi aur mujhse puch di ki ye kaisa lagega aur 2 aunty mujhse hi dekh rhi thi",
    "Jab aapne mujhe apne seene se laga liya tha aur mere ears k piche kissi diya tha"
  ];

  /* May key moments (user text 2026-12-25). */
  WRAPPED_DATA.months[4].keyMoments = [
    "Maine apni bubuuu ka mall mei ass spank kiya maaja aaya bounce hoke jo bahar aaya na wowwwwwww",
    "Ham dono mandir gaye puja ki sath mei promise kiya ek dushre k liye pray kiya aur prasad leke wapas aur uska flower abhi bhi hai mere pass"
  ];

  /* July key moments (user text 2026-12-25). */
  WRAPPED_DATA.months[6].keyMoments = [
    "aapne tease kiya apni dress pehen kar",
    "birthday pr pehli baar itna khus thee ham"
  ];

  /* August key moments (user text 2026-12-25). */
  WRAPPED_DATA.months[7].keyMoments = [
    "Apne wo dress pehen kar dikaya",
    "aur moti jheel mei hamari masti"
  ];

  /* September key moments (user text 2026-12-25). */
  WRAPPED_DATA.months[8].keyMoments = [
    "aapko hug karke jo cuddle kiye thee yarrr kitna mast tha wo",
    "aap jo bhag kar aayi aur aapko kissi kiya i loved it",
    "aapke thighs pr soya tha wo bhi bht relaxing tha",
    "aapke sath photoshoot",
    "aur apka wo haunted adeline book dikhana aur padhwana"
  ];

  /* November key moments (user text 2026-12-25). */
  WRAPPED_DATA.months[10].keyMoments = [
    "iska to key moment yahi hai agar milna likha hota to aaj nahi to kal mil hi lenge uss time nahi aapaye nahi mil paye aur uss time ghar mei bhi tum jaldi chali jati lekin dekho bhagwan mila hi diye"
  ];

  /* November: forced dark tone (user report 2026-12-25 — sheet text unreadable); dark edge scrim + dark slate theme keep text readable. */
  WRAPPED_DATA.months[10].bgTone = "dark";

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
