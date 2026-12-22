// Site-wide content: contact details, navigation, services, testimonials, logos.
// Edit here, then run `node _build/build.mjs`.

export const SITE = {
  name: 'Landtrack.pk',
  url: 'https://www.landtrack.pk',
  tagline: "Pakistan's 1st PropTech Facilitation Platform",
  phone: '+92 323 2675312',
  phoneHref: 'tel:+923232675312',
  whatsapp: 'https://wa.me/923232675312',
  email: 'info@landtrack.pk',
  address: 'SA-48, 3rd Floor, Shahnaz Arcade, Shaheed-E-Millat Rd, Karachi',
  mapQuery: 'Shahnaz Arcade, Shaheed-e-Millat Road, Karachi',
  about:
    "Landtrack.pk is Pakistan's first PropTech facilitation platform, leveraging cutting-edge technology to deliver data-driven insights for the real estate market. It aims to educate and empower buyers, enabling informed decisions with tools like CRM, AR/VR, and analytics. Targeting a wide range of stakeholders, Landtrack.pk revolutionizes real estate through digital transformation.",
  social: {
    facebook: 'https://www.facebook.com/landtrack.pk/',
    instagram: 'https://www.instagram.com/landtrackpk/',
    linkedin: 'https://www.linkedin.com/company/landtrack-pk/',
    youtube: 'https://www.youtube.com/@landtrack',
    tiktok: 'https://www.tiktok.com/@landtrackpk',
  },
  links: {
    platform: 'https://landtrack.global',
    convention: 'https://proptech-convention.com',
    conventionYoutube: 'https://www.youtube.com/@proptechconvention',
    club: 'https://landtrack.pk/proptech-club',
    clubEvents: 'https://landtrack.pk/proptech-club/events',
    clubWhatsapp: 'https://chat.whatsapp.com/KuZaeX9pGvVDG2Ux2ivzlp',
    clubApp: 'https://play.google.com/store/apps/details?id=pk.landtrack.proptech.club',
    datastate: 'https://landtrack.pk/products/datastate.ai',
    chatbot: 'https://landtrack.pk/products/ai-chatbot',
    lawtrack: 'https://lawtrack.pk',
    stza: 'https://stza.landtrack.pk',
    reit: 'https://reit.landtrack.pk',
    marketing: 'https://landtrack.pk/marketing',
    affiliate: 'https://docs.google.com/forms/d/e/1FAIpQLSeO2lv-vlGO4NulMjmm69273I3c5r-H3Spoxqe5DD68kvr9aw/viewform',
    oldBlog: 'https://blog.landtrack.pk',
  },
  // Analytics IDs used by the live site. Set ANALYTICS=0 when building a staging copy.
  gaId: 'G-EXB8E1DXH0',
  hotjarId: 5034803,
};

// ---------------------------------------------------------------------------
// Services — one page each at /services/<slug>.html
// ---------------------------------------------------------------------------
export const SERVICES = [
  {
    slug: 'data-analytics-feasibility-studies',
    name: 'Data Analytics & Feasibility Studies',
    short: 'Data Analytics',
    navLabel: 'Data Analytics & Feasibility',
    poweredBy: { name: 'DataState.ai', logo: 'datastate-logo.webp', href: SITE.links.datastate },
    image: 'data-dashboard.webp',
    icon: 'chart',
    summary: 'Customised reports detailing potential ROI, market demand, and the competition.',
    heroTitle: 'Decide what to build, where, and at what price — before you break ground',
    heroText:
      'Feasibility studies and market analytics for developers, builders and investors, powered by DataState.ai. Replace gut feel with location-level demand, pricing and competition data.',
    problemTitle: 'Most projects are priced on instinct',
    problem: [
      'Unit mix, payment plans and launch prices are often set by copying the project next door. When demand shifts, inventory sits unsold and cash flow stalls.',
      'A feasibility study tells you who is actually buying in the area, what they can afford, how fast competing stock is selling, and what return the project can realistically produce.',
    ],
    features: [
      ['chart', 'Market demand analysis', 'Buyer and tenant demand by location, ticket size and property type, so the product matches the market.'],
      ['map', 'Location intelligence', 'Map-based view of infrastructure, amenities, upcoming developments and price movement around your site.'],
      ['target', 'Competitor mapping', 'Who else is selling nearby, at what price, with what payment plans, and how quickly their inventory is moving.'],
      ['coins', 'Pricing & ROI projections', 'Pricing scenarios, absorption estimates and projected returns to support launch and financing decisions.'],
      ['shield', 'Risk assessment', 'Regulatory, market and execution risks flagged early, with what to watch for at each project stage.'],
      ['layers', 'Investor-ready reports', 'Clear, customised reports you can take to partners, lenders and your board.'],
    ],
    steps: [
      ['Project brief', 'We understand your site, target segment, budget and timeline.'],
      ['Data collection', 'DataState.ai pulls market, pricing and location data, backed by on-ground research.'],
      ['Analysis & modelling', 'Demand, pricing, absorption and ROI scenarios are modelled for your project.'],
      ['Report & walkthrough', 'You receive a customised report and a session with our team to discuss the findings.'],
    ],
    audience: ['Developers & builders', 'Land owners planning a project', 'Investment companies', 'Housing societies & authorities'],
    faqs: [
      ['What does a feasibility study include?', 'Typically market demand, competitor analysis, pricing and unit-mix recommendations, ROI projections and a risk assessment. Scope is tailored to your project and stage.'],
      ['How long does a study take?', 'It depends on the size of the project and the depth of research required. We confirm a timeline after the project brief.'],
      ['Can you analyse a site we have not purchased yet?', 'Yes. Pre-acquisition studies are one of the most useful times to run the numbers, before capital is committed.'],
      ['What is DataState.ai?', "DataState.ai is Landtrack.pk's data and analytics product that powers our market research and feasibility work."],
    ],
  },
  {
    slug: 'ai-marketing-and-sales',
    name: 'AI Marketing & Sales',
    short: 'AI Marketing & Sales',
    navLabel: 'AI Marketing & Sales',
    image: 'marketing-dash.webp',
    icon: 'megaphone',
    summary: 'Optimize your sales with tailored primary and secondary market campaigns.',
    externalCta: { label: 'See the sales system', href: SITE.links.marketing },
    heroTitle: 'Build a predictable real estate sales system',
    heroText:
      'Stop relying on random leads. We run AI-assisted campaigns for primary and secondary markets and connect them to a CRM pipeline your sales team can actually work.',
    problemTitle: "It's not an ads problem. It's a system problem.",
    problem: [
      'Campaigns are running, phones are ringing and the team is busy, yet the numbers at month-end don\'t add up. Leads come in from ads, portals and referrals, follow-ups break down, and nobody can see where deals are dying.',
      'More budget won\'t fix a broken sales engine. It only amplifies the chaos and the cost. We fix targeting, follow-up and CRM structure together.',
    ],
    features: [
      ['target', 'Precise buyer targeting', 'Campaigns built around real buyer segments: end users, investors and overseas Pakistanis, not broad audiences.'],
      ['megaphone', 'Primary & secondary campaigns', 'Launch campaigns for new projects and ongoing campaigns for resale and rental inventory.'],
      ['users', 'Lead qualification', 'Automated qualification so your sales team spends its time on serious buyers.'],
      ['layers', 'CRM pipeline setup', 'Every lead captured, assigned and tracked from first enquiry to booking.'],
      ['bot', 'Automated follow-up', 'WhatsApp, email and call reminders so no hot lead goes cold.'],
      ['chart', 'Performance dashboards', 'Cost per lead, conversion by source and pipeline value, visible in one place.'],
    ],
    steps: [
      ['Audit', 'We review your current campaigns, lead sources, follow-up process and CRM.'],
      ['System design', 'Targeting, funnel, CRM stages and automation are planned around your inventory.'],
      ['Launch', 'Campaigns go live, connected to your pipeline and sales team.'],
      ['Optimise', 'Weekly reporting and adjustments based on what is converting, not just what is clicking.'],
    ],
    audience: ['Developers launching projects', 'Brokerages & real estate agencies', 'Property managers', 'Builders with unsold inventory'],
    faqs: [
      ['Which platforms do you advertise on?', 'We plan channels around where your buyers are, commonly Meta (Facebook & Instagram), Google and property portals.'],
      ['Do you work with our existing CRM?', 'Yes. We can work with the CRM you already use or help you set one up if you don\'t have one.'],
      ['Do you handle overseas Pakistani buyers?', 'Yes. Campaigns can target overseas Pakistanis in the GCC and beyond, alongside local buyers.'],
      ['What do you need from us to start?', 'Project or inventory details, your sales process, and access to current ad accounts and CRM if you have them.'],
    ],
  },
  {
    slug: 'ai-powered-realtor-bot',
    name: 'AI-Powered Realtor Bot',
    short: 'Realtor Bot',
    navLabel: 'AI-Powered Realtor Bot',
    image: 'chatbot.webp',
    icon: 'bot',
    summary: 'Seamless interactions with voice commands, appointment scheduling, and automated customer support.',
    externalCta: { label: 'Explore RealtorBot', href: SITE.links.chatbot },
    heroTitle: 'An AI sales assistant that answers every enquiry, day or night',
    heroText:
      'RealtorBot responds to buyers instantly on WhatsApp and your website, shares project details, qualifies leads and books site visits, then hands warm prospects to your sales team.',
    problemTitle: 'Buyers move on when nobody replies',
    problem: [
      'Most property enquiries arrive in the evening or on weekends, when sales teams are offline. By the time someone calls back, the buyer has spoken to three other developers.',
      'RealtorBot handles the first conversation instantly and consistently, so your team starts every call with a qualified, interested buyer.',
    ],
    features: [
      ['bot', '24/7 instant replies', 'Answers questions about price, location, payment plans and availability at any hour.'],
      ['mic', 'Voice commands', 'Buyers can send voice notes and get answers, the way people already use WhatsApp in Pakistan.'],
      ['calendar', 'Appointment scheduling', 'Books site visits and sales meetings directly, with confirmations sent to the buyer.'],
      ['users', 'Lead qualification', 'Captures budget, timeline and preferences before handing the lead to your team.'],
      ['layers', 'CRM hand-off', 'Conversations and lead details flow into your CRM so nothing is lost.'],
      ['globe', 'Multilingual', 'Supports English and Urdu conversations for local and overseas buyers.'],
    ],
    steps: [
      ['Knowledge setup', 'We load your projects, inventory, pricing and FAQs into the bot.'],
      ['Channel connection', 'RealtorBot is connected to your WhatsApp number and website.'],
      ['Test & tune', 'Conversations are tested with your team and refined before go-live.'],
      ['Go live & improve', 'We monitor conversations and keep improving answers as your inventory changes.'],
    ],
    audience: ['Developers with active launches', 'Brokerages handling high lead volume', 'Property portals', 'Rental & property managers'],
    faqs: [
      ['Does RealtorBot work on WhatsApp?', 'Yes. WhatsApp is the primary channel, and it can also be added to your website.'],
      ['Can the bot book site visits?', 'Yes. It schedules appointments and shares the visit details with the buyer and your team.'],
      ['What happens when a buyer wants to talk to a person?', 'The conversation is handed to your sales team with the full chat history and lead details.'],
      ['Can we update prices and inventory ourselves?', 'Yes. Project information can be updated as your inventory and pricing change.'],
    ],
  },
  {
    slug: 'ar-vr-property-showcases',
    name: 'AR/VR Property Showcases',
    short: 'AR/VR Showcases',
    navLabel: 'AR/VR Property Showcases',
    image: 'vr-img.webp',
    icon: 'vr',
    summary: 'Integration with existing marketing channels for a seamless user experience.',
    heroTitle: 'Let buyers walk through the property before it is built',
    heroText:
      'Immersive AR/VR experiences, 3D walkthroughs and virtual tours that help buyers understand off-plan projects, wherever they are.',
    problemTitle: 'Off-plan is hard to sell from a brochure',
    problem: [
      'Floor plans and renders ask buyers to imagine too much. Overseas buyers can\'t visit the site at all, and local buyers still struggle to picture layouts, views and finishes.',
      'Immersive showcases close that gap, and they plug into the channels you already use: your website, sales centre, social media and campaigns.',
    ],
    features: [
      ['vr', 'Virtual reality tours', 'Walk-throughs of apartments, villas and amenities for sales centres and events.'],
      ['cube', '3D walkthroughs', 'Interactive 3D models buyers can explore on mobile or desktop.'],
      ['globe', 'Remote viewing', 'Overseas buyers can explore the project without travelling to Pakistan.'],
      ['layers', 'Channel integration', 'Embed experiences in your website, campaigns and social channels for a seamless experience.'],
      ['target', 'Sales centre experiences', 'VR stations and interactive screens that make your sales centre memorable.'],
      ['chart', 'Engagement insights', 'See which units and features buyers spend the most time exploring.'],
    ],
    steps: [
      ['Brief & assets', 'We gather architectural drawings, renders and your sales goals.'],
      ['Design & build', 'Our team produces the 3D, VR or AR experience.'],
      ['Integrate', 'The experience is connected to your website, campaigns and sales centre.'],
      ['Launch', 'Your sales team is trained to use the showcase with buyers.'],
    ],
    audience: ['Developers selling off-plan', 'Sales centres & exhibitions', 'Overseas sales teams', 'Architects & designers'],
    faqs: [
      ['Do buyers need a VR headset?', 'No. Most experiences also run in a normal browser or on a phone. Headsets are used at sales centres and events.'],
      ['Can you build from architectural drawings only?', 'Yes. We can work from drawings, existing renders or 3D files.'],
      ['Will it work on our website?', 'Yes. Experiences can be embedded in your website and shared through campaigns.'],
    ],
  },
  {
    slug: 'legal-expertise',
    name: 'Legal Expertise for Smooth Transactions',
    short: 'Legal Expertise',
    navLabel: 'Legal Expertise',
    poweredBy: { name: 'Lawtrack', logo: 'lawtrack-logo.webp', href: SITE.links.lawtrack },
    image: 'lawtrack-dashboard.webp',
    icon: 'scale',
    summary: 'Expert negotiation and dispute resolution services to protect your interests.',
    externalCta: { label: 'Explore Lawtrack', href: SITE.links.lawtrack },
    heroTitle: 'Property transactions without the legal surprises',
    heroText:
      'Through Lawtrack, Landtrack.pk connects you with real estate lawyers for due diligence, documentation, negotiation and dispute resolution.',
    problemTitle: 'In real estate, the paperwork is the asset',
    problem: [
      'Unclear titles, incomplete approvals and badly drafted agreements are among the most common reasons property deals go wrong in Pakistan, and they are expensive to fix after the money has moved.',
      'Legal checks at the right time protect buyers, sellers and developers alike.',
    ],
    features: [
      ['shield', 'Title & due diligence', 'Verification of ownership, approvals and records before you commit.'],
      ['file', 'Documentation', 'Sale agreements, booking forms, JV agreements and transfer paperwork.'],
      ['handshake', 'Negotiation', 'Expert support when negotiating terms with buyers, sellers or partners.'],
      ['scale', 'Dispute resolution', 'Representation and advice to resolve property disputes and protect your interests.'],
      ['building', 'Developer compliance', 'Guidance on approvals and regulatory requirements for projects.'],
      ['users', 'Overseas buyer support', 'Legal assistance for overseas Pakistanis buying or managing property remotely.'],
    ],
    steps: [
      ['Consultation', 'Tell us about the property, transaction or dispute.'],
      ['Lawyer matching', 'Lawtrack connects you with a lawyer experienced in your matter.'],
      ['Review & action', 'Documents are reviewed and the required legal work is carried out.'],
      ['Closure', 'Your transaction is completed or dispute resolved, with clear records.'],
    ],
    audience: ['Home buyers & sellers', 'Developers & builders', 'Investors', 'Overseas Pakistanis'],
    faqs: [
      ['What is Lawtrack?', 'Lawtrack is a legal services platform that connects clients with lawyers. Landtrack.pk uses it to provide real estate legal support.'],
      ['When should I get a legal check?', 'Before you pay a token or sign any agreement. Due diligence is cheapest before money changes hands.'],
      ['Can you help with an existing dispute?', 'Yes. Share the details and we will connect you with a lawyer who handles similar matters.'],
    ],
  },
  {
    slug: 'tech-zone-consultation',
    name: 'Tech Zone Consultation for Future-Proof Development',
    short: 'Tech Zone Consultation',
    navLabel: 'Tech Zone Consultation',
    image: 'stza-img.webp',
    icon: 'chip',
    summary: 'Solutions for smart infrastructure and IoT integration to enhance property value.',
    externalCta: { label: 'Explore More', href: SITE.links.stza },
    heroTitle: 'Plan projects for the way people will live and work next',
    heroText:
      'Consultation on technology zones, smart infrastructure and IoT integration, helping developers build projects that hold their value for decades.',
    problemTitle: 'Buildings designed today must work in 2040',
    problem: [
      'Tenants and buyers increasingly expect connectivity, security, energy efficiency and smart building management. Retrofitting these later costs far more than planning for them now.',
      'We help developers plan technology into the project from the start, including for technology parks and tech zone developments.',
    ],
    features: [
      ['chip', 'Smart infrastructure', 'Connectivity, building management and security systems planned from day one.'],
      ['wifi', 'IoT integration', 'Sensors and connected systems for energy, access, parking and maintenance.'],
      ['building', 'Tech zone planning', 'Guidance for technology parks and tech zone projects, from concept to tenant mix.'],
      ['leaf', 'Sustainability', 'Energy and water efficiency measures that lower running costs and add value.'],
      ['coins', 'Value enhancement', 'Technology choices tied to rent, sale price and long-term asset value.'],
      ['handshake', 'Partner network', 'Access to technology providers, operators and ecosystem partners.'],
    ],
    steps: [
      ['Discovery', 'We assess your site, vision, target occupiers and budget.'],
      ['Technology roadmap', 'A plan for infrastructure, systems and phasing.'],
      ['Partner selection', 'Introductions to the right technology providers and operators.'],
      ['Implementation support', 'Ongoing advice as the project is designed and delivered.'],
    ],
    audience: ['Developers of commercial & mixed-use projects', 'Technology park developers', 'Housing authorities', 'Corporate occupiers'],
    faqs: [
      ['Is this only for large projects?', 'No. Smart infrastructure planning helps projects of any size; the scope scales with the development.'],
      ['Do you supply the technology?', 'We advise and connect you with suitable providers from our partner network.'],
      ['When should we involve you?', 'As early as possible, ideally at master-planning or design stage.'],
    ],
  },
  {
    slug: 'reit-investment-advisory',
    name: 'REIT Investment Advisory',
    short: 'REIT Advisory',
    navLabel: 'REIT Investment Advisory',
    image: 'reit-img.webp',
    icon: 'coins',
    summary: 'Connections with a network of potential investors and financial institutions.',
    externalCta: { label: 'Explore More', href: SITE.links.reit },
    heroTitle: 'Unlock institutional funding for your real estate',
    heroText:
      'Advisory for developers and asset owners exploring Real Estate Investment Trusts (REITs), with connections to investors and financial institutions.',
    problemTitle: 'Good projects still struggle to raise capital',
    problem: [
      'Many developers rely on buyer instalments to fund construction. When sales slow, so does the project. REITs offer another route: institutional capital, in a regulated structure.',
      'Understanding whether a REIT fits your asset, and preparing for one, takes specialist guidance. Every investment carries risk, and the structure has to suit the project.',
    ],
    features: [
      ['coins', 'REIT suitability assessment', 'Whether your project or asset is a fit for a REIT structure, and what it would take.'],
      ['file', 'Investor readiness', 'Documentation, financial information and reporting prepared to institutional standards.'],
      ['handshake', 'Investor & institution network', 'Introductions to potential investors, REIT management companies and financial institutions.'],
      ['chart', 'Financial modelling', 'Cash flow, yield and valuation analysis to support funding discussions.'],
      ['shield', 'Regulatory guidance', 'An overview of the regulatory process and the parties involved.'],
      ['globe', 'Overseas capital', 'Connections to investors in the GCC and other markets.'],
    ],
    steps: [
      ['Initial assessment', 'We review your asset or project and funding goals.'],
      ['Readiness plan', 'Gaps in documentation, structure and financials are identified.'],
      ['Introductions', 'We connect you with suitable investors and institutions.'],
      ['Ongoing support', 'Advisory support through discussions and due diligence.'],
    ],
    audience: ['Developers seeking construction finance', 'Owners of income-generating assets', 'Investment companies', 'Institutional investors'],
    faqs: [
      ['What is a REIT?', 'A Real Estate Investment Trust pools investor capital to own or develop real estate, under a regulated structure. Read our REIT guide on the blog for more detail.'],
      ['Does every project qualify?', 'No. Suitability depends on the asset, its documentation, scale and the structure. An assessment is the first step.'],
      ['Do you guarantee funding?', 'No. We advise and make introductions. Investment decisions rest with investors and institutions after their own due diligence.'],
    ],
  },
];

// The four highlight tiles under the home hero
export const TILES = [
  { title: 'AI Data-Driven Insights', text: 'AI-powered insights for market trends, ROI projections, and risk assessments.', img: 'dashboard-bro-2.webp', bg: 'card-consultancy.webp', href: 'services/data-analytics-feasibility-studies.html' },
  { title: 'AI Marketing & Sales', text: 'Optimize your sales with tailored primary and secondary market campaigns.', img: 'consulting-rafiki-3.webp', bg: 'card-event.webp', href: 'services/ai-marketing-and-sales.html' },
  { title: 'Conferences', text: 'Annual Property Technology conference, connecting innovators and industry leaders.', img: 'conference-amico.webp', bg: 'card-training.webp', href: SITE.links.convention },
  { title: 'PropTech Exports Training', text: 'Certified & Placement guaranteed trainings to stay ahead in the Real Estate Tech industry.', img: 'college-project-cuate.webp', bg: 'card-data.webp', href: 'contact.html' },
];

export const UNIQUE = [
  { title: 'On-ground Experience', text: 'With 6+ years in real estate and PropTech, we connect stakeholders and help navigate market trends and innovations.', img: 'experience.webp' },
  { title: 'Data-Driven Approach', text: 'We leverage data analytics, AI, and immersive tech like AR/VR, enabling informed, faster, and smarter decisions.', img: 'data.webp' },
  { title: 'Industry Network', text: 'Through our PropTech Club, we connect industry leaders, fostering collaboration and innovation for growth.', img: 'network.webp' },
  { title: 'Annual PropTech Convention', text: 'Our annual PropTech Convention gathers 1,000+ leaders, driving collaboration and showcasing the latest PropTech innovations.', img: 'card-data.webp' },
  { title: 'Award-winning Products', text: 'Landtrack.pk is recognized by the HBL P@SHA ICT Awards in Big Data Category, underscoring our excellence in data-driven solutions.', img: 'awards.webp' },
];

export const STATS = [
  ['7,000+', 'Attendees'],
  ['335+', 'Speakers'],
  ['95', 'Sponsors'],
  ['137+', 'Exhibitors'],
  ['50+', 'B2B Meetings'],
];

export const TESTIMONIALS = [
  { name: 'Arshad Awan', role: 'CEO Homy Properties', img: 'arshad-mehmood-awan-ceo-homy-properties-e1709548790944.webp', quote: 'I enjoyed this a lot, hearing about the PropTech revolution. Thanks to Landtrack.pk for raising our hopes for continued success.', video: 'https://youtu.be/YBOAMcrz2qM' },
  { name: 'Raheel Rinch', role: 'MD Aman Builders & Developers', img: 'raheel-rinch.png', quote: 'Kudos to the organizers, Landtrack.pk and Ecommerce gateway! This was a much needed event to revitalize Pakistan’s real estate sector.', video: 'https://youtu.be/ScRM8XyIDYk' },
  { name: 'Fayyaz Ilyas', role: 'Director Falaknaz Group', img: 'max_9444.webp', quote: 'The entire Landtrack team deserves our gratitude for their efforts. Thanks to everyone for creating such a great event.', video: 'https://youtu.be/XBckJ0r9X8k' },
  { name: 'Amanullah Panjwani', role: 'CEO PIBSAT', img: 'amanullah-panjwani-ceo-pibsat-1-e1708762567816.webp', quote: 'I have been teaching real estate for 35 years, but I still learned a lot from this event.', video: 'https://youtu.be/97Hmyubl3-U' },
];

export const ACHIEVEMENTS = [
  ['nic-logo.webp', 'National Incubation Center Karachi'],
  ['founder-inst-logo.webp', 'Founder Institute'],
  ['insead-logo.webp', 'INSEAD'],
  ['pasha-logo.webp', 'HBL P@SHA ICT Awards'],
];

export const CLIENTS = [
  'arif-habib', 'stza', 'falaknaz', 'star', 'sbp', 'aman-builders', 'abad', 'ruda', 'knight-frank', 'lums', 'gda',
  'dha-bahawalpur', 'dha-multan', 'defclarea', 'akra', 'nic', 'nic-hyd', 'nic-isb', 'talat-estate', 'tpl-reit', 'biz',
  'memon-news', 'memon-tv', 'apmf', 'akc', 'aj', 'asani', 'fortify', 'creative-3d', 'ontime', 'rosh', 'country',
  'cloud-9', 'e-property', 'geida', 'homy', 'green-goodwill', 'linkers', 'urban-colab', 'startuo', 'shirakat', 'unison',
  'zulekha-builders', 'pw', 'rida-oman',
];
