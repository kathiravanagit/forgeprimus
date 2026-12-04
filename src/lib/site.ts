export const site = {
  name: "ForgePrimus",
  legal: "ForgePrimus Digital Marketing",
  tagline: "Digital marketing & personal branding",
  description:
    "ForgePrimus is a digital marketing and personal branding studio for founders, experts and small teams that want to grow online.",
  phoneDisplay: "+91 90037 73691",
  whatsappNumber: "919003773691",
  whatsappMessage:
    "Hi ForgePrimus, I'd like to discuss a growth strategy for my business.",
  // Appended to the WhatsApp message and linked below the contact form.
  googleFormUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSe20HGkOHE1tBnVJBwSLItGYvcSZJBPq4RFaYTps6Y9fSIl9g/viewform",
  email: "forgeprimus@gmail.com",
  location: "Pondicherry",
  bookingLabel: "Book your strategy call",
  copyrightYear: 2026,
  socials: [
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "YouTube", href: "#" },
  ],
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const googleFormMessage =
  "Fill this Google Form to connect with us. We'll reach out to you.";

export const whatsappHref = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
  site.whatsappMessage,
)}`;

export const booking = {
  hours: "7:00 – 10:00 pm IST",
  note: "Every day · 30-minute calls",
  timezone: "Asia/Kolkata",
  times: [
    "7:00 pm",
    "7:30 pm",
    "8:00 pm",
    "8:30 pm",
    "9:00 pm",
    "9:30 pm",
  ],
  types: ["Google Meet", "Phone call"] as const,
  services: ["Digital Marketing", "Personal Branding"],
};

export const stats = [
  { value: 8, suffix: "", label: "Core services", note: "one connected team" },
  { value: 3, suffix: "", label: "Ways to work", note: "starter, monthly, support" },
  { value: 6, suffix: "", label: "Call slots a day", note: "7–10 pm IST" },
  { value: 30, suffix: " min", label: "Strategy calls", note: "free, no deck" },
];

export type Service = {
  n: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
};

export const services: Service[] = [
  {
    n: "01",
    slug: "personal-branding",
    title: "Personal Branding",
    tagline: "Make people remember you.",
    description:
      "We help you decide how you want to be seen and what makes you different. Then we shape your story, your style and your message, so you look and sound the same everywhere.",
    deliverables: [
      "Your brand message and target audience",
      "Your story and bio",
      "How your brand should sound",
      "Your look: colours, fonts and style",
    ],
  },
  {
    n: "02",
    slug: "content-creation",
    title: "Content Creation",
    tagline: "Content that brings you customers.",
    description:
      "We plan and write posts that answer your customers' questions and make them want to contact you.",
    deliverables: [
      "A 3-month content plan",
      "Topic ideas",
      "Video scripts and captions",
      "Posts written for you",
    ],
  },
  {
    n: "03",
    slug: "video-editing",
    title: "Video Editing",
    tagline: "Videos people actually watch.",
    description:
      "We edit your videos to be clear, fast and eye-catching. One long video can become many short ones for Instagram, YouTube and more.",
    deliverables: [
      "Reels and short videos",
      "Long videos and podcasts",
      "Subtitles, music and colour correction",
      "Thumbnails",
    ],
  },
  {
    n: "04",
    slug: "photo-video-shoots",
    title: "Photo & Video Shoots",
    tagline: "One shoot. Content for months.",
    description:
      "We plan the shoot, direct it and edit the results. You get professional photos and videos ready for your website, ads and social media.",
    deliverables: [
      "Shoot idea and plan",
      "Shot list and schedule",
      "Direction and styling on the day",
      "Edited photos and videos",
    ],
  },
  {
    n: "05",
    slug: "social-media-management",
    title: "Social Media Management",
    tagline: "We handle your social media for you.",
    description:
      "We plan, post and reply on your pages every day, so you stay active without spending your time on it.",
    deliverables: [
      "Monthly posting calendar",
      "Posting and scheduling",
      "Replies to comments and messages",
      "Monthly report",
    ],
  },
  {
    n: "06",
    slug: "analytics-reports",
    title: "Analytics & Reports",
    tagline: "Know what's working.",
    description:
      "We track your website and social media results and explain them in simple words. You'll know what to keep, what to stop and what to try next.",
    deliverables: [
      "Tracking setup",
      "One simple dashboard",
      "Monthly summary report",
      "Suggestions to improve",
    ],
  },
  {
    n: "07",
    slug: "marketing-growth-plan",
    title: "Marketing & Growth Plan",
    tagline: "A clear plan to get more customers.",
    description:
      "We look at what you sell, who you sell to and your budget. Then we give you a step-by-step plan to grow.",
    deliverables: [
      "Review of your current marketing",
      "Plan for what to offer and where to promote",
      "Ad budget and goals",
      "90-day action plan",
    ],
  },
  {
    n: "08",
    slug: "website-design-development",
    title: "Website Design & Development",
    tagline: "A website that works for you 24/7.",
    description:
      "We build a fast, good-looking website that explains your business clearly and makes it easy for visitors to contact you.",
    deliverables: [
      "Page layout and content",
      "Custom design",
      "Website build with easy editing",
      "SEO and Google Analytics setup",
    ],
  },
];

export const differentiators = [
  {
    n: "01",
    title: "Strategy before content.",
    body: "We start with the business: offer, buyer, proof, price. Content is the output, never the starting point.",
  },
  {
    n: "02",
    title: "One team. No hand-offs.",
    body: "The people in your kickoff are the people in your files. One short chain from idea to published work.",
  },
  {
    n: "03",
    title: "Built for the business, not the algorithm.",
    body: "Trends are tools, not direction. We build a point of view that survives the next format change.",
  },
  {
    n: "04",
    title: "Numbers we can defend.",
    body: "Every engagement has a metric and a review date. If it is not working, you hear it from us first.",
  },
  {
    n: "05",
    title: "Design that looks like you.",
    body: "No moodboard roulette. Your visual world is derived from your story, audience and ambition.",
  },
];

export const process = [
  {
    n: "01",
    title: "Diagnose",
    body: "A deep read of your offer, audience, funnel and existing content. We leave with a clear diagnosis, not a deck of adjectives.",
    meta: "Week 1–2",
  },
  {
    n: "02",
    title: "Position",
    body: "We sharpen the message, the visual world and the content pillars. One document becomes the reference for everything after.",
    meta: "Week 3–4",
  },
  {
    n: "03",
    title: "Produce",
    body: "Shoots, edits, copy and publishing run on a monthly calendar. You review in batches; we handle the operational weight.",
    meta: "Month 2 onward",
  },
  {
    n: "04",
    title: "Compound",
    body: "Monthly reviews read the numbers and reallocate effort. Winning angles get more budget; the rest gets cut without ceremony.",
    meta: "Every 30 days",
  },
];

export const testimonials = [
  {
    quote:
      "They asked better questions in the first week than our last agency asked in a year. The content finally sounds like me - and it books calls.",
    name: "Ananya R.",
    role: "Founder, skincare brand",
  },
  {
    quote:
      "ForgePrimus gave us a clear position, not a posting schedule. The work finally sounds like one brand instead of five.",
    name: "Daniel K.",
    role: "Partner, architecture studio",
  },
  {
    quote:
      "The only team we have worked with that treats a content calendar like a business plan.",
    name: "Meera S.",
    role: "Director, wellness clinic",
  },
];

export const faqs = [
  {
    q: "Who do you usually work with?",
    a: "Founders, consultants, clinics and small teams with real expertise and something worth saying. If you are good at what you do but hard to find online, we can help.",
  },
  {
    q: "How long is a typical engagement?",
    a: "Brand and website work runs 4–8 weeks. Content and growth plans are monthly, with a minimum of three months so the work has time to show results.",
  },
  {
    q: "When can we have the call?",
    a: "Strategy calls run every day between 7:00 and 10:00 pm IST, in 30-minute slots. Pick a time on the contact page and choose Google Meet or a phone call.",
  },
  {
    q: "Do you work with businesses outside Pondicherry?",
    a: "Yes. We work with clients across India. Calls happen on Google Meet or by phone, and work is shared online, so distance is not a barrier.",
  },
  {
    q: "What does a strategy call involve?",
    a: "Thirty minutes, no deck. We ask about the business, look at what you have published, and tell you honestly whether we are the right fit - and what we would do first.",
  },
];
