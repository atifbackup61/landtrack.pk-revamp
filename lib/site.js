// Site-wide settings and shared home page content.
// Copy follows "LandTrack_Home_Page_Content_v5.docx" (22 Dec 2026).

export const SITE = {
  name: 'LandTrack.pk',
  url: 'https://landtrack.pk',
  title: 'LandTrack.pk | PropTech & Real Estate Marketing in Pakistan',
  description:
    'LandTrack.pk helps Pakistani developers and brokers sell projects with real estate marketing, lead generation, WhatsApp CRM, AI and feasibility studies.',
  ogTitle: 'LandTrack.pk | PropTech & Real Estate Marketing in Pakistan',
  ogDescription: 'Real estate marketing, CRM, AI and market data for developers and brokerages in Pakistan.',
  foundingDate: '2018',
  phone: '+92 323 2675312',
  phoneHref: 'tel:+923232675312',
  whatsapp: 'https://wa.me/923232675312',
  email: 'info@landtrack.pk',
  address: 'SA-48, 3rd Floor, Shahnaz Arcade, Shaheed-e-Millat Road, Karachi',
  street: 'SA-48, 3rd Floor, Shahnaz Arcade, Shaheed-e-Millat Road',
  city: 'Karachi',
  mapQuery: 'Shahnaz Arcade, Shaheed-e-Millat Road, Karachi',
  footerAbout:
    'LandTrack.pk is a PropTech company in Pakistan, based in Karachi since 2018. We help developers and brokerages with real estate marketing, lead generation, CRM, AI automation, feasibility studies and digital transformation.',
  gaId: 'G-EXB8E1DXH0',
  hotjarId: 5034803,
  // Leads are sent to the same Bitrix24 webhook the live site uses.
  bitrixLeadUrl: 'https://b24-npfomz.bitrix24.com/rest/13/87zmityoh7f5ea3y/crm.lead.add.json',
  blogApi: 'https://blog.landtrack.pk/wp-json/wp/v2',
};

export const SOCIAL = [
  ['facebook', 'Facebook', 'https://www.facebook.com/landtrack.pk/'],
  ['instagram', 'Instagram', 'https://www.instagram.com/landtrackpk/'],
  ['linkedin', 'LinkedIn', 'https://www.linkedin.com/company/landtrack-pk/'],
  ['youtube', 'YouTube', 'https://www.youtube.com/@landtrack'],
  ['tiktok', 'TikTok', 'https://www.tiktok.com/@landtrackpk'],
];

export const LINKS = {
  platform: 'https://landtrack.global',
  convention: 'https://proptech-convention.com',
  conventionYoutube: 'https://www.youtube.com/@proptechconvention',
  clubWhatsapp: 'https://chat.whatsapp.com/KuZaeX9pGvVDG2Ux2ivzlp',
  clubApp: 'https://play.google.com/store/apps/details?id=pk.landtrack.proptech.club',
  academy: 'https://proptech-academy.com',
  lawtrack: 'https://lawtrack.pk',
  affiliate: 'https://docs.google.com/forms/d/e/1FAIpQLSeO2lv-vlGO4NulMjmm69273I3c5r-H3Spoxqe5DD68kvr9aw/viewform',
};

// Section 6 — sub-brands. MENA PropTech has no website link yet.
export const BRANDS = [
  { name: 'LawTrack', text: 'A platform for finding lawyers for contracts, property documents and disputes.', href: LINKS.lawtrack, logo: 'lawtrack-logo.webp' },
  { name: 'PropTech Convention', text: 'A yearly conference and exhibition for real estate and technology.', href: LINKS.convention, logo: 'al-knowledge-6.webp', darkLogo: true },
  { name: 'PropTech Club', text: 'A community of developers, agents, investors and founders, on WhatsApp and Android.', href: LINKS.clubWhatsapp, logo: 'untitled-design.webp' },
  { name: 'PropTech Academy', text: 'Online courses for people who work in real estate or want to.', href: LINKS.academy },
  { name: 'MENA PropTech', text: 'Our link to the property markets of the UAE, Saudi Arabia and the wider Gulf.' },
];

// Section 2 — hero slider
export const HERO_SLIDES = [
  {
    headline: 'Real estate marketing that sells projects',
    text: 'LandTrack.pk is a PropTech company in Pakistan. We plan your launch, run the ads and send your sales team buyers who can afford the project.',
    cta: ['Launch your project', '/services/real-estate-marketing/'],
    img: 'building-vector.webp',
    alt: 'Real estate project marketing by LandTrack.pk',
  },
  {
    headline: 'Keep every buyer enquiry in one CRM',
    text: "Our WhatsApp CRM saves each chat, call and site visit, and shows you who followed up and who didn't.",
    cta: ['Discuss your CRM', '/services/real-estate-crm-whatsapp-crm/'],
    img: 'data-vector.webp',
    alt: 'WhatsApp CRM dashboard for a real estate sales team',
  },
  {
    headline: 'RealtorBot replies while your team is offline',
    text: 'Our AI assistant answers buyer questions by chat and voice and books appointments for your agents.',
    cta: ['Explore RealtorBot', '/services/realtorbot-ai-sales-assistant/'],
    img: 'ai-vector.webp',
    alt: 'RealtorBot AI assistant replying to a property buyer',
  },
  {
    headline: 'Know the market before you buy the land',
    text: 'Our feasibility studies show local demand, competing prices and the return you could expect.',
    cta: ['Request a feasibility study', '/services/feasibility-studies-market-intelligence/'],
    img: 'dashboard-bro-2.webp',
    alt: 'Developers reviewing a real estate feasibility study',
  },
];

// Section 3 — four feature cards
export const FEATURE_CARDS = [
  { title: 'Market data and feasibility', text: 'Demand, prices and likely returns in your area, before you commit.', img: 'dashboard-bro-2.webp', bg: 'card-consultancy.webp', href: '/services/feasibility-studies-market-intelligence/' },
  { title: 'Real estate marketing and leads', text: 'Project launches, ads and real estate lead generation for new and resale property.', img: 'consulting-rafiki-3.webp', bg: 'card-event.webp', href: '/services/real-estate-marketing/' },
  { title: 'CRM and AI automation', text: 'WhatsApp CRM, RealtorBot and follow-ups that go out on time.', img: 'ai-vector.webp', bg: 'card-training.webp', href: '/services/real-estate-crm-whatsapp-crm/' },
  { title: 'Events and training', text: 'The yearly PropTech Convention, and courses at PropTech Academy.', img: 'conference-amico.webp', bg: 'card-data.webp', href: LINKS.convention },
];

export const WHO_WE_ARE = {
  text: "Buying or building property in Pakistan still involves a lot of guesswork. Prices change from one dealer to the next, and developers often launch without knowing what local buyers can afford. LandTrack.pk started in Karachi in 2018 as Pakistan's first PropTech facilitation platform, to bring better data into those decisions. Today we are a PropTech company with a real estate marketing agency, a CRM team and a data arm working together.",
  points: [
    'We use technology and AI to make property information easier to check.',
    'Our reports give developers and investors numbers to plan with.',
    'We help home buyers do their due diligence before they pay.',
    'You can come to us for a first investment or for a home to live in.',
  ],
};

// Section 5 — B2C tab
export const B2C_CARDS = [
  { title: 'Area reports for home buyers', text: 'Find out about the people, safety and schools in a neighbourhood before you choose a home there.', cta: ['Ask for an area report', '#contact'], service: 'Buying or investing in property', img: 'data.webp', alt: 'Neighbourhood data report for home buyers' },
  { title: 'Training and workshops', text: 'Online courses in real estate, AI tools and property consultancy, with practical work you can use in your job.', cta: ['Visit PropTech Academy', LINKS.academy], by: 'PropTech Academy', img: 'college-project-cuate.webp', alt: 'Students in a PropTech Academy real estate course' },
  { title: 'One-to-one property advice', text: 'Sit down with an experienced property consultant and go through your budget, preferred areas and questions.', cta: ['Book a consultation', '#contact'], service: 'Buying or investing in property', img: 'consulting-rafiki-3.webp', alt: 'Property consultant advising a home buyer' },
];

// Section 7
export const CONVENTION = {
  text: 'LandTrack.pk organises the PropTech Convention, where developers, investors and real estate professionals meet the companies building property technology. The next edition is planned for 18 to 20 March 2027 in Hall 6 of the Karachi Expo Centre, alongside Build Asia.',
  list: ['Find partners and investors for a project', 'See new property technology in use', 'Hear from developers, banks and policymakers', 'Compare notes with others in the industry'],
  stats: [['7,000+', 'Attendees'], ['335+', 'Speakers'], ['95', 'Sponsors'], ['137+', 'Exhibitors'], ['50+', 'B2B meetings']],
};

// Section 9
export const DIFFERENT = [
  { title: 'We know the local market', text: "We have worked in Pakistan's real estate and PropTech sector since 2018, with developers, brokerages and buyers.", img: 'experience.webp' },
  { title: 'We start with data', text: 'Our advice on a launch, a price or a location comes from market data. AI and AR/VR tools then help you present the project to buyers.', img: 'data.webp' },
  { title: 'We can introduce you', text: 'Through the PropTech Club, we can put you in touch with developers, investors and technology companies.', img: 'network.webp' },
  { title: 'We run the Convention', text: 'The PropTech Convention gives our clients a place to meet the industry in person.', img: 'card-data.webp' },
  { title: 'Our data work is recognised', text: 'LandTrack.pk was recognised at the HBL P@SHA ICT Awards in the Big Data category.', img: 'awards.webp' },
];

// Section 10 — quotes word for word from the live site
export const TESTIMONIALS = [
  { quote: 'Kudos to the organizers, Landtrack.pk and Ecommerce gateway! This was a much needed event to revitalize Pakistan’s real estate sector.', name: 'Raheel Rinch', role: 'MD, Aman Builders & Developers', img: 'raheel-rinch.png', video: 'https://youtu.be/ScRM8XyIDYk' },
  { quote: 'The entire Landtrack team deserves our gratitude for their efforts. Thanks to everyone for creating such a great event.', name: 'Fayyaz Ilyas', role: 'Director, Falaknaz Group', img: 'max_9444.webp', video: 'https://youtu.be/XBckJ0r9X8k' },
  { quote: 'I have been teaching real estate for 35 years, but I still learned a lot from this event.', name: 'Amanullah Panjwani', role: 'CEO, PIBSAT', img: 'amanullah-panjwani-ceo-pibsat-1-e1708762567816.webp', video: 'https://youtu.be/97Hmyubl3-U' },
  { quote: 'I enjoyed this a lot, hearing about the PropTech revolution. Thanks to Landtrack.pk for raising our hopes for continued success.', name: 'Arshad Awan', role: 'CEO, Homy Properties', img: 'arshad-mehmood-awan-ceo-homy-properties-e1709548790944.webp', video: 'https://youtu.be/YBOAMcrz2qM' },
];

// Section 11 — the three home page blog cards (slugs on the WordPress blog)
export const HOME_BLOG_CARDS = [
  { slug: 'aman-golf-view-apartments', title: 'Aman Golf View: ready-to-move apartments in Karachi', text: 'A look at the finished high-rise on Jinnah Avenue, close to Malir Cantt and Jinnah International Airport.' },
  { slug: 'pakistan-proptech-partnerships', title: 'International PropTech partnerships', text: "What the launch of Reportage Empire Pakistan says about foreign investment in the country's property market." },
  { slug: 'embracing-digital-real-estate-in-pakistan', title: 'Embracing digital real estate in Pakistan', text: 'Samana Developers in Dubai has teamed up with Oracle on a digital transformation. We look at what that means here.' },
];

// Section 12
export const ACHIEVEMENTS = [
  ['nic-logo.webp', 'National Incubation Center Karachi'],
  ['founder-inst-logo.webp', 'Founder Institute'],
  ['insead-logo.webp', 'INSEAD'],
  ['pasha-logo.webp', 'HBL P@SHA ICT Awards 2024, Big Data category'],
];

// Section 13 — [image file, company name]
export const CLIENTS = [
  ['arif-habib', 'Arif Habib'], ['stza', 'Special Technology Zones Authority'], ['falaknaz', 'Falaknaz Group'], ['star', 'Star'],
  ['sbp', 'State Bank of Pakistan'], ['aman-builders', 'Aman Builders & Developers'], ['abad', 'ABAD'], ['ruda', 'Ravi Urban Development Authority'],
  ['knight-frank', 'Knight Frank'], ['lums', 'LUMS'], ['gda', 'Gwadar Development Authority'], ['dha-bahawalpur', 'DHA Bahawalpur'],
  ['dha-multan', 'DHA Multan'], ['defclarea', 'DefClarea'], ['akra', 'AKRA'], ['nic', 'National Incubation Center'],
  ['nic-hyd', 'NIC Hyderabad'], ['nic-isb', 'NIC Islamabad'], ['talat-estate', 'Talat Estate'], ['tpl-reit', 'TPL REIT'],
  ['biz', 'Biz'], ['memon-news', 'Memon News'], ['memon-tv', 'Memon TV'], ['apmf', 'APMF'], ['akc', 'AKC'], ['aj', 'AJ'],
  ['asani', 'Asani'], ['fortify', 'Fortify'], ['creative-3d', 'Creative 3D'], ['ontime', 'OnTime Group'], ['rosh', 'Rosh'],
  ['country', 'Country Builders & Developers'], ['cloud-9', 'Cloud 9 Investments'], ['e-property', 'eProperty.pk'],
  ['geida', 'Gwadar Industrial Estate Development Authority'], ['homy', 'Homy Properties'], ['green-goodwill', 'Green Goodwill'],
  ['linkers', 'The Linkers Group'], ['urban-colab', 'Urban Collaborative'], ['startuo', 'Startuo'], ['shirakat', 'Shirakat'],
  ['unison', 'Unison'], ['zulekha-builders', 'Zulekha Builders'], ['pw', 'PW'], ['rida-oman', 'Rida Oman'],
];

// Section 15 — "I need help with" options
export const HELP_OPTIONS = [
  'Real estate marketing or lead generation',
  'CRM and WhatsApp CRM',
  'RealtorBot and AI automation',
  'Feasibility study or market data',
  'AR/VR, legal, tech zone or REIT advice',
  'Buying or investing in property',
];
