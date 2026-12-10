/**
 * Royal Bengal Rajbari Wedding Invitation — Easy Configuration
 * -------------------------------------------------------------
 * Edit any detail below to personalize the entire invitation card.
 * All numbers automatically render in Bengali numerals (০-৯) where appropriate.
 */

window.WEDDING_CONFIG = {
  pageTitle: "বিশাল ও ঈশিতার শুভ বিবাহ — আমন্ত্রণ পত্র",

  // Optional custom MP3 path or URL (e.g. "./assets/shehnai.mp3").
  // Leave empty ("") to use the built-in traditional Bengali Shehnai & Tanpura synthesizer!
  music: {
    mp3Url: "./assets/music.mp3",
    labelOn: "সাউন্ড অন",
    labelOff: "সাউন্ড অফ"
  },

  // Opening Curtain Text
  curtain: {
    prompt: "পর্দা সরাতে ছুঁয়ে দিন",
    subtitle: "বিশাল ও ঈশিতার শুভ বিবাহ আমন্ত্রণ পত্র",
    welcomeBadge: "স্বাগতম"
  },

  // Couple & Family Details
  blessing: "শ্রী শ্রী প্রজাপতয়ে নমঃ",
  inviteTopLine: "সাদর সপরিবারে নিমন্ত্রণ",
  groom: {
    name: "বিশাল দত্ত",
    shortName: "বিশাল",
    parents: "শ্রী রামচন্দ্র দত্ত ও শ্রীমতী মিনতি দত্তের জ্যেষ্ঠ পুত্র"
  },
  bride: {
    name: "ঈশিতা রায়",
    shortName: "ঈশিতা",
    parents: "শ্রী সুভাষ রায় ও শ্রীমতী রিনা রায়ের একমাত্র কন্যা"
  },
  inviteMessage:
    "পরম করুণাময় ঈশ্বরের অশেষ কৃপায় ও গুরুজনদের আশীর্বাদে আগামী ১১ নভেম্বর ২০২৭ শুভ বিবাহের পবিত্র লগ্নে",
  weddingTitle: "শুভ বিবাহ",

  // Main Wedding Date (ISO date/time used for live countdown & .ics calendar export)
  weddingDate: {
    iso: "2027-11-11T19:30:00+05:30",
    endIso: "2027-11-11T23:30:00+05:30",
    dayBengali: "বৃহস্পতিবার",
    dateNumBengali: "১১",
    monthYearBengali: "নভেম্বর ২০২৭",
    lagnaBengali: "শুভ লগ্ন: সন্ধ্যা ৭:৩০",
    shortVenueBengali: "সিটি সেন্টার, মাটিগাড়া, শিলিগুড়ি"
  },

  // Venue & Map Details
  venue: {
    name: "সিটি সেন্টার রাজবাড়ি হল",
    address: "মাটিগাড়া, শিলিগুড়ি, পশ্চিমবঙ্গ ৭৩৪০১০",
    googleMapsUrl: "https://maps.google.com/?q=City+Centre+Matigara+Siliguri+West+Bengal",
    landmarks: {
      start: "দার্জিলিং মোড়",
      mid: "মাটিগাড়া",
      area: "সিটি সেন্টার",
      extra: "উত্তরায়ণ"
    }
  },

  // Wedding Events Schedule (বিবাহ অনুষ্ঠানসূচি)
  events: [
    {
      id: "holud",
      theme: "holud",
      title: "গায়ে হলুদ",
      subtitle: "হলুদের মিষ্টি ছোঁয়া ও মঙ্গল স্নান",
      date: "বুধবার, ১০ নভেম্বর ২০২৭",
      time: "সকাল ১০:০০",
      place: "সিটি সেন্টার প্রাঙ্গণ, শিলিগুড়ি",
      dressCode: "হলুদ পোশাক",
      dressColor: "#f5b82e"
    },
    {
      id: "mehendi",
      theme: "mehendi",
      title: "মেহেন্দি",
      subtitle: "হাতে ভালোবাসার আলপনা ও আনন্দ আসর",
      date: "বুধবার, ১০ নভেম্বর ২০২৭",
      time: "বিকাল ৪:৩০",
      place: "রাজবাড়ি বাগানবাড়ি, শিলিগুড়ি",
      dressCode: "সবুজ বা বাসন্তী পোশাক",
      dressColor: "#39a86b"
    },
    {
      id: "sangeet",
      theme: "sangeet",
      title: "সঙ্গীত",
      subtitle: "গানে, নাচে ও সুরের মায়ায় রঙিন সন্ধ্যা",
      date: "বুধবার, ১০ নভেম্বর ২০২৭",
      time: "সন্ধ্যা ৭:৩০",
      place: "দরবার হল, সিটি সেন্টার",
      dressCode: "উৎসব-পোশাক / সান্ধ্যকালীন",
      dressColor: "#c86dd7"
    },
    {
      id: "biye",
      theme: "biye",
      title: "বরযাত্রী ও বিবাহ",
      subtitle: "শুভদৃষ্টি, মালাবদল ও সাতপাকে বাঁধা",
      date: "বৃহস্পতিবার, ১১ নভেম্বর ২০২৭",
      time: "সন্ধ্যা ৭:৩০",
      place: "সিটি সেন্টার রাজবাড়ি হল, শিলিগুড়ি",
      dressCode: "ঐতিহ্যবাহী লাল বা সোনালী",
      dressColor: "#e63946"
    },
    {
      id: "boubhat",
      theme: "boubhat",
      title: "বৌভাত ও প্রীতিভোজ",
      subtitle: "নববধূ বরণ ও সান্ধ্য প্রীতিভোজ",
      date: "শনিবার, ১৩ নভেম্বর ২০২৭",
      time: "সন্ধ্যা ৭:০০",
      place: "রয়্যাল ব্যাঙ্কোয়েট, সিটি সেন্টার, শিলিগুড়ি",
      dressCode: "রাজকীয় ঐতিহ্যবাহী পোশাক",
      dressColor: "#f4c95d"
    }
  ],

  // Featured Reception Highlight Card
  receptionHighlight: {
    eyebrow: "ভালোবাসার আনন্দ আসর",
    title: "বৌভাত ও প্রীতিভোজ",
    date: "শনিবার, ১৩ নভেম্বর ২০২৭",
    time: "সন্ধ্যা ৭:০০ থেকে",
    place: "রয়্যাল ব্যাঙ্কোয়েট, মাটিগাড়া, শিলিগুড়ি",
    dressCode: "জমকালো ঐতিহ্যবাহী পোশাক"
  },

  // Our Story Gallery Photos (আমাদের গল্প)
  // Simply replace the files inside ./assets/ with your own photos!
  story: [
    {
      image: "./assets/bride.jpg",
      alt: "কনে ঈশিতা — লাল বেনারসি সাজে",
      caption: "কনে, লাল বেনারসি সাজে অপরূপা"
    },
    {
      image: "./assets/groom.jpg",
      alt: "বর বিশাল — রাজকীয় সাজে",
      caption: "বর, রাজকীয় সাজে উজ্জ্বল"
    },
    {
      image: "./assets/couple.jpg",
      alt: "বিশাল ও ঈশিতা — একসাথে নতুন পথচলা",
      caption: "দুটি হৃদয়ের চিরন্তন মিলনগাথা"
    }
  ],

  // Closing Footer
  closing: {
    blessingLine: "আপনার সপরিবার ও সবান্ধব উপস্থিতি আমাদের আনন্দকে পূর্ণতা দেবে।",
    withLove: "ভালোবাসাসহ",
    families: "দত্ত ও রায় পরিবার"
  }
};
