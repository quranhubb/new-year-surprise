import {
  JarNote,
  KeepsakeConfig,
  MonthlyEnvelope,
  PolaroidMemory,
  SkyWish,
} from '../types/keepsake';

export const KEEPSAKE_IMAGES = {
  hero: '/src/assets/images/hero_bestie_keepsake_1798734343805.jpg',
  chai: '/src/assets/images/polaroid_chai_gossip_1798734344823.jpg',
  sparklers: '/src/assets/images/polaroid_midnight_sparklers_1798734344051.jpg',
  scrapbook: '/src/assets/images/polaroid_scrapbook_letters_1798734343617.jpg',
  wishJar: '/src/assets/images/keepsake_wish_jar_1798734344744.jpg',
} as const;

export const DEFAULT_CONFIG: KeepsakeConfig = {
  bestieName: 'My Bestie',
  senderName: 'Your Favorite Human',
  nickname: 'Sweet Soul',
  insideJoke: 'Just one more 2-minute voice note that turned into 18 minutes',
  language: 'english',
  goldenSurpriseTitle: 'One Full Bestie Treat Day, On Me',
  goldenSurpriseDetail:
    'Redeem anytime in 2027 for your favorite café date, sweet dessert, endless photos, and zero-interruption catch-up hours.',
  customLetter: '',
  customJarNote: '',
};

export const BESTIE_JOKES: string[] = [
  'Our "quick 5-minute call" has a legal minimum duration of 1 hour and 42 minutes.',
  'If overthinking burned calories, both of us would be training for the Olympics right now.',
  'You are the only person allowed to steal the first bite of my dessert and still keep VIP status.',
  'Reminder: we are technically unpaid therapists, detectives, and stylists on a lifetime contract.',
  'Half of our friendship is laughing at a story neither of us remembers the beginning of.',
  'Nobody else gets to send a 12-part voice note starting with "okay short story."',
  'I trust your opinion on outfits faster than I trust any mirror in the house.',
];

export const DEFAULT_LETTER = {
  hinglish: `Meri sabse pyaari bestie,

Yeh saal khatam honay wala hai, aur sach bataun toh is pooray saal ki sabse khoobsurat cheez tumhari dosti thi. Har random panic call, har 2-minute wala 18-minute ka voice note, aur har woh din jab bas tumhare ek "haan yar" ne mood theek kar diya — main kabhi nahi bhool sakti.

2027 ke liye meri sirf yeh dua hai ke tumhara har din soft morning sunlight jaisa sukoon wala ho, tumhare saaray chupkay se dekhe hue khwaab poore hon, aur agar kabhi bura din aaye toh tumhe hamesha yaad rahe ke mere paas tumhare liye unlimited chai, memes, aur bina kisi filter ke pyaar hamesha ready hai.

Shukriya mera safe space banne ke liye, mujhe samajhne ke liye, aur meri zindagi ko itna cute aur loud bananay ke liye.

Agla saal bhi — aur uske baad har saal — hum dono sath hain, pakka promise!`,
  english: `My dearest bestie,

As this year gently wraps up, the honest truth is that your friendship was the single sweetest part of every single month. Every late-night overthinking call, every two-minute voice note that turned into a full podcast, and every ordinary day you somehow turned soft and hilarious — I treasure all of it.

For 2027, my biggest wish for you is quiet mornings that feel peaceful, bold dreams that finally unfold in your favor, and laughter so effortless it catches you off guard. Whenever a hard day sneaks up, please remember you always have an open seat, warm chai, and zero-judgment love waiting right here with me.

Thank you for being my safe place, my loudest cheerleader, and my favorite human to share life with.

Here is to 2027 — and every chapter after it — still right beside each other.`,
};

export const MONTHLY_ENVELOPES: MonthlyEnvelope[] = [
  {
    id: 1,
    monthShort: 'Jan',
    monthFull: 'January',
    tag: { hinglish: 'Fresh start', english: 'Fresh start' },
    title: {
      hinglish: 'Naya saal, naya drama (cute wala)',
      english: 'Soft beginnings & loud dreams',
    },
    note: {
      hinglish:
        'January mein pressure mat lena! Sirf apna mood acha rakho, garam chai piyo, aur chhotay chhotay wins celebrate karo. Tum zaten bohot amazing ho.',
      english:
        'No rushing into resolutions this month. Move gently, drink something warm, and celebrate the tiny wins first — you are already doing better than you think.',
    },
    coupon: {
      hinglish: '1x bina complain kiye lamba rant session sunne ka pass',
      english: 'Redeem for 1 uninterrupted comfort rant call',
    },
  },
  {
    id: 2,
    monthShort: 'Feb',
    monthFull: 'February',
    tag: { hinglish: 'Sweetness', english: 'Sweetness' },
    title: {
      hinglish: 'Mera permanent Valentine to tum ho',
      english: 'My favorite kind of love is you',
    },
    note: {
      hinglish:
        'Duniya jo bhi kahe, sabse loyal aur wholesome love story besties ki hoti hai. Is mahine khud ko bhi thoda princess treatment dena.',
      english:
        'The sweetest love story has always been the one between two best friends who show up for each other. Treat yourself gently all month long.',
    },
    coupon: {
      hinglish: '1x chai + meethi pastry meri taraf se (due date flexible!)',
      english: 'Redeem for 1 dessert & latte date on me',
    },
  },
  {
    id: 3,
    monthShort: 'Mar',
    monthFull: 'March',
    tag: { hinglish: 'Spring glow', english: 'Spring glow' },
    title: {
      hinglish: 'Tum phoolon se zyada pyaari ho',
      english: 'Blooming at your own pace',
    },
    note: {
      hinglish:
        'March ki hawa aur naye rang! Dua hai tumhari life ke har kone mein nayi khushiyan khilen aur koi cheez tumhari smile na chheen sake.',
      english:
        'Just like spring, may something bright and unexpected bloom in your life this month — quietly, naturally, and right on time.',
    },
    coupon: {
      hinglish: '1x golden-hour photo shoot jahan main 84 photos loongi',
      english: 'Redeem for 1 golden-hour photo session (84 takes included)',
    },
  },
  {
    id: 4,
    monthShort: 'Apr',
    monthFull: 'April',
    tag: { hinglish: 'Silly mood', english: 'Silly mood' },
    title: {
      hinglish: 'Zero seriousness allowed',
      english: 'Strict policy: laugh too hard',
    },
    note: {
      hinglish:
        'Agar koi tumhe tang kare, seedha mujhe screenshot bhejo. Hum dono mil kar aisa analysis karenge ke FBI bhi sharma jaye.',
      english:
        'If anyone ruins your mood this month, send the screenshot straight to me. We will run a thorough investigation and laugh until we cry.',
    },
    coupon: {
      hinglish: '1x emergency meme drop (10 funny reels back-to-back)',
      english: 'Redeem for 1 emergency reel & meme rescue pack',
    },
  },
  {
    id: 5,
    monthShort: 'May',
    monthFull: 'May',
    tag: { hinglish: 'Sunshine', english: 'Sunshine' },
    title: {
      hinglish: 'Thora sa sukoon, bohot si khushi',
      english: 'Slow afternoons & bright skies',
    },
    note: {
      hinglish:
        'Yaad rakhna: rest karna bhi productivity hai. May mein apne dimaag ko thodi chutti dena aur jo cheez dil ko khush kare wohi karna.',
      english:
        'Reminder for May: resting is not falling behind. Step away from the noise, sit near a window, and let yourself breathe freely.',
    },
    coupon: {
      hinglish: '1x movie night pick — tumhara choice, zero debate',
      english: 'Redeem for 1 cozy watch party, your movie pick',
    },
  },
  {
    id: 6,
    monthShort: 'Jun',
    monthFull: 'June',
    tag: { hinglish: 'Halfway mark', english: 'Halfway mark' },
    title: {
      hinglish: '6 months done, still my fave',
      english: 'Halfway through & still golden',
    },
    note: {
      hinglish:
        'Aadha saal guzar gaya aur main phir bhi tumse thaki nahi hoon — yeh real commitment hai! Proud of how strong and graceful you are.',
      english:
        'Half of 2027 already! Pause for a second and notice how gracefully you handled everything so far. I am endlessly proud of you.',
    },
    coupon: {
      hinglish: '1x ice-cream run ya late night sweet craving treat',
      english: 'Redeem for 1 spontaneous ice cream run',
    },
  },
  {
    id: 7,
    monthShort: 'Jul',
    monthFull: 'July',
    tag: { hinglish: 'Rainy vibes', english: 'Rainy vibes' },
    title: {
      hinglish: 'Baarish, pakoray & bestie talks',
      english: 'Rainy windows & warm playlists',
    },
    note: {
      hinglish:
        'July ki baarish wala mood: garam chai, khidki ke paas baithna, aur woh baatein jo kisi aur ko samajh nahi aatin.',
      english:
        'July feels like soft rain tapping the window, warm cups in both hands, and the kind of deep conversations only we understand.',
    },
    coupon: {
      hinglish: '1x custom mood playlist jo main sirf tumhare liye banaoon',
      english: 'Redeem for 1 handpicked rainy-day playlist',
    },
  },
  {
    id: 8,
    monthShort: 'Aug',
    monthFull: 'August',
    tag: { hinglish: 'Confidence', english: 'Confidence' },
    title: {
      hinglish: 'Apni worth kabhi kam na samajhna',
      english: 'Never shrink for anyone',
    },
    note: {
      hinglish:
        'Tum woh light ho jo kisi bhi boring room ko warm bana deti hai. August mein apne dreams ke liye poori confidence se haan kehna.',
      english:
        'You walk into ordinary rooms and make them warmer without even trying. Say yes to the big, shiny opportunity calling your name.',
    },
    coupon: {
      hinglish: '1x personal hype-speech voice note (guaranteed goosebumps)',
      english: 'Redeem for 1 full-volume hype-up voice note',
    },
  },
  {
    id: 9,
    monthShort: 'Sep',
    monthFull: 'September',
    tag: { hinglish: 'Cozy turn', english: 'Cozy turn' },
    title: {
      hinglish: 'Golden leaves & soft hearts',
      english: 'Gentle turns & peaceful energy',
    },
    note: {
      hinglish:
        'Har badalti cheez darne ki nahi hoti; kabhi kabhi naye season se hi behtar log aur behtar kismat aati hai. Allah tumhe har mushkil se bachaye.',
      english:
        'Not every change is something to fear — sometimes shifting seasons carry the exact blessings you have been quietly praying for.',
    },
    coupon: {
      hinglish: '1x outfit approval hotline (reply under 90 seconds!)',
      english: 'Redeem for 1 express outfit-check hotline call',
    },
  },
  {
    id: 10,
    monthShort: 'Oct',
    monthFull: 'October',
    tag: { hinglish: 'Magic hour', english: 'Magic hour' },
    title: {
      hinglish: 'Sabse pyari October energy',
      english: 'Crisp evenings & warm hearts',
    },
    note: {
      hinglish:
        'October ka matlab: soft shawls, sunset walks, aur woh cute silence jisme bolnay ki bhi zaroorat na ho. Always rooting for you!',
      english:
        'October is sweater weather, amber sunsets, and the rare comfort of someone who understands even your quiet moods.',
    },
    coupon: {
      hinglish: '1x sunset walk aur unlimited gossip session',
      english: 'Redeem for 1 sunset walk & catch-up hour',
    },
  },
  {
    id: 11,
    monthShort: 'Nov',
    monthFull: 'November',
    tag: { hinglish: 'Gratitude', english: 'Gratitude' },
    title: {
      hinglish: 'Har dua mein tumhara naam hota hai',
      english: 'Grateful for you, always',
    },
    note: {
      hinglish:
        'Sach kahun toh shukar hai is duniya mein itni achi rooh hai aur woh meri bestie hai. Tum meri life ki sabse pyaari blessing ho.',
      english:
        'If I had to list every blessing in my life on a tiny piece of paper, your name would be circled twice at the very top.',
    },
    coupon: {
      hinglish: '1x handwritten appreciation letter jab bhi dil chahay',
      english: 'Redeem for 1 handwritten keepsake note anytime',
    },
  },
  {
    id: 12,
    monthShort: 'Dec',
    monthFull: 'December',
    tag: { hinglish: 'Full circle', english: 'Full circle' },
    title: {
      hinglish: 'Humne ek aur saal jeet liya!',
      english: 'Another year, still side by side',
    },
    note: {
      hinglish:
        'December tak aate aate hum dono ke paas aur 1000 inside jokes honge. Phir dubara new year ki sparklers jala kar 2028 mein enter karenge!',
      english:
        'By December we will have a whole new shelf of stories, photos, and inside jokes. Cannot wait to light sparklers into the next year together.',
    },
    coupon: {
      hinglish: 'Lifetime renewal: 2028 mein bhi tum meri bestie hi rahogi',
      english: 'Auto-renews: Forever bestie contract for 2028',
    },
  },
];

export const JAR_NOTES: JarNote[] = [
  {
    id: 'j1',
    mood: { hinglish: 'Pure truth', english: 'Pure truth' },
    text: {
      hinglish: 'Tumhari hasi literally serotonin aur instant peace ka combo hai.',
      english: 'Your laugh is genuinely the fastest cure for a heavy day.',
    },
  },
  {
    id: 'j2',
    mood: { hinglish: 'Tea time', english: 'Tea time' },
    text: {
      hinglish: 'Ek tum hi ho jisko main aadha story suna kar bhi expect karti hoon poora context samajh jaye.',
      english: 'You are the only person I can send zero context to and you still know the plot.',
    },
  },
  {
    id: 'j3',
    mood: { hinglish: 'Soft reminder', english: 'Soft reminder' },
    text: {
      hinglish: 'Jitna khayal sabka rakhti ho, uska aadha khayal apna bhi rakh liya karo, cutie.',
      english: 'Please save at least half of the kindness you pour into everyone else for yourself.',
    },
  },
  {
    id: 'j4',
    mood: { hinglish: '2027 prediction', english: '2027 prediction' },
    text: {
      hinglish: '2027 mein tumhara glow-up itna strong hoga ke pura feed jealous ho jaye.',
      english: '2027 is quietly lining up the softest, happiest plot twist just for you.',
    },
  },
  {
    id: 'j5',
    mood: { hinglish: 'Funny fact', english: 'Funny fact' },
    text: {
      hinglish: 'Agar hum dono ko koi reality show de de toh 10 million views pehle episode mein hi aa jayen.',
      english: 'Our voice notes alone could win Best Comedy Podcast of the year.',
    },
  },
  {
    id: 'j6',
    mood: { hinglish: 'Heart note', english: 'Heart note' },
    text: {
      hinglish: 'Jab bhi lage koi nahi samajhta, yaad rakhna tumhara ek dedicated fan club yahin baitha hai.',
      english: 'Whenever you feel unseen, remember your loudest, softest fan club is right here.',
    },
  },
  {
    id: 'j7',
    mood: { hinglish: 'Dua', english: 'Wish' },
    text: {
      hinglish: 'Dua hai 2027 mein tumhare har darwaze se sukoon, sehat aur barkat andar aaye.',
      english: 'May every door that opens for you in 2027 bring calm, joy, and good people.',
    },
  },
  {
    id: 'j8',
    mood: { hinglish: 'Cute fact', english: 'Cute fact' },
    text: {
      hinglish: 'Tum sirf achi dost nahi, woh insaan ho jis ke sath chup rehna bhi comfort deta hai.',
      english: 'Even silence feels warm and cozy when I am spending it with you.',
    },
  },
  {
    id: 'j9',
    mood: { hinglish: 'Confidence boost', english: 'Confidence boost' },
    text: {
      hinglish: 'Tumhara dil bohot saaf hai, aur yeh cheez tumhe duniya mein sabse khoobsurat banati hai.',
      english: 'Your heart is extraordinarily gentle, and it makes everything around you prettier.',
    },
  },
  {
    id: 'j10',
    mood: { hinglish: 'Promise', english: 'Promise' },
    text: {
      hinglish: 'Boorhay honay ke baad bhi hum rocking chairs pe baith kar logon ki baatein discuss karenge.',
      english: 'Even at 80, we will still be sipping tea and dissecting every tiny life update.',
    },
  },
  {
    id: 'j11',
    mood: { hinglish: 'Tiny check-in', english: 'Tiny check-in' },
    text: {
      hinglish: 'Pani pi liya? Shoulders relax karo, forehead unfurl karo, aur ab ek pyari si smile do.',
      english: 'Have you had water today? Drop your shoulders, breathe slow, and give one little smile.',
    },
  },
  {
    id: 'j12',
    mood: { hinglish: 'Favorite thing', english: 'Favorite thing' },
    text: {
      hinglish: 'Tumhara "bataun?" sunte hi mera dil instant 200% khush ho jata hai.',
      english: 'Hearing you start a sentence with "wait listen" instantly brightens my whole hour.',
    },
  },
];

export const POLAROID_MEMORIES: PolaroidMemory[] = [
  {
    id: 'p1',
    indexLabel: '01 / 06',
    dateLabel: 'Chai & Gossip',
    image: KEEPSAKE_IMAGES.chai,
    imageAlt: 'Hand-painted watercolor illustration of two ceramic mugs of rose latte and chai with pastries beside an open diary',
    frontTitle: {
      hinglish: 'Humari therapy sessions',
      english: 'Our cozy therapy sessions',
    },
    frontCaption: {
      hinglish: 'Ek cup chai, do hazaar topics',
      english: 'One warm cup, twenty life plots',
    },
    backNote: {
      hinglish:
        'Chahe koi chhoti si confusion ho ya duniya bhar ki thakan, tumse 10 minute baat karke sab kuch halka aur solvable lagta hai. Best therapist award goes to you.',
      english:
        'No matter how tangled a week feels, ten quiet minutes catching up with you untangles everything. You make every heavy feeling feel lighter.',
    },
  },
  {
    id: 'p2',
    indexLabel: '02 / 06',
    dateLabel: 'Midnight Promise',
    image: KEEPSAKE_IMAGES.sparklers,
    imageAlt: 'Watercolor storybook illustration of two cozy bunny best friends watching starry skies with golden New Year sparklers',
    frontTitle: {
      hinglish: 'Har saal ki sparklers',
      english: 'Sparklers under pink skies',
    },
    frontCaption: {
      hinglish: '2026 to 2027, side by side',
      english: 'Stepping into 2027 together',
    },
    backNote: {
      hinglish:
        'Saal badaltay rahenge, calendars puranay ho jayenge, par meri favorite tradition hamesha yeh rahegi ke naye saal ki pehli wish tumhare liye maangun.',
      english:
        'Calendars flip and seasons rush past, yet my favorite tradition stays the same: wishing the very brightest year ahead for you first.',
    },
  },
  {
    id: 'p3',
    indexLabel: '03 / 06',
    dateLabel: 'Little Notes',
    image: KEEPSAKE_IMAGES.scrapbook,
    imageAlt: 'Overhead watercolor illustration of a linen scrapbook journal surrounded by wax-sealed cream letters and pressed pink camellias',
    frontTitle: {
      hinglish: 'Unspoken understanding',
      english: 'Kept between the pages',
    },
    frontCaption: {
      hinglish: 'Woh yaadein jo kabhi purani nahi hotin',
      english: 'Memories pressed like flowers',
    },
    backNote: {
      hinglish:
        'Tumhare sath har ordinary Tuesday bhi ek cute movie scene jaisa lagta hai. Shukriya meri memory book mein itne pyare chapters likhne ke liye.',
      english:
        'Even the most ordinary weekday turns into a memory worth keeping when you are part of it. Thank you for filling my chapters with warmth.',
    },
  },
  {
    id: 'p4',
    indexLabel: '04 / 06',
    dateLabel: 'Voice Notes',
    motif: 'ribbon',
    frontTitle: {
      hinglish: '2-minute podcast episodes',
      english: 'The 18-minute "quick" update',
    },
    frontCaption: {
      hinglish: 'Best audio drama of the decade',
      english: 'Zero skips, 1.5x speed optional',
    },
    backNote: {
      hinglish:
        'Sach bataun toh jab tumhara lamba voice note aata hai, main headphones lagati hoon jaise koi premium Netflix series release ho gayi ho.',
      english:
        'Seeing a long voice note pop up from you is genuinely better than any weekend movie release. I press play immediately.',
    },
  },
  {
    id: 'p5',
    indexLabel: '05 / 06',
    dateLabel: 'Safe Space',
    motif: 'stars',
    frontTitle: {
      hinglish: 'Zero-filter honesty',
      english: 'Unfiltered & completely safe',
    },
    frontCaption: {
      hinglish: 'Har mood mein accepted',
      english: 'Every version of me welcome',
    },
    backNote: {
      hinglish:
        'Tumhare saamne kabhi pretend nahi karna parta ke sab perfect hai. Rona ho, hasna ho, ya bina wajah blush karna ho — tum sab handle karti ho.',
      english:
        'With you, I never have to edit myself or pretend I have it all figured out. Your grace turns every honest moment into comfort.',
    },
  },
  {
    id: 'p6',
    indexLabel: '06 / 06',
    dateLabel: 'Future Us',
    motif: 'tea',
    frontTitle: {
      hinglish: '2027 ke plans',
      english: 'Everything still waiting for us',
    },
    frontCaption: {
      hinglish: 'More laughs, more matching outfits',
      english: 'New cities, cafés & quiet laughs',
    },
    backNote: {
      hinglish:
        'Abhi toh humari bohot saari unplanned adventures, late-night drives, aesthetic coffees, aur iconic photos baaki hain. Ready ho 2027 ke liye?',
      english:
        'We still have so many spontaneous drives, café corners, sunset photos, and belly-laughs left to collect. Ready for our favorite year yet?',
    },
  },
];

export const INITIAL_WISHES: SkyWish[] = [
  {
    id: 'w1',
    text: 'May 2027 bring calm mornings & big happy surprises',
    author: 'From Me',
    tone: 'rose',
    createdAt: Date.now() - 8600000,
  },
  {
    id: 'w2',
    text: 'May every quiet wish in your heart gently come true',
    author: 'Bestie Wish',
    tone: 'champagne',
    createdAt: Date.now() - 5400000,
  },
  {
    id: 'w3',
    text: 'Unlimited chai, zero stress & louder laughs together',
    author: '2027 Pact',
    tone: 'pearl',
    createdAt: Date.now() - 2800000,
  },
  {
    id: 'w4',
    text: 'May your heart stay soft & your dreams grow fearless',
    author: 'Always',
    tone: 'rose',
    createdAt: Date.now() - 1200000,
  },
];

export const TEASING_NO_LABELS = {
  hinglish: [
    'No',
    'Acha ji? Dobara socho',
    'Ye button kharab hai',
    'Rude nahi ban\'na!',
    'Pakka? Haan dabao na',
    'Ab toh bhaag gaya',
  ],
  english: [
    'No',
    'Excuse me? Try again',
    'This button is broken',
    'Nice try, cutie',
    'Only Yes works here',
    'Caught too slow!',
  ],
};
