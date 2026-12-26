/* ============================================================================
   DEAR RAHMU ♡ — CENTRAL EDITABLE CONTENT FILE
   ----------------------------------------------------------------------------
   Welcome! This is the ONLY file you need to edit to personalize your website.
   You can open it with Notepad, VS Code, or any text editor.

   TIPS:
   - Keep the quotes ("...") and commas (,) intact when editing text.
   - To add a real photo: put it in assets/photos/ and update the `image:` line.
   - To add real music: put an MP3 in assets/music/ and set `src:` below.
   ============================================================================ */

window.SCRAPBOOK_CONTENT = {
  /* --------------------------------------------------------------------------
     GLOBAL SETTINGS
     -------------------------------------------------------------------------- */
  recipientName: "Rahmu",
  nickname: "Chudail",
  senderName: "Tahiii",
  importantDate: "13 November 2024",

  /* --------------------------------------------------------------------------
     MUSIC PLAYER SETTINGS
     - Uses the audio file located in assets/music/.
     - Plays automatically from the beginning when Rahmaa opens the "For You"
       letter, with pause/resume controls synced across desktop & mobile.
     -------------------------------------------------------------------------- */
  music: {
    src: "assets/music/Navjot_Ahuja_-_Khat__Official_Audio_(256k).mp3.mpeg",
    title: "Khat — Navjot Ahuja",
    subtitle: "Tap play anytime ♡",
    customSubtitle: "Playing for Rahmaa ♡",
    pausedSubtitle: "Paused · Tap to resume ♡"
  },

  /* --------------------------------------------------------------------------
     PAGE 1: THE SECRET ENVELOPE
     -------------------------------------------------------------------------- */
  envelope: {
    stampText: "13 NOV 2024",
    headline: "A little something for Rahmu ♡",
    note: "Sealed with patience, warmth & a tiny smile",
    buttonText: "Open your little surprise"
  },

  /* --------------------------------------------------------------------------
     PAGE 2: THE HOMEPAGE
     Replace the 3 placeholder image paths with your real photos if you like!
     -------------------------------------------------------------------------- */
  home: {
    eyebrow: "a secret handmade scrapbook",
    heading: "Dear Rahmu ♡",
    subtitle: "To my favourite human, and my little Chudail.",
    buttonText: "Explore our little world",
    stickyNote: "Started with a simple hello on 13 November 2024 ♡",
    handwrittenQuote:
      "Some people feel like soft rain on a warm afternoon — gentle, bright, and impossible to forget.",
    stickers: [
      "certified cutie",
      "rain lover ☔",
      "stage star ✨",
      "100% Chudail"
    ],
    heroPolaroids: [
      {
        image: "assets/photos/memory1.jpg.jpeg",
        caption: "Replace with your favourite smile ♡",
        date: "Photo 01",
        tilt: "-4deg",
        tape: "pink"
      },
      {
        image: "assets/photos/memory 2.jpg.jpeg",
        caption: "Rainy days & soft moments",
        date: "Photo 02",
        tilt: "3deg",
        tape: "lavender"
      },
      {
        image: "assets/photos/memory3.jpg.jpeg",
        caption: "Keep this spot for a real memory",
        date: "Photo 03",
        tilt: "-2.5deg",
        tape: "sage"
      }
    ]
  },

  /* --------------------------------------------------------------------------
     PAGE 3: OUR LITTLE MEMORIES (Pinterest-Style Polaroid Gallery)
     To replace a placeholder with a real photo:
     1. Drop your image inside assets/photos/ (example: pic1.jpg)
     2. Change `image: "assets/photos/placeholder-1.svg"` to `image: "assets/photos/pic1.jpg"`
     3. Update the `caption`, `date`, and `note`!
     Available categories: "moments", "silly", "details"
     -------------------------------------------------------------------------- */
  memoriesIntro: {
    eyebrow: "Chapter Two",
    heading: "Our Little Memories",
    subtitle:
      "Editable Polaroid frames waiting for your real photos — click any picture to look closer ♡"
  },
  memories: [
    {
      id: 1,
      image: "assets/photos/memory1.jpg.jpeg",
      caption: "Among all the gifts I received that day, the most precious one was the memory you created. Some moments deserve to be kept forever, and this is one of them ❤️",
      date: "15 Nov 2025",
      category: "moments",
      categoryLabel: "Favourite Moments",
      note: "Replace this caption with what made this moment special to you.",
      tape: "pink",
      tilt: "-2.5deg"
    },
    {
      id: 2,
      image: "assets/photos/memory 2.jpg.jpeg",
      caption: "Some days become memories without us even realising it, and this was one of them. Our Under25 journey gave me moments, laughter and a togetherness I'll always wish I could relive ❤️",
      date: "4 May 2026",
      category: "details",
      categoryLabel: "Little Details",
      note: "A spot saved for a cozy rainy-day picture or sky photo she loves.",
      tape: "lavender",
      tilt: "2deg"
    },
    {
      id: 3,
      image: "assets/photos/memory3.jpg.jpeg",
      caption: "Our little dance, right by our college bus stop. A memory I'll always smile about.",
      date: "17 Apr 2026",
      category: "moments",
      categoryLabel: "Favourite Moments",
      note: "Drop your photo in assets/photos/ and write your own memory note here.",
      tape: "sage",
      tilt: "-1.5deg"
    },
    {
      id: 4,
      image: "assets/photos/memory4.jpg.jpeg",
      caption: "One beautiful day at Bangalore Palace, one unforgettable memory with you.",
      date: "10 May 2026",
      category: "moments",
      categoryLabel: "Favourite Moments",
      note: "A placeholder frame for a proud moment or performance photo.",
      tape: "gold",
      tilt: "3deg"
    },
    {
      id: 5,
      image: "assets/photos/memory5.jpg.jpeg",
      caption: "You planned my outfit, but forgot to follow your own dress code 😂❤️",
      date: "6 Apr 2026",
      category: "silly",
      categoryLabel: "Silly Times",
      note: "Add a candid picture, funny screenshot, or coffee/chai memory here.",
      tape: "brown",
      tilt: "-2deg"
    },
    {
      id: 6,
      image: "assets/photos/memory6.jpg.jpeg",
      caption: "Happiest little chaos, a day I'll always wish I could relive ❤️",
      date: "6 May 2026",
      category: "silly",
      categoryLabel: "Silly Times",
      note: "Keep this Polaroid for her funniest or cutest candid expression.",
      tape: "pink",
      tilt: "2.5deg"
    },
    {
      id: 7,
      image: "assets/photos/memory7.jpg.jpeg",
      caption: "Your silly moments and my endless admiration 😂",
      date: "31 Mar 2026",
      category: "details",
      categoryLabel: "Little Details",
      note: "You can edit the date and note inside content.js anytime.",
      tape: "lavender",
      tilt: "-3deg"
    },
    {
      id: 8,
      image: "assets/photos/memory8.jpg.jpeg",
      caption: "Our little Cubbon Park picnic with friends, filled with laughter, fun and memories I'll always cherish. ❤️",
      date: "11 Jul 2026",
      category: "details",
      categoryLabel: "Little Details",
      note: "The best scrapbook pages are always the ones still waiting to be filled.",
      tape: "sage",
      tilt: "1.8deg"
    }
  ],

  /* --------------------------------------------------------------------------
     PAGE 4: 100 REASONS YOU'RE SPECIAL
     You can edit, replace, or reorder any of these 100 reasons easily!
     -------------------------------------------------------------------------- */
  reasonsIntro: {
    eyebrow: "Chapter Three",
    heading: "100 Reasons You're Special",
    subtitle: "Tap the card to reveal one tiny truth at a time ♡"
  },
  reasons: [
    "The way your smile quietly makes an ordinary day feel softer.",
    "How you have a whole universe of warmth tucked behind a tiny bit of craziness.",
    "Your love for the rain — honestly, it matches your gentle heart.",
    "Because even a simple conversation with you never feels boring.",
    "The effortless spark you bring every single time you step on stage.",
    "Your wonderfully chaotic Chudail energy (which is somehow impossible not to love).",
    "How you turn random, meaningless topics into the best conversations.",
    "The way you genuinely care about the people around you.",
    "Because you still find joy in the tiniest, simplest things.",
    "The calm feeling that comes just from knowing you're smiling somewhere.",
    "Your laugh — the kind that makes everyone else forget why they were stressed.",
    "How uniquely, unapologetically yourself you are.",
    "Because your dramatic reactions deserve at least three tiny awards.",
    "The kindness you carry even when you think nobody notices.",
    "How every little argument still ends up teaching me something gentle about caring.",
    "Your eyes light up whenever you talk about something you truly love.",
    "Because you make college days feel worth remembering years from now.",
    "Your adorable stubbornness (used strictly in the cutest way possible).",
    "The honesty in the way you feel things so deeply.",
    "How a tiny memory of you can randomly bring a smile on a tiring day.",
    "Because you never need to try too hard to be memorable.",
    "The elegance you show when you dance — pure joy in motion.",
    "Your wonderfully unpredictable mood switches from calm poet to full Chudail.",
    "How deeply you deserve every gentle thing this world has to offer.",
    "Because your heart is far softer than you pretend it is.",
    "The random jokes that make zero sense until we both start laughing anyway.",
    "How you remember small details people usually overlook.",
    "Because you're both brave and tender at the exact same time.",
    "The peace in sitting quietly with your thoughts and giving you space.",
    "How you make even confusing days worth learning from.",
    "Your natural grace — whether dressed up for a stage or just being yourself.",
    "Because you're the exact kind of rare human people thank Allah for meeting.",
    "The playful way you tease without ever losing your warmth.",
    "How easily you make a normal afternoon turn into a favourite story.",
    "Your patience and strength on days nobody sees how hard you're trying.",
    "Because life feels a little more colourful with your presence in it.",
    "The sweet way you get excited over little surprises.",
    "How you carry your dreams so quietly yet so passionately.",
    "Your voice when you're explaining something enthusiastically at 2x speed.",
    "Because you don't even realise how special you actually are.",
    "The sincerity behind every wish you make for the people you care about.",
    "How 13 November 2024 became a date quietly stamped in my memory.",
    "Your iconic Karaleeeee energy — truly one of a kind.",
    "Because you are soft without being weak, and strong without being cold.",
    "The way you notice the beauty in rainy clouds and quiet skies.",
    "How you brighten a room without ever asking for the spotlight.",
    "Your slightly mischievous grin when you're about to say something funny.",
    "Because being respectful of your silence feels as natural as laughing with you.",
    "The comfort of knowing you're genuinely rooting for good things.",
    "How you make even tiny moments feel scrapbook-worthy.",
    "Your creative spirit and the way you express yourself.",
    "Because you've taught me that caring isn't loud — it's consistent and gentle.",
    "The way your mood lifts when the weather turns cloudy and breezy.",
    "How effortlessly you balance sweetness and sass.",
    "Your thoughtfulness that shows up in subtle, quiet ways.",
    "Because every chapter of these college days has a brighter tint because of you.",
    "The cute chaos you bring whenever things start getting too serious.",
    "How you remind me to appreciate small, passing moments.",
    "Your resilience — you always find your way back to your spark.",
    "Because even on days words feel small, wishing you well comes naturally.",
    "The warmth you leave behind long after a conversation ends.",
    "How genuinely fun it is just to cheer for your happiness from the sidelines.",
    "Your ability to make someone's day better without even knowing you did.",
    "Because you deserve a life full of peace, ease, and soft mornings.",
    "The charm of your random storytelling.",
    "How you never fail to stay true to the heart you have.",
    "Your effortless style and the way you carry yourself with dignity.",
    "Because you're my favourite kind of unexpected plot twist.",
    "The sweetness hidden inside your tiny complaints.",
    "How you make me want to be kinder, calmer, and more thoughtful.",
    "Your unforgettable stage presence — genuinely mesmerizing.",
    "Because you have a laugh that feels like sunshine peeking through rainclouds.",
    "The pure genuineness in your intentions.",
    "How easy it is to make quiet duas for your safety and happiness.",
    "Your cute habit of having a hundred thoughts at once.",
    "Because you turn ordinary days into memories I'm grateful to keep.",
    "The softness of your heart towards the things that truly matter.",
    "How unforgettable a simple hello turned out to be.",
    "Your adorable Chudail title — earned fair and square with zero regrets.",
    "Because even your silence carries a quiet kind of grace.",
    "The way you deserve to be heard, understood, and treated gently.",
    "How bright your future is going to be when all your dreams unfold.",
    "Your warmth that makes small moments linger like pressed flowers.",
    "Because you're endlessly interesting — never a dull page in your story.",
    "The sincerity of your smile when something genuinely delights you.",
    "How you make me believe good people really do exist in this busy world.",
    "Your light-hearted craziness that keeps life from feeling too heavy.",
    "Because you're capable of far more than you ever give yourself credit for.",
    "The simple fact that you exist as wonderfully as you do.",
    "How much better a birthday feels when you know the person truly deserves joy.",
    "Your love for little aesthetic things — just like this scrapbook.",
    "Because you are worth every ounce of care and patience.",
    "The calm happiness I hope greets you in every season ahead.",
    "How you bring a sparkle to even the most ordinary weeks.",
    "Your unrepeatable blend of kindness, fire, grace, and chaos.",
    "Because looking back at these days will always bring a grateful smile.",
    "The quiet hope that life treats your gentle heart with endless softness.",
    "How deeply appreciated you are, even when nobody says it out loud.",
    "Because you make friendship feel like something worth framing forever.",
    "And simply — because you are Rahmu. That alone is more than enough. ♡"
  ],

  /* --------------------------------------------------------------------------
     PAGE 5: THE CHUDAIL CORNER
     Keep it playful, cute, and loving!
     -------------------------------------------------------------------------- */
  chudail: {
    eyebrow: "Chapter Four • Top Secret Department",
    heading: "The Chudail Corner",
    subtitle: "A lovingly silly corner officially dedicated to Rahmu's iconic nickname ✿",
    certificate: {
      badge: "OFFICIAL SEAL • 100% AUTHENTIC",
      title: "Officially certified Chudail",
      issuedToLabel: "Proudly Awarded To",
      issuedTo: "RAHMATHUNNISA",
      serial: "Certificate No. CHU-1311-2024",
      description:
        "This vintage document officially certifies that Chudail Kutti (Patti) holds permanent lifetime membership in the Honourable Society of Cutest Chudails — recognized for stealing smiles without a permit, loving rainy skies a little too passionately, bringing top-tier dramatic charm, and owning every stage she steps on.",
      termsTitle: "Special Terms & Conditions",
      clauses: [
        {
          title: "The Anger Management Clause",
          text: "“When you, Chudail , get angry, I officially enter silent mode. 😂 I might act like I don't care and pretend everything is normal, but the truth is, I'm secretly waiting for you to call me. Even though I'm scared to talk to you when you're angry because I know you'll eat me alive, I still end up coming back to you just to make you call me. Because no matter how much you scold me, I can never stay away from you for too long. ❤️😂”"
        },
        {
          title: "The Dangerous Chudail Warning ⚠️👻",
          text: "\"Sometimes you warn me, and I still don't listen to you. But in the end, I'm the one who gets beaten up by you! 😭🥲 O B BHOOT ZOOR VALAY! 😂 I don't know why I keep taking risks with you even after knowing how dangerous you are. You're not just Chudail Ji, you're a whole danger zone! But still, I somehow can't stay away from you. ❤️👻\""
        },
        {
          title: "The No-Matter-What Clause",
          text: "\"No matter how much we fight, how angry you get, or how many times you threaten to eat me alive, one thing will never change: I'll always come back to you. You can scold me, ignore me, or show me your full Chudail attitude, but you're still my favourite headache. 😂❤️ No matter what happens, I'll never let our bond fade away. You're stuck with me, Chudail Ji! 😭🫶\""
        },
        {
          title: "Lifetime Special Privilege",
          text: "\"No matter how much she irritates him, her smile will always be one of his favourite things.\""
        }
      ],
      declaration:
        "Certified Chudail by attitude, princess by heart, and permanently irreplaceable.",
      warning:
        "Warning: This friendship comes with unlimited drama, occasional fear, endless memories and a lifetime supply of affection. ♡",
      signatureLeft: "Department of Affection",
      signatureRight: "Signed, Tahii ♡"
    },
    cards: [
      {
        frontEmoji: "🎭",
        frontTitle: "Drama Rating",
        frontHint: "Tap to flip ↻",
        backText:
          "11/10 Oscar-worthy expressions — honestly, even a tiny eye-roll deserves background music and applause."
      },
      {
        frontEmoji: "☔",
        frontTitle: "Rain Radar",
        frontHint: "Tap to flip ↻",
        backText:
          "The second a single raindrop falls, Rahmu's happiness meter jumps straight to 1000%. Certified pluviophile!"
      },
      {
        frontEmoji: "✨",
        frontTitle: "Stage Energy",
        frontHint: "Tap to flip ↻",
        backText:
          "Steps on stage like she owns the spotlight, leaves everyone clapping, then acts totally casual about it."
      },
      {
        frontEmoji: "💌",
        frontTitle: "Smile Hazard",
        frontHint: "Tap to flip ↻",
        backText:
          "Warning: one unexpected Rahmu smile may cause sudden happiness and complete loss of whatever someone was saying."
      },
      {
        frontEmoji: "🦋",
        frontTitle: "Mood Forecast",
        frontHint: "Tap to flip ↻",
        backText:
          "60% gentle sweetheart, 30% playful chaos, 10% mysterious silence, and 100% impossible not to adore."
      },
      {
        frontEmoji: "👑",
        frontTitle: "Lifetime Title",
        frontHint: "Tap to flip ↻",
        backText:
          "The only Chudail in history who actually makes people's days brighter just by showing up and being herself."
      }
    ],
    buttonText: "Click if you're the cutest Chudail",
    buttonSubnote: "(Careful — pressing this locks your title forever ✿)",
    reveals: [
      {
        tag: "VERDICT CONFIRMED ♡",
        message:
          "Aha! Caught you clicking! Officially confirmed: you're the absolute cutest, most wonderfully dramatic, sweetest Chudail to ever exist — and somehow still my favourite human. Don't stop being you, Karaleeeee! 💛"
      },
      {
        tag: "BONUS CONFESSION ✿",
        message:
          "You clicked again? Okay fine, extra certificate granted: you officially get unlimited good-day wishes, soft rain vibes, and endless cheering from your favourite human. Zero returns or exchanges! ✨"
      },
      {
        tag: "FINAL RULING ♡",
        message:
          "Breaking news: local Chudail continues to be effortlessly precious and still has no idea how much joy her little moments bring. Keep smiling like that forever, Rahmu!"
      }
    ]
  },

  /* --------------------------------------------------------------------------
     PAGE 6: A LETTER FOR YOU
     Exact heartfelt letter preserved word-for-word.
     -------------------------------------------------------------------------- */
  letter: {
    eyebrow: "Chapter Five",
    heading: "A Letter For You",
    subtitle: "Break the wax seal whenever you're ready to read ♡",
    envelopeLabel: "For my Rahmaa",
    envelopeSub: "Read slowly, with a calm heart",
    openButton: "Open the letter",
    closeButton: "Fold letter back",
    dateStamp: "Birthday Edition • Made with duas",
    salutation: "To my Rahmaa, ❤️",
    paragraphs: [
      "First of all, happiest birthday rahmuu!",
      "Honestly, I don't even know how to put everything into words. Sometimes I feel like no matter how much I write, I'll still leave out a thousand things I wish I could tell you.",
      "This time, I don't want to go back and tell you how our story started. I think I've already told you that. Instead, I want to tell you how much you mean to me today.",
      "You know, when I look back at everything we've been through, one thing that makes me genuinely happy is knowing that I've had you beside me through so many different phases of my life. You've seen me happy, you've seen me struggling, you've seen my silly side and probably some of my worst days too. And somehow, you've been a part of all those moments.",
      "I don't think you realise how much your presence means to me. There have been days when I wasn't feeling like myself, days when things weren't going right, and moments when I didn't even know how to explain what was going on in my mind. But having you around made those moments a little easier.",
      "And it's not just about the difficult days. I love that you're also someone I get to share my happiness with. Every little achievement, every random happy moment, every stupid joke and every laugh becomes even better when I get to share it with you.",
      "I genuinely hope you never question your importance in my life. Because you're not just someone I talk to when I'm free or someone I remember only when something happens. You're someone whose presence I truly value, someone I feel lucky to have, and someone I never want to take for granted.",
      "And Rahmaa, there's something I really want you to remember.",
      "Just like you've been there for me through my ups and downs, I want to be there for you too. Not just when everything is going perfectly, but especially when it's not. On the days when you feel tired, when you feel misunderstood, when you don't feel like talking to anyone, or when life becomes a little too much, I hope you know you can always count on me.",
      "You don't have to pretend to be okay around me. You don't have to hide your tears or act strong all the time. If you ever need someone to listen, I'll listen. If you need someone to laugh with, I'll be there. And if you just need someone to sit beside you without saying a word, I'll be there for that too.",
      "I can't promise that I'll have a solution to every problem, but I can promise that you won't have to feel alone in facing them.",
      "I want to see you achieve everything you've ever dreamed of. I want to see you happy, confident, successful and proud of the person you're becoming. And whenever something beautiful happens in your life, I hope I get to be one of the people you excitedly tell.",
      "You deserve so many beautiful things, Rahmaa. And I hope this new chapter of your life brings you reasons to smile that you never even expected.",
      "Thank you for being a part of my story, for the memories, for the laughter and for all those little moments that became special without us even realising it.",
      "One thing I wish for you is that life treats your heart gently. May Allah protect you, guide you towards everything good, grant you peace and bless you with happiness in both this life and the hereafter.",
      "And Rahmaa, if I could wish for one more thing, it would be that someday, when you look back at these college days, you remember them with a beautiful smile.",
      "Happy Birthday once again, Karaleeeee. 💛",
      "Keep smiling, keep growing, and never stop being the person you are."
    ],
    signOffLine: "With lots of duas and affection,",
    signature: "Your Tahiii ❤️"
  },

  /* --------------------------------------------------------------------------
     PAGE 7: THE FINAL SURPRISE
     Sweet, sincere, and pressure-free.
     -------------------------------------------------------------------------- */
  surprise: {
    eyebrow: "The Final Page",
    heading: "Before you close this scrapbook...",
    subtitle: "There's just one quiet little note tucked at the very back.",
    buttonText: "One last little secret...",
    messageLines: [
      "Maybe this website started as a little surprise, but there's something I've wanted you to know...",
      "You're more special to me than you probably realise. And honestly, I'm really glad you're in my life.",
      "If this made you smile even a little, my mission is complete. ♡"
    ],
    footerNote: "Happy Birthday, Rahmu — wishing your heart all the peace & rain it loves.",
    replayButton: "Open from the envelope again",
    smileButton: "Send a smile ✨"
  }
};
