import { buildPhotoCollections } from '../utils/photoRegistry';

/**
 * CENTRALIZED BIRTHDAY PERSONALIZATION CONFIGURATION
 * --------------------------------------------------
 * Edit this single file to customize every name, date, message,
 * photo, letter, gift, quiz question, music track, and Evil Eye theme color.
 */

export const birthdayConfig = {
  // Core Identities
  recipientName: 'Keerthana',
  senderName: 'Jeevaprasanth',
  projectTitle: 'KS | A Special Birthday Surprise',
  birthdayDate: 'A Very Special Day',

  // Evil Eye / Nazar Theme Palette
  theme: {
    royalBlue: '#263CBA',
    deepNavy: '#10123C',
    electricBlue: '#425BE8',
    turquoise: '#53D7DF',
    skyBlue: '#A9E8F1',
    pureWhite: '#FFFFFF',
    softGold: '#E9BD54',
    lightCream: '#FFF9E8',
  },

  // Media Paths (replace with your own .mp3 / .mp4 files in /public/assets/media/)
  media: {
    musicPath: '', // e.g. '/assets/media/birthday-melody.mp3'
    musicTitle: 'A Melody for Keerthana',
    videoMessagePath: '', // e.g. '/assets/media/birthday-video.mp4'
    sfx: {
      envelopeOpen: '',
      chime: '',
      celebration: '',
      candleBlow: '',
    },
  },

  // Section 00: Opening Interactive Treat Question
  treatQuestion: {
    eyebrow: 'Before We Begin... 🧿',
    heading: 'Hey Keerthanaaa... 👀',
    question: 'Enaku Treat Veppiya? 🥺❤️',
    supportingText: 'Will you give me a birthday treat?',
    yesLabel: 'YES ❤️',
    noLabel: 'NO 🙈',
    yesCelebrationHeading: "Yayyyy! I knew you wouldn't disappoint me! 😂❤️",
    yesUnlockMessage: 'Okay, now you have unlocked something special...',
    escapeMessages: [
      'Oops! Too slow 😂',
      'Nice try! 🙈',
      'No escape from this question!',
      'Only YES will work! 😂',
      'Come on Keerthana! ❤️',
    ],
  },

  // Section 01: The Private Invitation
  invitation: {
    eyebrow: 'PRIVATE INVITATION · A VERY SPECIAL DAY',
    greeting: 'Hey Keerthana...',
    subtitle: 'Someone has prepared something special for you.',
    ctaLabel: 'Open Your Surprise',
    revealedMessage: 'A luminous universe of warmth, memories, and surprises awaits you...',
    hint: 'Tip: Turn up your sound for the full experience ✨',
  },

  // Section 02: The Grand Birthday Reveal
  hero: {
    eyebrow: 'A Celebration Crafted With Care',
    heading: 'Happy Birthday, Keerthana! ❤️',
    subtitle: 'Today is all about celebrating someone truly special.',
    badgeText: 'Protected by good vibes & curated by Jeevaprasanth 🧿',
    scrollPrompt: 'Scroll down to unwrap your surprises',
  },

  // Section 03: A Little Something About You
  appreciation: {
    eyebrow: 'Chapter One · From The Heart',
    heading: 'Some People Make Life More Beautiful...',
    subheading:
      'Every little detail about you brings warmth, kindness, and quiet magic to the people lucky enough to know you.',
    cards: [
      {
        id: 1,
        title: 'Your Radiant Smile',
        message: 'Your smile makes ordinary moments brighter.',
        tag: 'Pure Warmth',
        accent: '#53D7DF',
      },
      {
        id: 2,
        title: 'Endless Happiness',
        message: 'You deserve all the happiness in the world.',
        tag: 'Always',
        accent: '#425BE8',
      },
      {
        id: 3,
        title: 'A New Chapter',
        message: 'May this new chapter bring beautiful memories.',
        tag: 'New Beginnings',
        accent: '#E9BD54',
      },
      {
        id: 4,
        title: 'One Of A Kind',
        message: 'Never forget how special you are.',
        tag: 'Unforgettable',
        accent: '#A9E8F1',
      },
    ],
  },

  // Section 04: Beautiful Memories Gallery (Regular Personal Photos — excludes Final.jpeg)
  gallery: {
    eyebrow: 'Chapter Two · Captured Moments',
    heading: 'Our Beautiful Memories ❤️',
    subheading: 'Every picture holds a little story...',
    photos: [
      {
        id: 'mem-1',
        src: '/assets/photos/First.jpeg',
        title: 'A Beautiful Memory',
        caption: 'A Beautiful Memory',
      },
      {
        id: 'mem-2',
        src: '/assets/photos/second.jpeg',
        title: 'A Special Moment',
        caption: 'A Special Moment',
      },
      {
        id: 'mem-3',
        src: '/assets/photos/Third.jpeg',
        title: 'Captured With Love',
        caption: 'Captured With Love',
      },
      {
        id: 'mem-4',
        src: '/assets/photos/fourth.jpeg',
        title: 'A Beautiful Memory',
        caption: 'A Beautiful Memory',
      },
      {
        id: 'mem-5',
        src: '/assets/photos/fifth.jpeg',
        title: 'A Special Moment',
        caption: 'A Special Moment',
      },
      {
        id: 'mem-6',
        src: '/assets/photos/sixth.jpeg',
        title: 'Captured With Love',
        caption: 'Captured With Love',
      },
    ],
  },

  // Section 05: A Letter From Jeevaprasanth
  letter: {
    eyebrow: 'Chapter Three · Sealed With Care',
    heading: 'A Letter Written Just For You...',
    envelopePrompt: 'Tap the wax heart seal to open your letter',
    salutation: 'Dear Keerthana,',
    paragraphs: [
      'On your special day, I just want to remind you how wonderful you are.',
      'I hope your life is always filled with beautiful moments, genuine smiles, endless happiness, and dreams coming true.',
      'May every new day bring something worth smiling about.',
      'Keep shining, keep smiling, and always be yourself.',
      'Wishing you the happiest birthday!',
    ],
    closing: 'With warm wishes,',
    signature: 'Jeevaprasanth ❤️',
  },

  // Section 06: Six Mystery Surprises + Bonus 7th Secret Gift
  gifts: {
    eyebrow: 'Chapter Four · Unwrap The Magic',
    heading: 'Six Mystery Surprises',
    subheading:
      'Each keepsake box hides a unique surprise made just for you. Open all six to unlock one final secret gift.',
    items: [
      {
        id: 1,
        label: 'Gift 01',
        title: 'A Beautiful Birthday Wish',
        type: 'wish',
        ribbonColor: '#53D7DF',
        boxGradient: 'linear-gradient(145deg, #1B2B7D 0%, #10123C 100%)',
        content: {
          headline: 'May Your Light Never Dim',
          message:
            'May this birthday mark the beginning of your brightest, happiest year yet — protected from every worry, filled with peace in your heart, and dreams unfolding effortlessly.',
          badge: 'Wish Granted ✨',
        },
      },
      {
        id: 2,
        label: 'Gift 02',
        title: 'A Special Photo Reveal',
        type: 'photo',
        ribbonColor: '#E9BD54',
        boxGradient: 'linear-gradient(145deg, #263CBA 0%, #10123C 100%)',
        content: {
          headline: 'A Little Memory Just For You ❤️',
          photoSrc: '/assets/photos/special.jpeg',
          caption:
            'Some pictures are more than just pictures. They hold beautiful moments that deserve to be remembered.',
        },
      },
      {
        id: 3,
        label: 'Gift 03',
        title: 'Appreciation Notes',
        type: 'notes',
        ribbonColor: '#A9E8F1',
        boxGradient: 'linear-gradient(145deg, #1E328E 0%, #0D1036 100%)',
        content: {
          headline: 'Little Things Worth Celebrating',
          notes: [
            'The kindness you carry so naturally.',
            'The calm and warmth in your presence.',
            'Your ability to make people feel genuinely heard.',
            'The effortless grace in everything you do.',
          ],
        },
      },
      {
        id: 4,
        label: 'Gift 04',
        title: 'Catch The Stars Mini-Game',
        type: 'minigame',
        ribbonColor: '#53D7DF',
        boxGradient: 'linear-gradient(145deg, #21379E 0%, #10123C 100%)',
        content: {
          headline: 'Catch 8 Birthday Hearts & Charms!',
          description:
            'Tap the glowing turquoise & golden hearts before they drift away to reveal a sweet reward.',
          rewardMessage:
            'You caught every heart! Just like in real life, you effortlessly win everyone over. 💙✨',
        },
      },
      {
        id: 5,
        label: 'Gift 05',
        title: 'A Surprise Video Message',
        type: 'video',
        ribbonColor: '#E9BD54',
        boxGradient: 'linear-gradient(145deg, #273FB5 0%, #111542 100%)',
        content: {
          headline: 'A Birthday Reel For Keerthana',
          subtitle: 'Press play to watch your special birthday tribute.',
          slides: [
            'To someone who makes the world kinder just by being in it...',
            'Here is to laughter that echoes and smiles that stay...',
            'Happy Birthday, Keerthana — from Jeevaprasanth ❤️',
          ],
        },
      },
      {
        id: 6,
        label: 'Gift 06',
        title: 'A Secret Emotional Message',
        type: 'secret',
        ribbonColor: '#425BE8',
        boxGradient: 'linear-gradient(145deg, #192978 0%, #0B0E2E 100%)',
        content: {
          headline: 'Just Between These Lines...',
          message:
            'No matter how busy life gets or how fast seasons change, always remember there is someone cheering quietly for your happiness, proud of who you are, and grateful you exist.',
          signature: '— Jeevaprasanth',
        },
      },
    ],
    bonusGift: {
      title: 'The Seventh Secret: A Crown of Nazar Stars',
      message:
        'You unlocked all six surprises! Consider this your official golden charm for a year guarded by good fortune, endless peace, and every wish coming back multiplied.',
      affirmation: 'You are deeply appreciated today and always, Keerthana. 🧿✨',
    },
  },

  // Section 07: A Little Fun Quiz
  quiz: {
    eyebrow: 'Chapter Five · Playful Moments',
    heading: 'A Little Fun Quiz',
    subheading: 'Five playful questions crafted just for the birthday star.',
    questions: [
      {
        id: 1,
        question: 'What kind of birthday moment feels most magical to Keerthana?',
        options: [
          'A cozy evening with heartfelt wishes & warm lights',
          'A surprise celebration filled with laughter & music',
          'A peaceful getaway under a sky full of stars',
          'All of the above, as long as the smiles are real',
        ],
        correctIndex: 3,
        feedback: 'Pure magic always begins with genuine smiles and thoughtful moments! ✨',
      },
      {
        id: 2,
        question: 'What superpower does your smile secretly hold?',
        options: [
          'Turning an ordinary Tuesday into a good day',
          'Making everyone around feel instantly at ease',
          'Shining brighter than starlight',
          'Every single one of these!',
        ],
        correctIndex: 3,
        feedback: 'Confirmed: Your smile is officially an unstoppable ray of sunshine. 💙',
      },
      {
        id: 3,
        question: 'Which treat belongs right at the center of today’s celebration?',
        options: [
          'Velvety chocolate cake with golden sparkles',
          'Blueberry cream cake with shimmering sugar pearls',
          'Warm caramel dessert with candles to wish upon',
          'Whichever cake comes with the biggest birthday wish!',
        ],
        correctIndex: 3,
        feedback: 'The sweetest part of any cake is the wish made right before blowing out the candles! 🎂',
      },
      {
        id: 4,
        question: 'What deserves to fill every page of your upcoming year?',
        options: [
          'Peaceful mornings and fearless dreams',
          'Unforgettable adventures and joyful laughter',
          'Kind people and moments worth framing',
          'All of these wrapped into one incredible year',
        ],
        correctIndex: 3,
        feedback: 'Nothing less than the very best belongs in your next chapter. 💫',
      },
      {
        id: 5,
        question: 'Who hopes this birthday brings you the biggest smile today?',
        options: [
          'Jeevaprasanth, who crafted every detail of this surprise',
          'Someone who truly appreciates how wonderful you are',
          'A friend rooting for your happiness every day',
          'All three — because they are all Jeevaprasanth! ❤️',
        ],
        correctIndex: 3,
        feedback: 'Every single animation and word here was made just to see you smile! ❤️',
      },
    ],
    bonusSurprise: {
      title: 'Quiz Bonus Unlocked: Golden Nazar Birthday Pass',
      message:
        'You aced the birthday vibe check! Today’s official decree: zero worries allowed, unlimited happiness granted, and one extra wish saved just for you.',
    },
  },

  // Section 08: Make A Wish
  makeAWish: {
    eyebrow: 'Chapter Six · Close Your Eyes',
    heading: 'Make A Wish',
    subheading:
      'Think of something your heart truly desires, then tap each candle—or blow gently into your microphone—to make your wish.',
    candleCount: 5,
    afterBlowMessage: 'May all your beautiful wishes come true, Keerthana!',
  },

  // Section 09: A Box Full of Happiness
  happinessBox: {
    eyebrow: 'Chapter Seven · Infinite Warmth',
    heading: 'A Box Full of Happiness',
    subheading:
      'Tap the keepsake box for a new joyful note, or discover the hidden glowing charms tucked around this midnight sanctuary.',
    surprises: [
      {
        category: 'Warm Wish',
        text: 'May you always find small reasons to smile even on the quietest days.',
      },
      {
        category: 'Gentle Reminder',
        text: 'You carry a rare kind of grace that makes the world feel softer and kinder.',
      },
      {
        category: 'Birthday Quote',
        text: '“Count your life by smiles, not tears. Count your age by friends, not years.”',
      },
      {
        category: 'Little Truth',
        text: 'Anyone who gets to share a laugh with you is genuinely lucky.',
      },
      {
        category: 'Golden Blessing',
        text: 'May the doors you knock on open easily and lead to places that cherish you.',
      },
      {
        category: 'Spark of Joy',
        text: 'Your kindness ripples further than you will ever know.',
      },
      {
        category: 'Heartfelt Note',
        text: 'Today celebrates the day the world became a whole lot brighter—the day you arrived.',
      },
    ],
    hiddenHearts: [
      { id: 'hh-1', label: 'Secret Charm 1', note: 'Hidden Note: May good vibes & bright skies follow you everywhere. 🧿' },
      { id: 'hh-2', label: 'Secret Charm 2', note: 'Hidden Note: Keep dreaming big—your brightest days are ahead! 🌟' },
      { id: 'hh-3', label: 'Secret Charm 3', note: 'Hidden Note: Sending you a thousand warm birthday wishes! 💙' },
      { id: 'hh-4', label: 'Secret Charm 4', note: 'Hidden Note: Stay as genuine and radiant as you are today. ✨' },
    ],
  },

  // Section 10: The Final Grand Surprise (Secret Final Photo Reserved Exclusively Here)
  finale: {
    eyebrow: 'The Grand Finale',
    heading: 'Happy Birthday Once Again, Keerthana! ❤️',
    lines: [
      'May your life always be filled with love, laughter, beautiful memories, and countless reasons to smile.',
      'Stay happy. Keep shining. You deserve the very best.',
    ],
    closing: 'With lots of wishes,',
    signature: 'Jeevaprasanth ❤️',
    preRevealPrompt: 'Wait... I Saved One Last Thing For You.',
    lastSurpriseButton: 'Reveal Your Last Surprise ❤️',
    lastSurpriseReveal: {
      photoSrc: '/assets/photos/Final.jpeg',
      quote: 'Some moments are too special to be kept hidden... ❤️',
      birthdayTitle: 'Happy Birthday, Keerthana!',
      closingLine: 'With love and best wishes,',
      signatureLine: 'Jeevaprasanth ❤️',
    },
    replayLabel: 'Experience Again',
  },

  // Global Easter Egg
  easterEgg: {
    triggerHint: 'Double-tap the glowing Evil Eye badge anywhere for a secret sparkle',
    message: 'Secret Easter Egg Found! Extra golden stardust & Nazar blessings for Keerthana 🧿✨',
  },
};

const specialGiftItem = birthdayConfig.gifts.items.find((item) => item.id === 2);

export const { memoryPhotos, giftTwoPhoto, finalSurprisePhoto } = buildPhotoCollections(
  birthdayConfig.gallery.photos,
  specialGiftItem?.content?.photoSrc || '',
  birthdayConfig.finale.lastSurpriseReveal.photoSrc
);

export default birthdayConfig;
