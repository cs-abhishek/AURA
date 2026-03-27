export const SITE = {
  brand: "AURA",
  businessType: "The Beauty Lounge, Bettiah",
  tagline: "Where precision styling meets mindful self-care.",
  description:
    "AURA is a premium unisex beauty lounge designed for confident, modern grooming and wellness.",
  phoneDisplay: "+91 80100 58881",
  phoneHref: "tel:+918010058881",
  whatsappDisplay: "Book on WhatsApp",
  whatsappHref: "https://wa.me/8010058881",
  email: "booking@auratbl.in",
  addressLine1: "Supriya Cinema Road, Near Asthivinayak Hosptal, Bettiah",
  addressLine2: "West Champaran, Bihar 845438",
  mapsUrl: "https://maps.app.goo.gl/Hgwnxkkzu5yeDi4F7",
  mapsEmbedUrl: "",
  hours: [
    { day: "Monday", time: "10:00 AM - 8:00 PM" },
    { day: "Tuesday", time: "10:00 AM - 8:00 PM" },
    { day: "Wednesday", time: "10:00 AM - 8:00 PM" },
    { day: "Thursday", time: "10:00 AM - 8:00 PM" },
    { day: "Friday", time: "10:00 AM - 8:00 PM" },
    { day: "Saturday", time: "10:00 AM - 8:00 PM" },
    { day: "Sunday", time: "11:00 AM - 6:00 PM" }
  ],
  social: {
    instagram: "https://www.instagram.com/aura_thebeautylounge_//",
    facebook: "https://facebook.com/"
  },
  trustHighlights: [
    "Hygiene-first stations and sterilized tools",
    "Expert stylists and skin specialists",
    "Premium professional-grade products",
    "Comfortable unisex lounge experience"
  ]
};

export const SERVICE_CATEGORIES = [
  {
    id: "hair",
    title: "Hair",
    intro: "Cut, color, styling, and restorative care tailored to your look.",
    image:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80",
    items: [
      { name: "Precision Haircut", duration: "45 min", price: "From Rs. 299" },
      { name: "Hair Spa Ritual", duration: "60 min", price: "From Rs. 499" },
      { name: "Global Color", duration: "120 min", price: "From Rs. 1199" },
      { name: "Blow Dry & Finish", duration: "35 min", price: "From Rs. 1299" }
    ]
  },
  {
    id: "skin",
    title: "Skin",
    intro: "Targeted skin treatments for glow, clarity, and long-term health.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80",
    items: [
      { name: "Detan Therapy", duration: "40 min", price: "From Rs. 799" },
      { name: "Hydra Boost Facial", duration: "60 min", price: "From Rs. 899" },
      { name: "Brightening Cleanup", duration: "45 min", price: "From Rs. 899" }
    ]
  },
  {
    id: "bridal",
    title: "Bridal / Grooming",
    intro: "Event-ready styling plans for brides, grooms, and wedding parties.",
    image:
      "https://images.unsplash.com/photo-1523263685509-57c1d050d19b?auto=format&fit=crop&w=1200&q=80",
    items: [
      { name: "Bridal Trial Look", duration: "90 min", price: "From Rs. 899" },
      { name: "Groom Signature Styling", duration: "60 min", price: "From Rs. 999" },
      { name: "Family Event Styling", duration: "Variable", price: "Custom quote" }
    ]
  },
  {
    id: "mens",
    title: "Beard / Men's Grooming",
    intro: "Clean lines, skin comfort, and polished masculine styling.",
    image:
      "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1200&q=80",
    items: [
      { name: "Beard Sculpt", duration: "30 min", price: "From Rs. 899" },
      { name: "Classic Shave", duration: "30 min", price: "From Rs. 799" },
      { name: "Express Grooming Combo", duration: "50 min", price: "From Rs. 1199" }
    ]
  },
  {
    id: "spa",
    title: "Spa / Treatments",
    intro: "Calming therapies that release stress and restore energy.",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80",
    items: [
      { name: "Head, Neck & Shoulder Therapy", duration: "35 min", price: "From Rs. 699" },
      { name: "Deep Relax Body Spa", duration: "75 min", price: "From Rs. 799" },
      { name: "Aromatherapy Session", duration: "50 min", price: "From Rs. 799" }
    ]
  },
  {
    id: "handfoot",
    title: "Hand & Foot Care",
    intro: "Refined nail and skin care for polished everyday confidence.",
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=80",
    items: [
      { name: "Classic Manicure", duration: "35 min", price: "From Rs. 1199" },
      { name: "Classic Pedicure", duration: "45 min", price: "From Rs. 1299" },
      { name: "Spa Mani-Pedi", duration: "75 min", price: "From Rs. 1299" }
    ]
  }
];

export const FEATURED_SERVICES = [
  {
    name: "Signature Hair Styling",
    description: "Face-framing cuts and polished styling adapted to your lifestyle.",
    price: "From Rs. 999"
  },
  {
    name: "Glass-Skin Facial",
    description: "A multi-step hydration and glow facial for all genders.",
    price: "From Rs. 599"
  },
  {
    name: "Premium Beard Design",
    description: "Precision shaping and finishing for a sharp, balanced profile.",
    price: "From Rs. 799"
  }
];

export const PACKAGES = [
  {
    name: "AURA Reset",
    includes: "Haircut + Cleanup + Head Massage",
    price: "Rs. XXXX",
    idealFor: "Monthly upkeep"
  },
  {
    name: "Radiance Edit",
    includes: "Facial + Blow Dry + Hand Care",
    price: "Rs. XXXX",
    idealFor: "Events and evenings"
  },
  {
    name: "Bridal / Groom Consultation",
    includes: "Personalized plan with service timeline",
    price: "Starting Rs. XXXX",
    idealFor: "Wedding preparation"
  }
];

export const TESTIMONIALS = [
  {
    name: "Ritika S. (placeholder)",
    rating: 5,
    feedback:
      "From consultation to final styling, every step felt thoughtfully premium and very professional."
  },
  {
    name: "Aman K. (placeholder)",
    rating: 5,
    feedback:
      "Clean setup, polite team, and excellent beard detailing. The experience felt calm and high quality."
  },
  {
    name: "Neha R. (placeholder)",
    rating: 5,
    feedback:
      "Beautiful ambience, punctual appointments, and results that last. AURA feels genuinely premium."
  }
];

export const FAQS = [
  {
    question: "Do I need an appointment?",
    answer:
      "Walk-ins are welcome when slots are available, but appointments are recommended for zero wait and personalized scheduling."
  },
  {
    question: "Are your services suitable for all genders?",
    answer:
      "Yes. AURA is a unisex beauty lounge with service protocols tailored to individual preferences and goals."
  },
  {
    question: "What products do you use?",
    answer:
      "We use professional salon-grade products selected for performance, safety, and skin compatibility."
  },
  {
    question: "How can I book quickly?",
    answer:
      "Use the WhatsApp or call button for fastest confirmation. Online booking support can be connected anytime."
  }
];

export const GALLERY_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?auto=format&fit=crop&w=1200&q=80",
    alt: "Premium salon chair and mirror station",
    caption: "Modern styling zone"
  },
  {
    src: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=1200&q=80",
    alt: "Luxury skincare treatment setup",
    caption: "Skin therapy corner"
  },
  {
    src: "https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=1200&q=80",
    alt: "Hair styling products on premium shelf",
    caption: "Curated product bar"
  },
  {
    src: "https://images.unsplash.com/photo-1605497787865-3fbb8ac6f7d0?auto=format&fit=crop&w=1200&q=80",
    alt: "Minimal manicure desk in salon",
    caption: "Hand and foot lounge"
  },
  {
    src: "https://images.unsplash.com/photo-1620331311520-246422fd82f9?auto=format&fit=crop&w=1200&q=80",
    alt: "Relaxing spa bed with towels",
    caption: "Relaxation suite"
  },
  {
    src: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1200&q=80",
    alt: "Beard grooming and precision trimming",
    caption: "Men's grooming station"
  }
];

export const NAV_ITEMS = [
  { label: "Home", href: "index.html" },
  { label: "About", href: "about.html" },
  { label: "Services", href: "services.html" },
  { label: "Gallery", href: "gallery.html" },
  { label: "Packages", href: "pricing.html" },
  { label: "Reviews", href: "testimonials.html" },
  { label: "Contact", href: "contact.html" },
  { label: "FAQ", href: "faq.html" }
];
