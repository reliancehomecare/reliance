export const site = {
  name: "Reliance Homecare",
  tagline: "Your Care Our Duty!",
  phone: "+254 725 475 443",
  phoneHref: "tel:+254725475443",
  whatsappHref: "https://wa.me/254725475443",
  whatsappNumber: "254725475443",
  email: "info@relianceldercare.com",
  emailHref: "mailto:info@relianceldercare.com",
  instagram: "@reliance_eldercare",
  instagramHref: "https://instagram.com/reliance_eldercare",
  coordinator: "Anisa Isse",
  area: "Nairobi, Kenya",
  /**
   * Paste your Google Form embed URL here (Google Forms -> Send -> <> -> src="...").
   * When set, /contact renders that Google Form instead of the built-in enquiry form.
   */
  googleFormEmbedUrl: "",
} as const;

export const services = [
  {
    slug: "elder-care",
    title: "Elder Care",
    summary:
      "Dedicated assistance for seniors, encompassing companionship, help with daily activities, and cognitive support.",
    details: [
      "Respectful personal hygiene and grooming support",
      "Medication reminders and adherence tracking",
      "Mobility assistance and fall prevention",
      "Active companionship and meaningful engagement",
    ],
  },
  {
    slug: "general-care",
    title: "General Care",
    summary:
      "Post-surgical support and general assistance to manage chronic conditions, with strict medication adherence.",
    details: [
      "Post-operative recovery monitoring",
      "Chronic condition management routines",
      "Vitals checks and structured reporting",
      "Light, hygienic housekeeping around the patient",
    ],
  },
  {
    slug: "maternity-care",
    title: "Maternity Care",
    summary:
      "Comprehensive post-natal support for mothers, including newborn care, lactation assistance, and recovery monitoring.",
    details: [
      "Newborn feeding, diapering and sleep routines",
      "Lactation support and guidance",
      "Maternal recovery monitoring",
      "Maternal meal preparation",
    ],
  },
  {
    slug: "clinical-nutrition",
    title: "Clinical Nutrition",
    summary:
      "Dietary planning and custom meal preparation — included in every package at no extra cost.",
    details: [
      "Diet-specific meal planning",
      "Custom meal preparation at home",
      "Hydration and appetite monitoring",
      "Included in all packages at no extra cost",
    ],
  },
] as const;

export const packages = [
  {
    name: "Silver Day",
    badge: "Certified Nurse Aides",
    shift: "Day Shift · 6 a.m – 5 p.m",
    price: "KSH 1,500",
    unit: "per day",
    features: [
      "Meal preparation",
      "Medication reminders",
      "Hygiene assistance",
      "Mobility support",
    ],
    featured: false,
  },
  {
    name: "Golden Package",
    badge: "Premium",
    shift: "24-Hour Live-in Care · Monthly",
    price: "KSH 40,000",
    unit: "per month",
    features: [
      "Respectful personal care",
      "Vitals checks & medication",
      "Diet-specific meals",
      "Safe movement assistance",
      "Active companionship & daily family updates",
      "Fall prevention and safe transfers",
      "Light, hygienic housekeeping",
      "Continuous, unbroken care",
    ],
    featured: true,
  },
  {
    name: "Silver Night",
    badge: "Certified Nurse Aides",
    shift: "Night Shift · 7 p.m – 5 a.m",
    price: "KSH 1,500",
    unit: "per night",
    features: [
      "Meal preparation",
      "Medication reminders",
      "Hygiene assistance",
      "Overnight monitoring",
    ],
    featured: false,
  },
] as const;

export const specialized = [
  {
    name: "Clinical Care",
    badge: "Registered Nurses",
    price: "KSH 4,000",
    unit: "per day",
    description:
      "Advanced interventions (IV therapy, wound dressing, PEG tubes), early triage, and strict care execution for high-acuity patients.",
  },
  {
    name: "Maternity Support",
    badge: "Night Nurse",
    price: "KSH 1,500",
    unit: "per night",
    description:
      "Newborn feeding, diapering, sleep training, and recovery monitoring (10 p.m – 7 a.m).",
  },
  {
    name: "Live-in Maternity",
    badge: "24/7 Care",
    price: "KSH 40,000",
    unit: "per month",
    description:
      "Round-the-clock newborn care, lactation support, and maternal meal preparation.",
  },
] as const;

export const steps = [
  {
    title: "Free Consultation",
    body: "A thorough assessment of medical and emotional needs, at no cost to your family.",
  },
  {
    title: "The Perfect Match",
    body: "We carefully match a vetted nurse based on clinical fit, warmth and temperament.",
  },
  {
    title: "Seamless Care",
    body: "Care begins, and you are completely shielded from administrative headaches.",
  },
] as const;

export const stats = [
  {
    value: "95%",
    label: "Family satisfaction",
    body: "Trust is earned through connection, consistency and care.",
  },
  {
    value: "24/7",
    label: "Caregiver availability",
    body: "Dedicated caregivers and support staff, so your loved one is never alone.",
  },
  {
    value: "Same day",
    label: "Replacement cover",
    body: "If your caregiver falls ill we send a fully briefed replacement.",
  },
] as const;

export const values = [
  { name: "Compassion", body: "We treat your loved ones as we would our own family." },
  {
    name: "Dignity",
    body: "We honour each person's life experience and personal preferences.",
  },
  { name: "Integrity", body: "Honest, transparent service and clear communication." },
  { name: "Excellence", body: "Evidence-based care delivered with professionalism." },
  { name: "Inclusive", body: "Serving elders of all backgrounds and needs with equity." },
  {
    name: "Well-being",
    body: "Holistic wellness — physical, mental, emotional and social.",
  },
] as const;

export const testimonials = [
  {
    name: "Lucy N.",
    initials: "LN",
    quote:
      "Reliance has been a blessing for our family. They take amazing care of our mum with such warmth and professionalism. She's happier and more engaged than she's been in years!",
  },
  {
    name: "James M.",
    initials: "JM",
    quote:
      "Warm, clean and full of love. What impressed me most was how they tailored activities to my father's interests. He looks forward to every visit!",
  },
  {
    name: "Wambui K.",
    initials: "WK",
    quote:
      "As a working daughter, I was constantly worried about my mother being alone. Reliance gave me peace of mind — their team updates us daily about her activities and health.",
  },
] as const;

export const faqs = [
  {
    q: "How do I get started with Reliance Homecare?",
    a: "Call or WhatsApp us and we will book a free consultation. We assess the medical and emotional needs at home, then recommend the right package and caregiver — at no cost and with no obligation.",
  },
  {
    q: "Are your caregivers qualified and vetted?",
    a: "Yes. Every caregiver is a certified nurse aide or registered nurse, background-checked and clinically trained. We also match on personality, warmth and patience so the fit works for your family.",
  },
  {
    q: "What happens if our caregiver is unavailable?",
    a: "You are never left stranded. If your primary caregiver falls ill or is unavailable, we send a fully briefed replacement the same day so care continues uninterrupted.",
  },
  {
    q: "Do you offer 24-hour live-in care?",
    a: "Yes. Our Golden Package provides continuous 24-hour live-in care at KSH 40,000 a month, including personal care, vitals checks, diet-specific meals, companionship and daily family updates.",
  },
  {
    q: "Is meal preparation included?",
    a: "Clinical nutrition — dietary planning and custom meal preparation — is included in every package at no extra cost.",
  },
  {
    q: "Which areas do you serve?",
    a: "We serve families across Nairobi and its surrounding areas. Contact us to confirm availability in your neighbourhood.",
  },
  {
    q: "Can you support a patient after surgery or with a chronic condition?",
    a: "Yes. Our General Care line covers post-operative recovery monitoring, chronic condition routines, vitals checks and strict medication adherence. Higher-acuity needs such as IV therapy, wound dressing and PEG tubes are handled by registered nurses.",
  },
  {
    q: "How do I pay and are there hidden fees?",
    a: "Rates are published on our pricing page and agreed before care begins. There are no hidden fees — you only pay for the package you choose.",
  },
] as const;
