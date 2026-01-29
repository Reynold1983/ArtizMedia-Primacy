export const PHONE_NUMBER = "+91 99954 44167";
export const WHATSAPP_NUMBER = "919995444167";
export const EMAIL = "info@primacyinhomecare.co.in";

export const PARTNER_LINKS = {
  primacyCareAustralia: "https://www.primacycare.com.au",
  recoveryPlusSupport: "https://recoveryplussupport.com.au",
} as const;

export const SERVICES = [
  {
    id: "in-home-care",
    title: "In-Home Care",
    shortDesc: "Daily living support and companionship",
    description: "Comprehensive daily living support including personal care, meal preparation, medication reminders, and meaningful companionship. Our trained caregivers ensure comfort and dignity in the familiar surroundings of home.",
    startingPrice: "8,000",
    features: ["Personal hygiene assistance", "Meal preparation", "Medication reminders", "Companionship", "Light housekeeping", "Mobility support"],
    icon: "Home",
  },
  {
    id: "nursing-care",
    title: "Nursing Care",
    shortDesc: "Clinical and IV therapy services",
    description: "Professional nursing care delivered by qualified nurses with Australian-standard training. Services include wound care, IV therapy, catheter care, vital monitoring, and post-surgical care.",
    startingPrice: "15,000",
    features: ["Wound dressing", "IV therapy", "Catheter care", "Vital monitoring", "Injection administration", "Post-surgical care"],
    icon: "Stethoscope",
  },
  {
    id: "palliative-care",
    title: "Palliative Care",
    shortDesc: "Comfort and dignity focused care",
    description: "Compassionate end-of-life care focused on comfort, dignity, and quality of life. Our specialized team provides pain management, emotional support, and family counseling.",
    startingPrice: "20,000",
    features: ["Pain management", "Symptom control", "Emotional support", "Family counseling", "Spiritual care", "Respite for family"],
    icon: "Heart",
  },
  {
    id: "rehabilitation",
    title: "Rehabilitation",
    shortDesc: "Physiotherapy and stroke recovery",
    description: "Expert rehabilitation services including physiotherapy, occupational therapy, and speech therapy. Specialized programs for stroke recovery, post-surgery rehabilitation, and mobility improvement.",
    startingPrice: "12,000",
    features: ["Physiotherapy", "Occupational therapy", "Speech therapy", "Stroke recovery", "Fall prevention", "Mobility training"],
    icon: "Activity",
  },
  {
    id: "overseas-family",
    title: "Overseas Family Coordination",
    shortDesc: "Bridge care for NRI families",
    description: "Real-time health updates and coordination for NRI families. Stay connected with your loved ones through our digital health portal, video consultations, and 24/7 emergency support.",
    startingPrice: "10,000",
    features: ["Real-time health reports", "Video consultations", "24/7 emergency support", "Digital health portal", "Regular updates", "Care coordination"],
    icon: "Globe",
  },
] as const;

export const SERVICE_AREAS = [
  "Kottayam",
  "Ernakulam",
  "Thrissur",
  "Alappuzha",
  "Idukki",
  "Pathanamthitta",
] as const;

export const TRUST_BADGES = [
  {
    title: "Government Licensed",
    description: "Kerala Health Department approved",
    icon: "Shield",
  },
  {
    title: "ISO Certified",
    description: "International quality standards",
    icon: "Award",
  },
  {
    title: "15+ Years",
    description: "Australian healthcare experience",
    icon: "Clock",
  },
  {
    title: "AHPRA Registered",
    description: "Australian nursing standards",
    icon: "BadgeCheck",
  },
] as const;

export const TEAM_MEMBERS = [
  {
    name: "Dr. Meera Nair",
    role: "Chief Medical Officer",
    bio: "MBBS, MD with 20+ years experience. Former consultant at leading Australian hospitals. Specialist in geriatric medicine.",
    image: "doctor-1",
  },
  {
    name: "Sr. Rachel Thomas",
    role: "Head of Nursing",
    bio: "RN with AHPRA registration. 15 years of experience in Australian healthcare. Expert in palliative and wound care.",
    image: "nurse-1",
  },
  {
    name: "Sr. Joseph Mathew",
    role: "Clinical Coordinator",
    bio: "BSc Nursing with specialization in critical care. 12 years experience across Australia and India.",
    image: "nurse-2",
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Priya Menon",
    location: "Toronto, Canada",
    relation: "Daughter",
    quote: "Living in Toronto, I was constantly worried about my aging parents in Kottayam. Primacy has been a blessing. The real-time health updates and 24/7 support give me complete peace of mind.",
    rating: 5,
  },
  {
    name: "Rajesh Kumar",
    location: "London, UK",
    relation: "Son",
    quote: "The Australian standard of care they provide is evident in everything they do. From the thorough staff verification to the professional nursing care, my mother receives the best possible attention.",
    rating: 5,
  },
  {
    name: "Sarah John",
    location: "Melbourne, Australia",
    relation: "Daughter",
    quote: "Being from Australia, I know what quality healthcare looks like. Primacy delivers exactly that in Kerala. Their digital health portal keeps me connected with every aspect of my father's care.",
    rating: 5,
  },
  {
    name: "Thomas Varghese",
    location: "Ernakulam, India",
    relation: "Family Member",
    quote: "After my father's stroke, we needed expert rehabilitation care at home. The physiotherapy team from Primacy helped him regain mobility. Forever grateful for their dedication.",
    rating: 5,
  },
] as const;

export const VERIFICATION_STEPS = [
  {
    step: 1,
    title: "Identity Verification",
    description: "Government ID and credential verification",
  },
  {
    step: 2,
    title: "Police Clearance",
    description: "Background check and police verification",
  },
  {
    step: 3,
    title: "Medical Fitness",
    description: "Health screening and fitness certification",
  },
  {
    step: 4,
    title: "Character Reference",
    description: "Professional and personal references checked",
  },
] as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/dignified-aging", label: "Dignified Aging Plans" },
  { href: "/careers", label: "Careers" },
  { href: "/overseas-family", label: "Overseas Family" },
  { href: "/contact", label: "Contact" },
] as const;
