// Single source of truth for every word on the site.
// Merged from womenintech.africa (AfroFuture Tech, South Africa) and
// afrofutureglobal.tech (Afro Future Global UK). See ../../../_source/CONTENT-INVENTORY.md.
// Items marked `draft: true` replace lorem ipsum on the old site and need client sign-off.

export const site = {
  name: "AfroFutureTech Global",
  shortName: "AfroFutureTech",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://afrofutureglobal.tech",
  tagline: "Connecting entrepreneurs, innovation and opportunity between the UK and Africa.",
  description:
    "AfroFutureTech Global is a cross-border business, technology and innovation partner with offices in London and Johannesburg. Entrepreneur development, supplier diversity programmes, technology solutions and UK to Africa trade and investment trips.",
  founded: "2019",
  email: "info@womenintech.africa",
  socials: {
    linkedin: "https://www.linkedin.com/company/afrofuture-tech",
    x: "https://twitter.com/AfrofutureTech",
    facebook: "https://www.facebook.com/AfroFutureTech",
  },
};

export type Office = {
  key: "london" | "johannesburg";
  city: string;
  country: string;
  entity: string;
  timeZone: string;
  zoneLabel: string;
  address: string[];
  phone: string;
  phoneHref: string;
  email: string;
  contactSlug: string;
};

export const offices: Office[] = [
  {
    key: "london",
    city: "London",
    country: "United Kingdom",
    entity: "Afro Future Global UK",
    timeZone: "Europe/London",
    zoneLabel: "UK",
    address: ["London", "United Kingdom"],
    phone: "+44 7831 382113",
    phoneHref: "tel:+447831382113",
    email: "jean@womenintech.africa",
    contactSlug: "jean-s-chawapiwa",
  },
  {
    key: "johannesburg",
    city: "Johannesburg",
    country: "South Africa",
    entity: "AfroFuture Tech (Pty) Ltd",
    timeZone: "Africa/Johannesburg",
    zoneLabel: "SAST",
    address: ["37 Bath Avenue", "Rosebank, Johannesburg", "South Africa"],
    phone: "+27 10 593 4978",
    phoneHref: "tel:+27105934978",
    email: "info@womenintech.africa",
    contactSlug: "carole-mumba",
  },
];

export type Person = {
  slug: string;
  name: string;
  role: string;
  rank: string; // masthead label
  email: string;
  linkedin?: string;
  base?: string;
  summary: string;
  bio?: string[];
};

// Founder first, then down by seniority. Order confirmed in the brief: "starting from the boss".
export const team: Person[] = [
  {
    slug: "jean-s-chawapiwa",
    name: "Jean S Chawapiwa",
    role: "Founder and Business Advisor",
    rank: "Founder",
    email: "jean@womenintech.africa",
    linkedin: "https://uk.linkedin.com/in/jschawapiwa",
    base: "London",
    summary:
      "Founder of AfroFuture Tech and Director of Afro Future Global UK. Jean advises the businesses we work with and leads the partnership between our London and Johannesburg offices.",
  },
  {
    slug: "tulani-pama",
    name: "Tulani Pama",
    role: "Co-Founder and Head of Technology Solutions",
    rank: "Co-Founder",
    email: "tulanip@womenintech.africa",
    summary:
      "Cloud infrastructure and security engineer who leads every technology solution we deliver.",
    bio: [
      "Tulani is a qualified cloud infrastructure engineer with extensive commercial experience across Amazon Web Services, Microsoft Azure and Google Cloud, as well as their supporting tools and products. Tulani has a wealth of experience with modern and emerging technologies, and a background in software engineering and project management.",
      "Before moving into security, Tulani worked as a marketing manager and events planner for international entertainment brands including MTV and Nickelodeon, then gained professional coding and business development experience in a number of London start-ups and established organisations.",
      "Tulani is currently a Security Engineer, building and supporting infrastructure for publicly traded organisations alongside small and medium enterprises.",
    ],
  },
  {
    slug: "zeona-jacobs",
    name: "Zeona Jacobs",
    role: "Strategy and Business Development",
    rank: "Strategy",
    email: "zeona@womenintech.africa",
    linkedin: "https://ch.linkedin.com/in/zeona-jacobs",
    summary: "Leads strategy and business development, and the partnerships that grow our programmes.",
  },
  {
    slug: "carole-mumba",
    name: "Carole Mumba",
    role: "Project Management and Client Liaison",
    rank: "Client Liaison",
    email: "carole@womenintech.africa",
    linkedin: "https://za.linkedin.com/in/carole-mumba-83ab27141",
    base: "Johannesburg",
    summary: "Runs our projects day to day and is the first point of contact for clients.",
  },
  {
    slug: "khanyisa-pama",
    name: "Khanyisa Pama",
    role: "Marketing and Communications",
    rank: "Communications",
    email: "khanyisa@womenintech.africa",
    linkedin: "https://uk.linkedin.com/in/khanyisa-pama-4aa729164",
    summary: "Leads marketing and communications across the UK and South Africa.",
  },
];

export const founderNote = {
  quote:
    "The company's primary objective in the next 12 months is to build partnerships, establish trust, and lay the groundwork for sustainable cross-border collaboration.",
  by: "Jean S Chawapiwa",
  title: "Founder and Director",
};

export type Desk = { key: string; title: string; line: string };

export const desks: Desk[] = [
  { key: "entrepreneurs", title: "Entrepreneurs", line: "Training, coaching and certification for founders and future founders." },
  { key: "technology", title: "Technology", line: "Choosing, sourcing and implementing technology that moves a business forward." },
  { key: "corporates", title: "Corporates and supplier diversity", line: "Programmes that bring diverse suppliers into corporate supply chains." },
  { key: "cross-border", title: "UK and Africa", line: "Trips, exchanges and events that connect the two markets." },
];

// One photo per service area (Unsplash, free licence, in public/photos). Replace with the
// client's own programme photos when they arrive.
export const deskPhoto: Record<string, { src: string; alt: string }> = {
  entrepreneurs: { src: "/photos/area-entrepreneurs.webp", alt: "Young entrepreneurs listening during a training session" },
  technology: { src: "/photos/area-technology.webp", alt: "Two women with laptops in a technology office" },
  corporates: { src: "/photos/area-corporates.webp", alt: "A team of women around a boardroom table" },
  "cross-border": { src: "/photos/area-uk-africa.webp", alt: "Two business women meeting by a window overlooking the city" },
};

export type Service = {
  slug: string;
  desk: Desk["key"];
  title: string;
  summary: string;
  body: string[];
  points?: { title?: string; text: string }[];
  legacy?: string[]; // old URLs that should land here
  draft?: boolean;
};

export const services: Service[] = [
  // Entrepreneurs
  {
    slug: "entrepreneurial-development",
    desk: "entrepreneurs",
    title: "Entrepreneurial Development",
    summary:
      "Training, mentoring and coaching programmes that help entrepreneurs build sustainable businesses and reach growth opportunities.",
    body: [
      "We design and deliver training, mentoring and coaching programmes that help entrepreneurs strengthen their ideas, build sustainable businesses and access growth opportunities.",
      "We are also building a portfolio of diverse companies that we support directly, through virtual assistance, project management, social media, grant funding, partnerships and business development. The entrepreneur stays focused on the business while we carry the rest.",
    ],
    points: [
      { text: "Training, mentoring and coaching programmes" },
      { text: "Virtual assistance and project management" },
      { text: "Social media and business development support" },
      { text: "Grant funding applications and partnerships" },
    ],
  },
  {
    slug: "training",
    desk: "entrepreneurs",
    title: "Training",
    summary: "Training, coaching and mentorship to educate and fill diverse supplier gaps.",
    draft: true,
    body: [
      "Training, coaching and mentorship for entrepreneurs and suppliers, built to close the gaps that keep diverse suppliers out of corporate supply chains.",
      "Our sessions are built around what a corporate buyer actually asks of a supplier, so the people we train come out ready to be onboarded, not just inspired. We have run women in technology coaching, collaboration and strategy sessions with Oracle, EY and Johnson & Johnson.",
    ],
    points: [
      { text: "Coaching and mentorship for founders" },
      { text: "Corporate readiness training for suppliers" },
      { text: "Women in technology sessions for corporate teams" },
    ],
    legacy: ["/services/training"],
  },
  {
    slug: "youth-certification",
    desk: "entrepreneurs",
    title: "Certification for Youth",
    summary: "Technology training and certification for youth and people with disabilities.",
    body: [
      "We are a diverse group of entrepreneurs (women, youth and people with disabilities) with global reach and networks, promoting diversity and inclusion and moving in circles of high achieving Africans.",
      "We will find you the best growth oriented SMMEs in Africa: fearless, brave and innovative. We put together an imaginative, fast moving project plan to identify, review, verify and filter the most appropriate candidates, then recommend and report against agreed targets within surprising timelines.",
      "Our clients include EY (Ernst & Young), Johnson & Johnson, WEConnect International and BASF.",
    ],
    // same slug as the old site, so no redirect needed
  },

  // Technology
  {
    slug: "innovation-and-technology",
    desk: "technology",
    title: "Innovation and Technology",
    summary: "Helping founders and organisations explore technology-led solutions and future-focused business models.",
    body: [
      "We support founders and organisations to explore technology-led solutions, innovation thinking and future-focused business models.",
    ],
  },
  {
    slug: "technology-integration",
    desk: "technology",
    title: "Technology Integration",
    summary: "Introducing and implementing new, efficient technology solutions to improve how your business runs.",
    draft: true,
    body: [
      "We help small businesses, and the organisations that buy from them, choose, introduce and implement technology that makes the business run better.",
      "The work is led by our Co-Founder and Head of Technology Solutions, Tulani Pama, a qualified cloud infrastructure engineer with commercial experience across Amazon Web Services, Microsoft Azure and Google Cloud.",
    ],
    points: [
      { text: "Choosing the right tools for the size of the business" },
      { text: "Cloud infrastructure on AWS, Microsoft Azure and Google Cloud" },
      { text: "Implementation, with training so the team actually uses it" },
    ],
    legacy: ["/services/technologyintegration"],
  },
  {
    slug: "sourcing-innovative-technology",
    desk: "technology",
    title: "Sourcing Innovative Technology",
    summary: "Sourcing technology solutions for business and market entry strategies, such as 3D printing.",
    body: [
      "AfroFuture Tech is committed to aligning with and supporting the Sustainable Development Goals for Africa. To do that we activate our database of technology companies and specialists to create African solutions to African problems.",
      "We have more than 20 years of experience identifying and working with Africa's diverse suppliers (women, youth and people with disabilities), building impactful, highly rated programmes with partners that up-skill and deliver relevant business growth solutions.",
    ],
    legacy: ["/services/innovative-technology"],
  },

  // Corporates and supplier diversity
  {
    slug: "collaborative-partnerships",
    desk: "corporates",
    title: "Collaborative Partnerships",
    summary: "Partnerships with women IT specialists, and supplier diversity programmes for corporate clients.",
    body: [
      "Our strength is a diverse supplier network, and the experience to turn it into programmes that move a corporate scorecard.",
    ],
    points: [
      {
        title: "A diverse supplier database",
        text: "More than 20 years of experience identifying and working with Africa's diverse suppliers (women, youth and people with disabilities), building impactful, highly rated programmes with partners to up-skill them and deliver relevant business growth solutions.",
      },
      {
        title: "Impact on ESG, B-BBEE and SMME scorecards",
        text: "With our corporate clients we have developed strategies and implemented programmes alongside their teams to strengthen their ESG, SMME and B-BBEE scorecards, bringing in partners and experts who also work in diversity.",
      },
      {
        title: "Solutions for diversity gaps",
        text: "We understand where supplier diversity breaks down, and bring solutions: portals that share public and private sector opportunities; programmes we implement and project manage to make suppliers corporate ready through training, mentorship, coaching and access to investors; and aggregator services that cut supplier onboarding down.",
      },
    ],
    legacy: ["/services/collaborativepartnerships", "/work-hassle-free"],
  },
  {
    slug: "client-training",
    desk: "corporates",
    title: "Client Training",
    summary: "IT corporate client training and entrepreneurial development, finding SMMEs in Africa to increase buying within the continent.",
    body: [
      "AfroFuture Tech finds SMMEs in Africa to increase buying within the continent, closing the gaps with African technology solutions.",
      "Our aim is to fast track communication and applications from SMMEs to be included in the Africa App. To support that outreach we use our extensive African network of entrepreneurs, corporates and business networks, and build a network of entrepreneur hot-shots and tech leaders who become champions for the programme.",
    ],
    legacy: ["/services/clienttraining", "/simple-management"],
  },
  {
    slug: "administrative-and-project-support",
    desk: "corporates",
    title: "Administrative and Project Support",
    summary: "Administrative and project support services for IT projects and entrepreneur programmes.",
    draft: true,
    body: [
      "Access to innovative programmes and opportunities that amplify African entrepreneurs, with the administration behind them handled properly.",
      "We run the coordination, reporting and paperwork behind IT projects and entrepreneur programmes, so the people delivering them can stay on the work.",
    ],
    points: [
      { text: "Project coordination and reporting for IT projects and programmes" },
      { text: "Virtual assistance for founders in our portfolio" },
      { text: "Aggregator services that cut supplier onboarding for corporate buyers" },
      { text: "Grant funding and partnership applications" },
    ],
    legacy: ["/services/administrative"],
  },

  // UK and Africa
  {
    slug: "investment-and-growth",
    desk: "cross-border",
    title: "Investment and Growth",
    summary: "Business and investment trips between the UK and African markets, with a focus on the African diaspora in the UK.",
    body: [
      "We coordinate business and investment trips between the UK and a range of African markets, with a particular focus on the African diaspora in the UK.",
    ],
  },
  {
    slug: "cross-border-exchange",
    desk: "cross-border",
    title: "Cross-Border Exchange",
    summary: "Business exchanges, innovation programmes and curated partnerships between UK and African entrepreneurs.",
    body: [
      "We create platforms for UK and African entrepreneurs to connect through business exchanges, innovation programmes and curated partnerships, building market understanding on both sides so the opportunities can follow.",
    ],
  },
  {
    slug: "networking-events",
    desk: "cross-border",
    title: "Networking Events",
    summary: "Specialised corporate IT networking events, and gig economy and contractor management.",
    body: [
      "Our focus is on developing champions among African women, youth and people with disabilities, which mirrors the representation of our own directors and shareholders.",
      "Our directors bring over 20 years of collective business experience running successful companies that work with large corporates and government. As a South African company, we harness the power of collaboration to deliver impactful, innovative solutions.",
    ],
    legacy: ["/services/networkingevents", "/amazing-people"],
  },
];

export const convictions = {
  belief:
    "We believe in a world where access to knowledge, innovation and business opportunities is based on interest and ability, not gender.",
  steps: [
    { title: "Diversify", text: "Gender and cultural diversity matter in every sphere, and we act like it." },
    { title: "Collaborate", text: "We are colleagues, not competitors, working together for a common purpose." },
    { title: "Create", text: "Fresh concepts are always welcome, and treated with the utmost respect." },
  ],
};

export const record = [
  { name: "EY (Ernst & Young)", what: "Entrepreneurship and innovation programmes across Africa since 2019, and a women in technology collaboration session." },
  { name: "Johnson & Johnson", what: "Women in technology strategy session." },
  { name: "Oracle", what: "Women in technology coaching and futurist virtual event." },
  { name: "WEConnect International", what: "Client, and the body behind our Women Owned certification." },
  { name: "BASF", what: "Client." },
];

export const credentials = [
  { title: "Women Owned", text: "Certified by WBENC and WEConnect International." },
  { title: "B-BBEE Level 1", text: "Level 1 Broad-Based Black Economic Empowerment contributor." },
  { title: "20+ years", text: "Working with Africa's diverse suppliers: women, youth and people with disabilities." },
];

export const programmes = [
  "Collaborative partnerships with women IT specialists",
  "Specialised corporate IT networking events, gig economy and contractor management",
  "IT corporate client training and entrepreneurial development",
  "Technology training and certification for youth and people with disabilities",
  "Sourcing innovative technology for business and market entry strategies, such as 3D printing",
  "Administrative and project support services for IT projects",
];

export const operations = {
  countries: {
    intro: "Afro Future Global UK currently operates and collaborates primarily with:",
    list: ["United Kingdom", "South Africa"],
    outro:
      "As the business grows we intend to expand partnerships and activity to further African and European countries. At present no formal arrangements are in place beyond the two above.",
  },
  transfers: {
    intro:
      "At this early stage we do not anticipate regular or high-value international transfers. As partnerships develop with AfroFuture Tech in South Africa and with clients and partners in the UK and Europe, we expect occasional cross-border transactions related to:",
    list: [
      { title: "Joint project delivery", text: "for example shared training initiatives or consultancy fees." },
      { title: "Travel and event coordination", text: "for example business trips between the UK and Africa." },
      { title: "Investment facilitation", text: "for example small-scale support for entrepreneurs or businesses taking part in our programmes." },
    ],
  },
};

export const story = {
  lead:
    "Afro Future Global UK was established to build a bridge between the United Kingdom and Africa, enabling collaboration, innovation and investment between entrepreneurs and businesses.",
  paragraphs: [
    "We work hand in hand with our sister organisation, AfroFuture Tech in South Africa, which has delivered entrepreneurship and innovation programmes across Africa since 2019, including a highly impactful contract with Ernst & Young (EY). Together we bring proven experience in entrepreneur development, leadership training and cross-border collaboration.",
    "AfroFuture Tech is a multiservice information technology company that empowers small businesses through training and global corporate access. We identify, coach and train youth and people with disabilities to become inspired, tech enabled entrepreneurs.",
    "We work at the intersection of entrepreneurship, technology, investment and global partnerships. Everything you need to start, run and grow your business is in Africa, and our job is to connect it to the people and markets that can help it grow.",
  ],
};

export const join = {
  intro:
    "We have a growing need to find and register more IT expertise on the African continent, to help us deliver the growing number of projects we partner on.",
  how: "Fill in the form below, or send your full CV with your experience, qualifications and availability to",
  areas: [
    "Software development",
    "Cloud and infrastructure",
    "Cyber security",
    "Data and analytics",
    "Project management",
    "Business analysis",
    "Training and facilitation",
    "Design and digital marketing",
    "Other",
  ],
};

export const hearAbout = ["Search engine", "Social media", "LinkedIn", "Friend or family", "Event", "TV", "Radio", "Other"];

export const africa = [
  "South Africa", "Algeria", "Angola", "Benin", "Botswana", "Burkina Faso", "Burundi", "Cabo Verde", "Cameroon",
  "Central African Republic", "Chad", "Comoros", "Congo", "Côte d'Ivoire", "DR Congo", "Djibouti", "Egypt",
  "Equatorial Guinea", "Eritrea", "Eswatini", "Ethiopia", "Gabon", "Gambia", "Ghana", "Guinea", "Guinea-Bissau",
  "Kenya", "Lesotho", "Liberia", "Libya", "Madagascar", "Malawi", "Mali", "Mauritania", "Mauritius", "Morocco",
  "Mozambique", "Namibia", "Niger", "Nigeria", "Rwanda", "São Tomé and Príncipe", "Senegal", "Seychelles",
  "Sierra Leone", "Somalia", "South Sudan", "Sudan", "Tanzania", "Togo", "Tunisia", "Uganda", "Zambia", "Zimbabwe",
];

export const nav = [
  { href: "/about-us", label: "About" },
  { href: "/services", label: "What we do" },
  { href: "/uk-and-africa", label: "UK and Africa" },
  { href: "/join", label: "Join the network" },
  { href: "/contact-us", label: "Contact" },
];

export const getPerson = (slug: string) => team.find((p) => p.slug === slug);
export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const servicesByDesk = (key: string) => services.filter((s) => s.desk === key);
