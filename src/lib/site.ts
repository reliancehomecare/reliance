export const site = {
  name: "Reliance Care and Wellness Agency",
  shortName: "Reliance Care and Wellness",
  registration: "Fully Registered",
  tagline: "Care That Sees the Person, Not the Condition.",
  url: "https://relianceldercare.com",
  phone: "+254 725 475 443",
  phoneHref: "tel:+254725475443",
  whatsappHref: "https://wa.me/254725475443",
  whatsappNumber: "254725475443",
  email: "relianccecare25@gmail.com",
  emailHref: "mailto:relianccecare25@gmail.com",
  /** Where website consultation requests are delivered. */
  formRecipient: "relianccecare25@gmail.com",
  /** Sender used by Resend — must be on a domain verified in the Resend account. */
  formSender: "Reliance Website <info@relianceldercare.com>",
  instagram: "@reliance_eldercare",
  instagramHref: "https://instagram.com/reliance_eldercare",
  coordinator: "Anisa Isse",
  area: "Nairobi, Kenya",
  address: {
    building: "Westpark Suites, First Floor",
    street: "Ojijo Road, Parklands",
    city: "Nairobi, Kenya",
    full: "Westpark Suites, First Floor, Ojijo Road, Parklands, Nairobi, Kenya",
  },
  mapEmbedUrl:
    "https://www.google.com/maps?q=Westpark+Suites,+Ojijo+Road,+Parklands,+Nairobi&output=embed",
  mapHref: "https://www.google.com/maps/search/?api=1&query=Westpark+Suites+Ojijo+Road+Parklands+Nairobi",
  /**
   * Paste your Google Form embed URL here (Google Forms -> Send -> <> -> src="...").
   * When set, /contact renders that Google Form instead of the built-in enquiry form.
   */
  googleFormEmbedUrl: "",
} as const;

export const heroCopy = {
  headline: "Care That Sees the Person, Not the Condition.",
  subtext:
    "Compassionate, reliable, and person-centred care and wellness support for individuals and families in Nairobi. We work with you to understand your needs and explore the right support for every stage of life.",
} as const;

export const mission =
  "To provide accessible, reliable, and person-centred care and wellness support that promotes dignity, independence, and wellbeing, while strengthening caregiving capacity and sustainable community development.";

/** Service categories — the "Our Services" menu. Slugs are used as anchors on /services. */
export const services = [
  {
    slug: "elder-care",
    title: "Elder / Senior Citizens Support",
    summary:
      "Supporting elder and senior citizens is at the heart of who we are. We believe ageing should be met with respect, patience, and personalised care that allows seniors to remain safe, comfortable, and valued at home.",
    details: [
      "Personal care and daily living assistance",
      "Companionship",
      "Nutritious meal preparation",
      "Medication reminders",
      "Access to Nursing Assistants or Registered Nurses on request",
    ],
  },
  {
    slug: "home-based-care",
    title: "Home-Based Care",
    summary:
      "Our trained, compassionate caregivers provide reliable day-to-day support that helps individuals live safely, comfortably, and with dignity in their own homes.",
    details: [
      "Personal hygiene assistance",
      "Meal preparation",
      "Mobility support",
      "Medication reminders",
      "Light housekeeping and meaningful companionship",
    ],
  },
  {
    slug: "postnatal-family-support",
    title: "Postnatal & Family Support",
    summary:
      "Gentle, practical postnatal support in the comfort of home so new mothers can rest, recover, and bond with their babies.",
    details: [
      "Maternal recovery support",
      "Newborn care assistance (bathing, soothing, feeding routines)",
      "Light household help",
      "On-request Registered Nurse care for post-Caesarean recovery",
    ],
  },
  {
    slug: "respite-companion-care",
    title: "Respite & Companion Care",
    summary:
      "Dependable short-term or scheduled relief for family caregivers who need time to rest, travel, or attend to personal commitments, ensuring loved ones remain in capable, compassionate hands.",
    details: [
      "Short-term or scheduled relief",
      "Day and overnight cover",
      "Companionship and engagement",
      "Continuity while family caregivers rest or travel",
    ],
  },
  {
    slug: "nursing-clinical-care",
    title: "Nursing & Clinical Care",
    summary:
      "Professional Nursing Assistants for enhanced daily care, and qualified, licensed Registered Nurses arranged on request when clinical care is required at home.",
    details: [
      "Vital signs monitoring and mobility transfers",
      "Personal care for individuals recovering from illness",
      "Wound dressing, post-surgical care and injections (Registered Nurse)",
      "Chronic condition monitoring",
      "Coordination with your family doctor",
    ],
  },
  {
    slug: "rehabilitation-referrals",
    title: "Rehabilitation & Professional Referrals",
    summary:
      "When an individual requires specialised therapy, we coordinate trusted external professional referrals alongside our direct home care team.",
    details: ["Physiotherapy", "Occupational therapy", "Speech therapy"],
  },
  {
    slug: "packages",
    title: "Flexible Care Packages",
    summary:
      "Day and night shifts, weekly and monthly care packages, recommended after a personal consultation and assessment.",
    details: ["Day & Night Shifts", "Weekly Care Packages", "Monthly Care Packages"],
  },
] as const;

/** Three tiers of care professionals. */
export const careTeam = [
  {
    title: "Caregivers",
    subtitle: "Home & Companion Support",
    body: "Our trained, compassionate caregivers provide reliable day-to-day support that helps individuals live safely, comfortably, and with dignity in their own homes. Support includes personal hygiene assistance, meal preparation, mobility support, medication reminders, light housekeeping, and meaningful companionship.",
  },
  {
    title: "Professional Nursing Assistants",
    subtitle: "Enhanced Daily Care",
    body: "For clients requiring enhanced daily care, our Professional Nursing Assistants bridge the gap between general caregiving and clinical nursing. Working under established care plans, they assist with vital signs monitoring, mobility transfers, personal care for individuals recovering from illness, and attentive comfort support.",
  },
  {
    title: "Registered Nurses",
    subtitle: "On Request",
    body: "When clinical care is required, Reliance Care and Wellness arranges qualified, licensed Registered Nurses on request. Our nurses deliver professional medical support in the comfort of home, including wound dressing, post-surgical care, injections, chronic condition monitoring, and coordination with your family doctor.",
  },
] as const;

/** Flexible care packages — enquiry and assessment first, no published prices. */
export const packages = [
  {
    name: "Day & Night Shifts",
    body: "Dedicated 12-hour coverage for round-the-clock peace of mind or targeted daytime/overnight assistance.",
  },
  {
    name: "Weekly Care Packages",
    body: "Structured short-term or respite care ideal for family caregiver breaks or post-hospital recovery.",
  },
  {
    name: "Monthly Care Packages",
    body: "Consistent, ongoing home care and nursing support with dedicated continuity and regular care reviews.",
  },
] as const;

export const packagesIntro =
  "Every individual and family has different care needs. We begin with an enquiry and consultation to understand the support required, recommend the appropriate care package, and provide transparent cost details before any service begins.";

/** "Who We Support" pathway cards on the homepage. */
export const audiences = [
  {
    title: "Elder / senior citizens and their families",
    body: "Respectful, patient support so seniors stay safe, comfortable and valued at home.",
    to: "/services",
    hash: "elder-care",
  },
  {
    title: "Individuals requiring support at home",
    body: "Day-to-day care, recovery support and companionship in familiar surroundings.",
    to: "/services",
    hash: "home-based-care",
  },
  {
    title: "Mothers and families needing postnatal support",
    body: "Gentle, practical help so new mothers can rest, recover and bond with their babies.",
    to: "/services",
    hash: "postnatal-family-support",
  },
  {
    title: "Families arranging care from overseas",
    body: "Your trusted, registered care partner on the ground in Nairobi.",
    to: "/diaspora",
    hash: undefined,
  },
  {
    title: "Corporate and institutional clients",
    body: "Care and wellness solutions for employers, healthcare providers, insurers and communities.",
    to: "/partnerships",
    hash: undefined,
  },
] as const;

export const steps = [
  {
    title: "Book a Consultation",
    body: "Call, WhatsApp or send us a request — whichever is easiest for you.",
  },
  {
    title: "Discuss Your Needs",
    body: "We listen to understand the person, the situation and what matters to your family.",
  },
  {
    title: "Assessment & Care Planning",
    body: "We assess the support required and recommend the right care professional and package, with transparent costs.",
  },
  {
    title: "Agree & Begin Support",
    body: "Once you are happy with the plan, care begins — with regular reviews along the way.",
  },
] as const;

export const whyChoose = [
  {
    title: "Fully registered agency",
    body: "A fully registered, women-led care and wellness organisation based in Parklands, Nairobi.",
  },
  {
    title: "Qualified care professionals",
    body: "Caregivers, Professional Nursing Assistants and Registered Nurses on request — matched to each situation.",
  },
  {
    title: "Flexible shift packages",
    body: "Day or night shifts, weekly respite arrangements, or ongoing monthly care.",
  },
  {
    title: "Person-centred approach",
    body: "Care that sees the person, not the condition — built around dignity, independence and wellbeing.",
  },
  {
    title: "Strict safeguarding",
    body: "Safe, transparent and tailored support, starting with a personal consultation and assessment.",
  },
  {
    title: "Seamless diaspora coordination",
    body: "Virtual consultations across time zones and regular updates for families living abroad.",
  },
] as const;

export const coreValues = [
  "Compassion",
  "Dignity and Respect",
  "Professionalism",
  "Quality and Safety",
  "Integrity",
  "Women’s Empowerment",
  "Inclusivity and Equal Opportunity",
  "Community Impact",
  "Continuous Improvement",
] as const;

export const diaspora = {
  headline: "Compassionate Care in Nairobi, Coordinated Wherever You Are in the World",
  intro:
    "Living abroad should not mean feeling disconnected from the care of someone you love. Whether you are based in the UK, the US, Europe, the Middle East, or anywhere else in the diaspora, Reliance Care and Wellness Agency serves as your trusted, registered care partner on the ground in Nairobi.",
  points: [
    {
      title: "Virtual Consultations Across Time Zones",
      body: "Schedule an online or phone consultation with our Care Coordinator at a time that works for you.",
    },
    {
      title: "Thorough In-Person Assessments",
      body: "Our team meets with your loved one in Nairobi to understand their home environment, daily routines, and care requirements before recommending a care plan.",
    },
    {
      title: "Vetted, Reliable Care Personnel",
      body: "Choose from trained Caregivers, Professional Nursing Assistants, or Registered Nurses on request, arranged on Day/Night shifts, Weekly, or Monthly packages.",
    },
    {
      title: "Transparent Updates & Coordination",
      body: "Receive regular check-ins and structured communication so you stay informed and involved every step of the way.",
    },
  ],
} as const;

export const partnerships = {
  headline: "Partnering to Strengthen Care, Employee Wellbeing, and Community Health",
  intro:
    "Reliance Care and Wellness Agency collaborates with forward-thinking employers, healthcare providers, insurers, and community institutions to deliver reliable care and wellness solutions across Nairobi.",
  groups: [
    {
      title: "Corporates & Employers",
      body: "Employee caregiving support programmes, elder-care and postnatal family support benefits, and workplace wellness initiatives.",
    },
    {
      title: "Hospitals, Clinics & Healthcare Practitioners",
      body: "Smooth post-discharge home care transitions, step-down nursing assistant support, and coordinated home-based recovery.",
    },
    {
      title: "Insurance Providers & Wellness Schemes",
      body: "Structured home-based care packages and vetted clinical/non-clinical staffing solutions.",
    },
    {
      title: "NGOs, Faith-Based & Community Organisations",
      body: "Caregiver training, capacity-building workshops, and community health outreach initiatives.",
    },
  ],
} as const;

/**
 * DRAFT — Community & Training page copy, written for client approval
 * (the brief lists this menu item but did not include its text).
 */
export const community = {
  headline: "Strengthening Caregiving in Our Communities",
  intro:
    "Good care reaches beyond a single home. Through training and community outreach, Reliance Care and Wellness Agency helps families, caregivers and organisations build the knowledge and confidence to care well — strengthening caregiving capacity and sustainable community development across Nairobi.",
  programmes: [
    {
      title: "Caregiver Training",
      body: "Practical, hands-on training in personal care, safe mobility and transfers, medication reminders, nutrition, and respectful, person-centred support.",
    },
    {
      title: "Family Caregiver Education",
      body: "Guidance for families caring for a loved one at home — what to expect, how to help safely, and how to look after your own wellbeing too.",
    },
    {
      title: "Dementia Awareness",
      body: "Understanding dementia, communicating with patience and dignity, and creating a safe, calm routine at home.",
    },
    {
      title: "First Aid & Home Safety",
      body: "Basic first aid, fall prevention and recognising when to seek medical help.",
    },
    {
      title: "Workshops for Organisations",
      body: "Capacity-building workshops for NGOs, faith-based and community organisations, tailored to the people they serve.",
    },
    {
      title: "Community Health Outreach",
      body: "Wellness talks and outreach that raise awareness of elder care, postnatal wellbeing and healthy ageing.",
    },
  ],
  closing:
    "Rooted in our values of community impact and women’s empowerment, our programmes create opportunities for caregivers to grow their skills and for families to care with confidence.",
} as const;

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

/** All appear on /testimonials; the ones marked `featured` also show on the homepage. */
export const testimonials: {
  name: string;
  initials: string;
  service?: string;
  featured?: boolean;
  quote: string;
}[] = [
  {
    name: "Hussein A.",
    initials: "HA",
    service: "Diaspora Family Care",
    featured: true,
    quote:
      "Living abroad while my dad needed support in Nairobi was stressful until we found Reliance. They coordinated our virtual consultation seamlessly, set up a Professional Nursing Assistant, and send us reliable updates every week. Knowing he is in safe, registered hands means everything.",
  },
  {
    name: "Amina H.",
    initials: "AH",
    service: "Postnatal Support",
    featured: true,
    quote:
      "Having Reliance’s postnatal care after my delivery was the best decision we made. Our caregiver was gentle, respectful, and gave me the space to rest and recover while helping with day-to-day routines at home. I felt genuinely supported as a new mum.",
  },
  {
    name: "Sylvia K.",
    initials: "SK",
    service: "Home Recovery & Nursing Care",
    quote:
      "We arranged a monthly care package for my aunt while she recovered from surgery at home. From the initial assessment in Parklands to matching us with a patient, well-trained caregiver, the entire process was transparent and dignified. She regained her confidence much faster than we expected.",
  },
  {
    name: "Lucy N.",
    initials: "LN",
    quote:
      "Reliance has been a blessing for our family. They take amazing care of our mum with such warmth and professionalism. She's happier and more engaged than she's been in years!",
  },
  {
    name: "James M.",
    initials: "JM",
    featured: true,
    quote:
      "Warm, clean and full of love. What impressed me most was how they tailored activities to my father's interests. He looks forward to every visit!",
  },
  {
    name: "Wambui K.",
    initials: "WK",
    quote:
      "As a working daughter, I was constantly worried about my mother being alone. Reliance gave me peace of mind — their team updates us daily about her activities and health.",
  },
];

export const faqs = [
  {
    q: "How do I get started with Reliance Care and Wellness?",
    a: "Book a consultation by phone, WhatsApp or through our contact form. We discuss your needs, carry out an assessment, and recommend the right care professional and package before any service begins.",
  },
  {
    q: "Who will provide the care?",
    a: "We match the right level of expertise to each situation through three tiers of care professionals: Dedicated Caregivers, Professional Nursing Assistants, and Registered Nurses on request.",
  },
  {
    q: "What happens if our caregiver is unavailable?",
    a: "You are never left stranded. If your primary caregiver falls ill or is unavailable, we send a fully briefed replacement so care continues uninterrupted.",
  },
  {
    q: "Do you offer day, night and ongoing care?",
    a: "Yes. We offer Day & Night Shifts with dedicated 12-hour coverage, Weekly Care Packages for respite or post-hospital recovery, and Monthly Care Packages for consistent, ongoing support.",
  },
  {
    q: "How much does care cost?",
    a: "Every individual and family has different care needs. We begin with an enquiry and assessment, recommend the appropriate care package, and provide transparent cost details before any service begins.",
  },
  {
    q: "Can I arrange care for a loved one from abroad?",
    a: "Yes. Through our Diaspora Family Care service you can book a virtual consultation with our Care Coordinator, we carry out an in-person assessment in Nairobi, and you receive regular updates once care begins.",
  },
  {
    q: "Which areas do you serve?",
    a: "We serve families across Nairobi and its surrounding areas from our office at Westpark Suites, Parklands. Contact us to confirm availability in your neighbourhood.",
  },
  {
    q: "Can you support recovery after hospital or surgery?",
    a: "Yes. Our Nursing Assistants support recovery under established care plans, and Registered Nurses can be arranged on request for wound dressing, post-surgical care, injections and chronic condition monitoring.",
  },
] as const;
