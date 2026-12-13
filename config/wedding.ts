/** Client-specific content and assets. Replace demo values without editing components. */
export const wedding = {
  couple: {
    partnerOne: "Leanda",
    partnerTwo: "Anjo",
    monogram: "L · A",
    tagline: "Two lives, one beautiful story",
    groom: {
      role: "THE GROOM",
      name: "Anjo",
      description:
        "A thoughtful soul with a curious mind, happiest outdoors and always ready for the next adventure.",
      image:
        "images/groom.png",
    },
    bride: {
      role: "THE BRIDE",
      name: "Leanda",
      description:
        "A lover of meaningful details, warm conversations and the little things that make a day memorable.",
      image:
        "images/bride.jpeg",
    },
  },
  date: {
    iso: "2027-01-10T16:00:00+05:30",
    display: "10 January 2027",
    day: "Sunday",
    year: "2027",
    calendarTitle: "The Betrothal of Leanda & Anjo",
    calendarDescription: "Join us as we celebrate our betrothal.",
  },

  ceremonyVenue: {
    name: "St Francis Assisi Church, Thuruthipuram",
    address: "Thuruthipuram, Kerala, India",
    mapUrl: "https://maps.app.goo.gl/xF43ygELPMGoQzBm6",
  },

  receptionVenue: {
    name: "Samudra",
    address: "Kotta Kottpuram, Kodungallur, Kerala, India",
    mapUrl: "ADD_RECEPTION_GOOGLE_MAPS_URL",
  },
events: [
  {
    time: "04:00 PM",
    title: "Betrothal Ceremony",
    detail: "A heartfelt ceremony as we begin our forever.",
    venue: "St Francis Assisi Church, Thuruthipuram",
    mapUrl: "https://maps.app.goo.gl/xF43ygELPMGoQzBm6",
  },
  {
    time: "06:00 PM",
    title: "Betrothal Reception",
    detail: "Lunch, laughter and a celebration with our favourite people.",
    venue: "Samudra, Kotta Kottpuram, Kodungallur",
    mapUrl: "ADD_RECEPTION_GOOGLE_MAPS_URL",
  },
],
  story: [
    {
      year: "THE BEGINNING",
      title: "A chance encounter",
      text: "Every beautiful story starts somewhere. Ours began with a meeting that would eventually mean everything.",
    },
    {
      year: "ALONG THE WAY",
      title: "Growing together",
      text: "From little conversations to unforgettable memories, we found something special in each other.",
    },
    {
      year: "THE NEXT CHAPTER",
      title: "A promise of forever",
      text: "And now, with grateful hearts, we look forward to a lifetime of choosing each other.",
    },
  ],
  images: {
    cover:
      "/images/save-the-date.jpeg",
    hero: "images/hero.jpeg",
    story:
      "images/story.jpeg",
    countdown:
      "images/countdown.jpeg",
    venue:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1400&q=85",
  },
  rsvp: {
    deadline: "Please reply by the wedding date",
    email: "your-email@example.com",
  },
  music: {
    // Add a licensed MP3 at public/audio/wedding-music.mp3 to enable playback.
    src: "/audio/wedding-music.mp3",
  },
  theme: {
    accent: "#d5c47c",
    background: "#f3f0e6",
    surface: "#e8e5d8",
    text: "#354333",
  },
} as const;
