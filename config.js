// Customize all text, PIN, and photo paths here!
// When you add your real photos into ./assets/photos/, just update the `src` paths below.

window.GIFT_CONFIG = {
  // Passcode to unlock the surprise
  pin: "2006",
  pinHint: "PIN: 2006",

  // Music settings (plays the uploaded Happy Birthday MP3 after unlocking)
  music: {
    enabled: true,
    customAudioSrc: "./assets/happy-birthday.mp3",
    loop: true
  },

  // Home page
  home: {
    badge: "Oishe 🎀",
    heroQuote: "You are my sun, my moon, and all of my stars.",
    question: "DO YOU WANT A SURPRISE??",
    yesLabel: "YES !!",
    noLabel: "NO!!",
    // Replace with e.g. "./assets/photos/hero.jpg"
    heroPhoto: "./assets/photos/hero.jpg"
  },

  // "NO!!" page
  noPage: {
    message: "NOOOO!!! TRY AGAIN",
    backLabel: "<< BACKK"
  },

  // Password page
  lockPage: {
    title: "ENTER PASSWORD",
    // Replace with e.g. "./assets/photos/couple-heart.jpg"
    couplePhoto: "./assets/photos/couple-heart.jpg"
  },

  // Scrapbook Page 1
  scrapbook1: {
    heading: "HAPPY BiRthdaY",
    quotes: [
      { top: "For My Princess, Oishe 💌", bottom: "" },
      "You are my sun, my moon, and all of my stars.",
      `𐙚 Happy Birthday, Jaan 🤍🎀
May Your Days Be Soft, Your Smile Be Endless, And Your Heart Always Find Happiness. You Deserve All The Beautiful Things This World Has To Offer. ♡
Love You, Endlessly. 🕊️💌 𓆩♡𓆪`,
      ""
    ],
    polaroids: [
      {
        src: "./assets/photos/sb1-1.jpg",
        caption: "My favorite smile ✨",
        rotation: "-4deg"
      },
      {
        src: "./assets/photos/sb1-2.jpg",
        caption: "Best day together 🩷",
        rotation: "3deg"
      },
      {
        src: "./assets/photos/sb1-3.jpg",
        caption: "Always & forever 🎀",
        rotation: "-2deg"
      }
    ],
    nextLabel: "Next >>"
  },

  // Scrapbook Page 2
  scrapbook2: {
    banner: "BIRTHDAY",
    subtitle: "For Oishe, my favorite person in the whole world",
    loveLetter: {
      title: "For My Princess, Oishe 💌",
      body: `Happy Birthday, My Love! ❤️🎂

তুমি আমার জীবনের এমন একজন মানুষ, যাকে পেয়ে প্রতিটা দিন একটু বেশি সুন্দর মনে হয়। তোমার হাসি, তোমার অভিমান, তোমার ছোট ছোট পাগলামি—সবকিছুই আমার ভীষণ প্রিয়। 🥹❤️

May your days be filled with endless happiness, your heart always stay peaceful, and all your dreams come true. তুমি সবসময় এভাবেই হাসিখুশি থেকো। জীবনের প্রতিটা সুন্দর মুহূর্তে তোমার পাশে থাকতে চাই।

I may not be perfect, but I promise to keep loving you in my own little ways. Thank you for being a beautiful part of my life.

Happy Birthday Once Again, My Princess! 👑💗`
    },
    polaroids: [
      { src: "./assets/photos/sb2-1.jpg", caption: "Memory #1 🌸", rotation: "-5deg" },
      { src: "./assets/photos/sb2-2.jpg", caption: "Memory #2 💕", rotation: "4deg" },
      { src: "./assets/photos/sb2-3.jpg", caption: "Memory #3 🍓", rotation: "-2deg" },
      { src: "./assets/photos/sb2-4.jpg", caption: "Memory #4 🎀", rotation: "5deg" },
      { src: "./assets/photos/sb2-5.jpg", caption: "Memory #5 ✨", rotation: "-3deg" },
      { src: "./assets/photos/sb2-6.jpg", caption: "Memory #6 🌹", rotation: "3deg" }
    ]
  }
};
