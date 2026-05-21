// All marketing copy lives here. To re-skin this template for a different
// industry (fintech, legal, healthcare), duplicate this file and swap strings.

export const brand = {
  name: "Lumen Cover",
  short: "lumen",
  domain: "lumencover.com",
  npn: "20448391",
  founded: 2024,
};

export const nav = {
  links: [
    { label: "Coverage", href: "/coverage" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Customers", href: "/#customers" },
    { label: "Pricing", href: "/#pricing" },
  ],
  cta: { label: "Get a Quote", href: "/quote" },
};

export const hero = {
  badge: "Rated A+ by AM Best",
  headline: {
    pre: "Insurance That",
    accent: "Reads Itself.",
  },
  leftBlock: {
    body: "With Lumen Cover, your policies, claims and renewals live in one quiet place, translated into the language you already speak.",
    primary: { label: "Get a Quote", href: "/quote" },
    secondary: { label: "Watch Demo", href: "/#top" },
  },
  rightBlock: [
    {
      title: "Plain-English Policies",
      body: "Every clause translated, every exclusion flagged before you sign.",
    },
    {
      title: "Live Claim Status",
      body: "Track every claim from filed to paid — no call center, no hold music.",
    },
  ],
  trustLogos: [
    "Northstar Brokers",
    "Helix Underwriting",
    "Atlas Mutual",
    "Vantage Re",
    "Coverly",
  ],
  trustNote: "Trusted by brokerages and underwriters in 14 countries",
};

export const sectionA = {
  eyebrow: "What Sets Us Apart",
  headline: {
    pre: "Cover Letters Were Never Meant to Be",
    accent: "47 Pages.",
  },
  body: "Our AI reads your policy with the precision of a senior underwriter and the patience of a friend who actually answers their texts.",
  imageAlt: "An advisor reviewing a policy at a sunlit desk",
  integrations: {
    title: "Integrations",
    body: "Connects to the carriers and tools you already use every day.",
    chips: ["Salesforce", "HubSpot", "QuickBooks", "DocuSign", "Slack"],
  },
  stat: {
    number: "1.2M+",
    label: "Policies Reviewed Worldwide",
  },
};

export const sectionB = {
  eyebrow: "What Sets Us Apart",
  headline: {
    pre: "Stop Reading the Fine Print.",
    accent: "Start Trusting Your Cover.",
  },
  body: "Three quiet tools that take the friction out of every interaction with your carrier.",
  tabs: [
    {
      id: "summary",
      label: "Policy Summary",
      chatLeft:
        "Your homeowner's policy excludes flood damage above $5,000. Want me to suggest a rider?",
      checks: ["Home", "Auto", "Liability", "Personal Items"],
      extra: "+3 more",
    },
    {
      id: "gaps",
      label: "Coverage Gaps",
      chatLeft:
        "You have $50K in equipment but your BOP only covers $25K. That's a meaningful gap.",
      checks: ["Equipment", "Business Interruption", "Cyber", "Errors & Omissions"],
      extra: "+2 more",
    },
    {
      id: "renewal",
      label: "Renewal Insights",
      chatLeft:
        "Three carriers will quote you better next quarter based on your driving record. Shall I prepare a comparison?",
      checks: ["Premium Trend", "Carrier Score", "Discount Eligible", "Bundle Savings"],
      extra: "+4 more",
    },
  ],
  imageAlt: "A small-business owner reviewing coverage on a laptop",
};

export const fileAndFollow = {
  eyebrow: "File & Follow",
  headline: {
    pre: "File a Claim the Way You'd",
    accent: "Send a Text.",
  },
  body: "Snap a photo. Describe what happened. Lumen routes it to the right adjuster, flags missing details, and tells you exactly when to expect the next update.",
  checks: [
    "One-tap claim filing from iOS, Android, or the web.",
    "Live status updates that arrive faster than the call center.",
  ],
  cta: { label: "Learn More", href: "/coverage" },
  timeline: [
    { label: "Filed", time: "2:14 PM" },
    { label: "Reviewing", time: "2:31 PM" },
    { label: "Adjuster assigned", time: "3:02 PM" },
    { label: "Approved", time: "Today" },
  ],
  todayCard: { label: "Today's Claim", value: "20", suffix: "min update" },
};

export const pricing = {
  eyebrow: "Pricing",
  headline: "Coverage That Grows With You.",
  body: "Choose the plan that fits your life — or your business.",
  tiers: [
    {
      name: "Personal",
      audience: "Perfect for individuals",
      price: "$19",
      cadence: "/month",
      features: [
        "Auto OR Home policy review",
        "Plain-English summaries",
        "Renewal reminders",
        "Email support",
      ],
      cta: "Choose Plan",
      featured: false,
    },
    {
      name: "Family",
      audience: "For households up to five members",
      price: "$39",
      cadence: "/month",
      features: [
        "Up to 5 policies reviewed",
        "Multi-line discounts surfaced",
        "Priority claims handling",
        "Coverage-gap alerts",
        "Shared family dashboard",
      ],
      cta: "Choose Plan",
      featured: true,
      badge: "Best Value",
    },
    {
      name: "Business",
      audience: "For SMBs and brokers",
      price: "Contact us",
      cadence: "",
      features: [
        "Custom policy types",
        "Dedicated coverage specialist",
        "API & SSO access",
        "Audit trail",
      ],
      cta: "Contact Sales",
      featured: false,
    },
  ],
};

export const testimonials = {
  eyebrow: "What Policyholders Say",
  headline: "Quiet Software, Loud Outcomes.",
  body: "A few of the people who let Lumen sit between them and their carrier.",
  quotes: [
    {
      body: "I used to renew my BOP policy without reading it. Lumen flagged that we'd lost equipment coverage in last year's update. That alone saved us about $14,000.",
      name: "Maya Chen",
      role: "Small Business Owner, Oakland",
    },
    {
      body: "My clients come in with PDFs they can't read. I drop them into Lumen and we go from confusion to a coverage decision in ten minutes.",
      name: "Daniel Ortiz",
      role: "Independent Broker, Phoenix",
    },
  ],
};

export const ctaBanner = {
  headline: "Ready to Actually Understand Your Coverage?",
  body: "Run your first policy through Lumen free for 14 days — no card required.",
  cta: { label: "Try for Free", href: "/quote" },
  donutLegend: [
    { label: "Liability", color: "amber" as const, value: 38 },
    { label: "Property", color: "purple" as const, value: 32 },
    { label: "Medical", color: "coral" as const, value: 18 },
    { label: "Loss of use", color: "mint" as const, value: 12 },
  ],
};

export const footer = {
  tagline: "Insurance that reads itself, for the people it covers.",
  newsletter: {
    title: "Get the monthly coverage digest",
    placeholder: "you@work.com",
    cta: "Subscribe",
  },
  columns: [
    {
      title: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Leadership", href: "/about#leadership" },
        { label: "Press", href: "/soon" },
        { label: "Careers", href: "/soon" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Coverage",
      links: [
        { label: "Auto", href: "/coverage" },
        { label: "Home", href: "/coverage" },
        { label: "Renters", href: "/coverage" },
        { label: "Business", href: "/coverage" },
        { label: "Life", href: "/coverage" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Help Center", href: "/soon" },
        { label: "Glossary", href: "/soon" },
        { label: "Claims Guide", href: "/soon" },
        { label: "Broker Portal", href: "/soon" },
        { label: "API Docs", href: "/soon" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Licensing", href: "/legal/privacy" },
        { label: "Privacy", href: "/legal/privacy" },
        { label: "Terms", href: "/legal/terms" },
        { label: "Disclosures", href: "/legal/privacy" },
        { label: "Accessibility", href: "/legal/privacy" },
      ],
    },
  ],
  small:
    "Lumen Cover Insurance Services, LLC. NPN #20448391. Licensed in all 50 U.S. states. Coverage subject to policy terms; not all applicants will qualify.",
};
