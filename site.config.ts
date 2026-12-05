import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "The Cake Whistle",
  tagline: "Luxury custom birthday, baby shower and wedding cakes in Brampton, with GTA delivery.",
  category: "Custom cakes",
  schemaType: "Bakery",
  area: "Brampton, ON",
  siteUrl: "https://the-cake-whistle-ca.vercel.app",

  theme: {
    preset: "bakery-pastel",
    colors: { accent: "#1f4e6b" },
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: false,

  hero: {
    eyebrow: "Custom cakes in Brampton",
    headline: "Luxury custom cakes",
    subhead: "The Cake Whistle makes luxury custom cakes for birthdays, baby showers and weddings in Brampton, with GTA delivery. The bio lists Food Handler Certified. DM to order or email thecakewhistle@gmail.com.",
    primaryCta: { label: "Order by Instagram DM", href: "https://ig.me/m/thecakewhistle" },
    images: [
      { src: "/images/post-1.jpg", alt: "A two tier Sesame Street themed cake with Elmo and cookies by The Cake Whistle", width: 1440, height: 1440 },
      { src: "/images/post-11.jpg", alt: "A pink butterfly themed cake with a rainbow and a number 3 by The Cake Whistle", width: 1440, height: 1595 },
      { src: "/images/post-4.jpg", alt: "A construction themed cake with a dump truck topper by The Cake Whistle", width: 1440, height: 1440 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Birthday, baby shower and wedding cakes",
    "Brampton with GTA delivery",
    "Food Handler Certified, per the bio",
    "DM or email to order",
  ],

  about: {
    title: "Welcome to The Cake Whistle",
    body: [
      "The Cake Whistle is a luxury custom cake maker in Brampton, offering birthday, baby shower and wedding cakes with GTA delivery. Recent cakes include Sesame Street, safari, PAW Patrol, construction, Spider-Man, Stitch and butterfly themes, and a hip hop themed cake.",
      "The bio lists Food Handler Certified. DM to order or email thecakewhistle@gmail.com.",
    ],
    image: { src: "/images/post-1.jpg", alt: "A two tier Sesame Street themed cake with Elmo and cookies by The Cake Whistle", width: 1440, height: 1440 },
  },

  menu: {
    label: "Menu",
    title: "Custom cakes",
    variant: "list",
    showPrices: false,
    priceNote: "DM or email for a quote. Prices were not listed on recent posts.",
    groups: [
      {
        title: "Cakes",
        items: [
          { name: "Custom birthday cakes", description: "Sesame Street, PAW Patrol, safari, construction, Spider-Man, Stitch and butterfly themes have been shown." },
          { name: "Baby shower cakes", description: "Listed in the bio." },
          { name: "Wedding cakes", description: "Listed in the bio." },
          { name: "GTA delivery", description: "Brampton and GTA delivery, as listed in the bio." },
        ],
      },
    ],
    footnote: "DM to order or email thecakewhistle@gmail.com.",
  },

  gallery: {
    title: "Recent cakes",
    items: [
      { src: "/images/post-1.jpg", width: 1440, height: 1440, alt: "A two tier Sesame Street themed cake with Elmo and cookies by The Cake Whistle", caption: "A Sesame Street cake", href: "https://www.instagram.com/p/DgbZAMbEQvT/" },
      { src: "/images/post-11.jpg", width: 1440, height: 1595, alt: "A pink butterfly themed cake with a rainbow and a number 3 by The Cake Whistle", caption: "A butterfly cake", href: "https://www.instagram.com/p/De7m-eMgafC/" },
      { src: "/images/post-4.jpg", width: 1440, height: 1440, alt: "A construction themed cake with a dump truck topper by The Cake Whistle", caption: "A construction cake", href: "https://www.instagram.com/p/DgGvSMnG9SL/" },
      { src: "/images/post-2.jpg", width: 1440, height: 1440, alt: "A safari themed cake with a lion, elephant and giraffe by The Cake Whistle", caption: "A safari cake", href: "https://www.instagram.com/p/DgWYkCnFaHd/" },
      { src: "/images/post-7.jpg", width: 1440, height: 1440, alt: "A candy inspired birthday cake with a pastel drip by The Cake Whistle", caption: "A candy inspired cake", href: "https://www.instagram.com/p/Dfc82-cmjr2/" },
      { src: "/images/post-8.jpg", width: 1440, height: 1452, alt: "A lilac cake with butterflies and pastel flowers by The Cake Whistle", caption: "A butterfly cake", href: "https://www.instagram.com/p/DfYgP4-EcMj/" },
      { src: "/images/post-10.jpg", width: 1440, height: 1920, alt: "A two tier safari cake with jungle leaves by The Cake Whistle", caption: "A two tier safari cake", href: "https://www.instagram.com/p/DfGGmH6kWqX/" },
      { src: "/images/post-5.jpg", width: 1440, height: 1440, alt: "A hip hop themed cake with a boombox on top by The Cake Whistle", caption: "A hip hop themed cake", href: "https://www.instagram.com/p/Df48DlGm6w2/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "thecakewhistle",
    embeds: ["https://www.instagram.com/p/DgbZAMbEQvT/", "https://www.instagram.com/p/De7m-eMgafC/", "https://www.instagram.com/p/DgGvSMnG9SL/"],
  },

  order: {
    label: "How to order",
    title: "Order a cake",
    intro: "DM to order or email thecakewhistle@gmail.com. Brampton, with GTA delivery.",
    headerCtaLabel: "DM to order",
    dmMessage: "Hi The Cake Whistle! I would like to order a cake.\nDate needed:\nOccasion and theme:\nSize and flavour:\nDelivery or pickup:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/thecakewhistle" },
      { label: "Email The Cake Whistle", href: "mailto:thecakewhistle@gmail.com" },
    ],
    note: "Brampton, ON, with GTA delivery.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I order?", a: "DM on Instagram or email thecakewhistle@gmail.com." },
    { q: "Do you deliver?", a: "Yes. The bio lists Brampton and GTA delivery." },
    { q: "What cakes do you make?", a: "Birthday, baby shower and wedding cakes, custom designed." },
  ],

  contact: {
    title: "Contact",
    area: "Brampton, ON",
    email: "thecakewhistle@gmail.com",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/thecakewhistle/" },
    ],
  },

  seo: {
    title: "The Cake Whistle | Luxury custom cakes in Brampton",
    description: "Luxury custom birthday, baby shower and wedding cakes in Brampton with GTA delivery. DM or email to order.",
    keywords: ["The Cake Whistle", "Brampton custom cakes", "baby shower cakes Brampton", "wedding cakes Brampton"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
