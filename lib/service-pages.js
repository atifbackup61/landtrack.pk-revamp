// The ten digital service pages (Influencer Marketing was added later, see its note). Copy is word for word from
// "LandTrack_Service_Pages_Content_v2.pdf" (six pages) and
// "LandTrack_New_Service_Pages_Combined.pdf" (Content Marketing, CRM Management,
// WhatsApp Automation), both dated 22 December 2026.
//
// How the copy is stored:
// - `blocks` is the page body. Each block is one H2 with its content.
// - Content items: a string is a paragraph; { h3 } is a sub-heading; { ul: [...] } is a
//   bullet list; { table: [[header row], [row], ...] } is a table.
// - Links inside text are written as [anchor text](/path/). "#contact" scrolls to the
//   contact form at the bottom of the same page.

export const SERVICE_PAGES = [
  // ---------------------------------------------------------------- Digital Marketing
  {
    slug: 'digital-marketing',
    name: 'Digital Marketing',
    serviceType: 'Digital Marketing',
    title: 'Digital Marketing Agency for Real Estate | LandTrack.pk',
    description:
      'LandTrack.pk is a digital marketing agency in Karachi for developers and brokers. We plan, create and run campaigns that bring in property buyers.',
    h1: 'Digital marketing agency for real estate',
    intro:
      "LandTrack.pk is a digital marketing agency in Karachi for builders, developers and brokerages. We plan the campaign, make the content, run the ads and pass checked enquiries to your sales team. We have worked in Pakistan's property sector since 2018, so you won't have to explain balloting or balloon payments to us.",
    cta: 'Plan your campaign',
    help: 'Digital marketing or social media',
    img: 'project-marketing.webp',
    alt: 'Digital marketing plan for a housing project in Karachi',
    blocks: [
      {
        h2: 'What our digital marketing services include',
        content: [
          {
            ul: [
              'Project videos, posts and replies through [social media marketing](/services/social-media-marketing/)',
              'Search, Facebook, Instagram and LinkedIn campaigns through [ads management](/services/ads-management/)',
              'A project page or company site from our [website development](/services/website-development/) team',
              '[SEO services](/services/seo-aeo-geo/) for buyers who search by area, price or project name',
              'A [WhatsApp CRM](/services/whatsapp-automation/) that records each enquiry and shows who followed up',
              'Buyer and agent apps from our [mobile app](/services/app-development/) team, once you have customers to serve',
            ],
          },
          'You can take one of these or all of them. A brokerage with steady walk-in business may only need better ads. A new housing project usually needs the full set.',
        ],
      },
      {
        h2: 'Three things to settle before you launch',
        content: [
          { h3: 'Approvals' },
          'Before you advertise a project in Karachi, you need a sale and advertisement NOC. It comes from the Sindh Building Control Authority (SBCA). Buyers have learned to ask for it. We ask for your approval documents at the start and show the details in your marketing. If the paperwork still needs a lawyer, our sister brand [LawTrack](https://lawtrack.pk) can connect you with one.',
          { h3: 'The payment plan' },
          'Most buyers want the down payment and the monthly instalment before anything else. If you hide them, your agents will spend the day repeating the same two numbers on the phone, so we put them in the ad, on the page and in the first WhatsApp reply.',
          { h3: 'Who picks up the phone' },
          'A launch weekend can bring in more calls than your office can handle. Decide who answers, who covers the evening and what happens to missed calls. Write it down before the ads go live, because a buyer who waits until Monday has often booked elsewhere. Our chatbot, [TalkTrack](/products/ai-chatbot/), can take the first questions when nobody is free.',
        ],
      },
      {
        h2: 'How a project launch runs',
        content: [
          {
            table: [
              ['Stage', 'What we do'],
              ['Market check', 'Compare nearby projects, their prices and what buyers in the area can afford'],
              ['Material', 'Shoot the site, prepare 3D views and [write the page, brochure and ads](/services/content-marketing/)'],
              ['Soft launch', 'Run small ads first, listen to the calls and fix what confuses people'],
              ['Main launch', 'Raise the budget on the ads that brought in site visits'],
              ['Last units', 'Change the message for buyers who want a ready or nearly ready home'],
            ],
          },
        ],
      },
      {
        h2: 'Local buyers and overseas buyers',
        content: [
          'A family in Gulshan can visit the site on Sunday. Someone in Riyadh or Birmingham can\'t, so they judge you on video, documents and how quickly you reply. That is why we run the two groups as separate campaigns, with their own budget and calling hours.',
          'For overseas Pakistanis we film longer walkthroughs and show the construction as it stands today. We also offer a video call with your sales manager. Keeping the figures apart also shows you which group is booking.',
        ],
      },
      {
        h2: 'What we report',
        content: [
          'Every report shows the number of enquiries, how many had the right budget, how many visited the site and how many booked. We split these figures by source. If Instagram fills your inbox but Google brings the bookings, you will see it and can move the money.',
          'This only works when your sales team [marks each lead in the CRM](/services/crm-management/). We help them set that up in the first weeks, because a report that stops at "leads received" won\'t tell you what to change.',
        ],
      },
    ],
    faqs: [
      ['What does a digital marketing agency do?', 'It finds people who may want your product and brings them to you through ads, posts, a website and search. Our job ends when a checked enquiry reaches your sales team.'],
      ['How much do digital marketing agencies charge in Pakistan?', "There are two parts: the agency's fee, and the ad budget that goes to Google or Meta. Our fee depends on the services you take, how much filming is needed and how many projects we sell at once. We put both figures in writing before any work starts."],
      ['How soon will digital marketing bring property leads?', "Ads can bring calls within days of going live, while SEO takes months. Most projects start with ads and build the search side alongside. We can't promise bookings, because price, location and your sales team decide those."],
      ['Do you only offer digital marketing for real estate companies?', 'Real estate is our main industry. We also work with related businesses, including architects, contractors and building material suppliers.'],
    ],
    closing: {
      h2: 'Tell us about your project',
      text: 'Send us the location, the number of units left and the payment plan. We will tell you where we would start and what we would leave for later. [Contact our team](#contact) or call +92 323 2675312.',
    },
  },

  // ---------------------------------------------------------------- Social Media Marketing
  {
    slug: 'social-media-marketing',
    name: 'Social Media Marketing',
    serviceType: 'Social Media Marketing',
    title: 'Social Media Marketing Agency in Pakistan | LandTrack.pk',
    description:
      'Social media marketing for real estate in Pakistan. LandTrack.pk plans posts, makes project videos and answers buyers on Facebook, Instagram and LinkedIn.',
    h1: 'Social media marketing agency for real estate',
    intro:
      'Before a buyer calls you, they open your Facebook page, check when you last posted and read what people wrote in the comments. LandTrack.pk is a social media marketing agency in Pakistan. We look after those pages for developers and brokers, so that what a buyer finds there helps the sale.',
    cta: 'Get a social media plan',
    help: 'Digital marketing or social media',
    img: 'proptech-banner.webp',
    alt: "Construction update video being filmed for a project's social media page",
    blocks: [
      {
        h2: 'What property buyers check on your page',
        content: [
          {
            ul: [
              'Whether construction has moved since last month',
              'The approval or NOC number, and the office address',
              'How the company answers an unhappy customer',
              'Real photos of the site next to the 3D views',
            ],
          },
          "Many project pages show only 3D views and festival greetings. A two-minute phone video from the fifth floor, with the date in the caption, often answers more of a buyer's doubts.",
        ],
      },
      {
        h2: 'What we post at each stage',
        content: [
          {
            table: [
              ['Project stage', 'Content that helps'],
              ['Before launch', 'Location videos, nearby roads and schools, the team behind the project'],
              ['Launch', 'Payment plan explained on camera, unit tours, event coverage'],
              ['Construction', 'Monthly progress from the same spot, so the change is easy to see'],
              ['Near possession', 'Finished flats, handover days, answers about utilities and transfer'],
            ],
          },
          'Brokers need something different. For them we make [short area guides, price explainers](/services/content-marketing/) and videos of single listings. The agent can speak on camera if they are comfortable with it.',
        ],
      },
      {
        h2: 'What our social media management services cover',
        content: [
          'We write a monthly plan and send it to you for approval, then we film, edit, design and publish. Each month begins with a short call about which units you need to sell, because the posts should follow your stock. If the two-bed flats are sold out, there is no reason to keep advertising them.',
          "We also answer comments and messages. Price questions get a proper answer or a [WhatsApp link](/services/whatsapp-automation/). Serious enquiries go [into your CRM](/services/crm-management/) with the buyer's name, budget and the post they came from. Complaints are passed to you the same day, with a suggested reply. Deleting them usually makes things worse, since the buyer will post again somewhere you can't answer.",
        ],
      },
      {
        h2: 'Which platforms you need',
        content: [
          'Facebook and Instagram suit most housing projects, and families often share a Facebook post in their WhatsApp groups. YouTube is good for long walkthroughs that overseas buyers watch before a call. TikTok can bring a lot of views for low-cost plots, though you will need to filter the enquiries. LinkedIn is useful for office space, REITs and finding investors.',
          'Start with two platforms and keep them active. Five half-empty pages make a company look closed.',
        ],
      },
      {
        h2: 'Urdu, Roman Urdu or English?',
        content: [
          'It depends on who is buying. For a plot scheme, Urdu voiceovers and Roman Urdu captions tend to feel natural. For offices or high-end apartments, English usually fits better. We can test two versions of the same post and keep the one that brings better enquiries.',
        ],
      },
      {
        h2: 'Posts and paid ads',
        content: [
          'Regular posts mostly reach people who already know you, so you need a budget to reach new buyers. We usually watch which posts do well by themselves, then put money behind those through our [Meta and Google ads management](/services/ads-management/). If you want the plan, content and ads handled together, see our [digital marketing services](/services/digital-marketing/).',
        ],
      },
      {
        h2: 'What a social media marketing package should include',
        content: [
          'Packages in Pakistan are often sold by the number of posts. Before you compare prices, ask these questions:',
          {
            ul: [
              'Who visits the site to film, and how often?',
              'Does someone reply to messages in the evening and on Sunday?',
              'Is the ad budget separate from the fee?',
              "Do the page and the ad account stay in your company's name?",
              'Does the report show enquiries, or only likes?',
            ],
          },
          'Our quote answers each of these in writing.',
        ],
      },
    ],
    faqs: [
      ['What is social media marketing for real estate?', 'It means using pages such as Facebook and Instagram to show a project, answer buyers and bring in enquiries. Good pages also give people proof that the work on site is moving.'],
      ['How much do social media marketing packages cost in Pakistan?', 'The price depends on filming days, platforms and how many messages your pages receive, and the ad budget is separate. We list both in the quote, so you can compare it with other agencies.'],
      ['Do real estate companies need a website as well?', "Yes, if you are selling a project. A page can't hold floor plans, documents and a payment table in one place. A simple [project website](/services/website-development/) gives your posts somewhere to send people."],
      ['Does social media marketing help SEO?', "Links in posts don't directly raise your ranking. They do bring people who later search for your project by name, and [our SEO team](/services/seo-aeo-geo/) makes sure they find your site when they do."],
    ],
    closing: {
      h2: 'Send us your page',
      text: 'Share your page link and we will tell you what we would change first. [Send us a message](#contact) or call +92 323 2675312.',
    },
  },

  // ---------------------------------------------------------------- Website Development
  {
    slug: 'website-development',
    name: 'Website Development',
    serviceType: 'Website Development',
    title: 'Web Development Company for Real Estate | LandTrack.pk',
    description:
      'Need a website for your project or brokerage? LandTrack.pk designs and builds real estate websites in Pakistan, with enquiries sent to your CRM.',
    h1: 'Web development company for real estate',
    intro:
      "LandTrack.pk is a web development company in Pakistan for builders, developers and brokers. Your site has one main job: help a buyer check the project and get in touch. We design it around that, connect it to your CRM and hand it over in your company's name.",
    cta: 'Discuss your website',
    help: 'Website or mobile app',
    img: 'technology-in-real-estate-10.webp',
    alt: 'Project website with floor plans and payment plan on a phone',
    blocks: [
      {
        h2: 'Which kind of website do you need?',
        content: [
          {
            table: [
              ['Type', 'Good for'],
              ['Project page', 'One development, one payment plan, traffic coming from ads'],
              ['Company website', 'Developers with several projects who also want investors and partners to find them'],
              ['Listing website', 'Brokerages with many properties that change every week'],
              ['Agent page', 'A single consultant who wants something better than a Facebook profile'],
            ],
          },
          'If you are launching next month, begin with the project page. We can design it to fit into a larger company site later.',
        ],
      },
      {
        h2: 'What a project website should show',
        content: [
          {
            ul: [
              'Price range, down payment and monthly instalment',
              'Floor plans that open clearly on a phone',
              'Approval details, including the SBCA NOC number for Karachi projects',
              'A map pin and the real driving time to one or two known places',
              'The current state of construction, with a date',
              'A WhatsApp button and a form with no more than four fields',
            ],
          },
          'Buyers who can\'t find the price tend to leave and look at the next project. If your prices change often, we can show a "starting from" figure that your team updates from a simple screen. When a unit type sells out, mark it as sold.',
        ],
      },
      {
        h2: 'Enquiries that reach the right person',
        content: [
          'On many property sites the contact form sends an email that nobody opens. We connect forms, calls and WhatsApp clicks to [your CRM](/services/crm-management/), so each enquiry arrives with the unit type, the page and the ad it came from. The lead can go to the agent for that project straight away. If the enquiry arrives outside office hours, [TalkTrack](/products/ai-chatbot/) can reply and book a visit.',
        ],
      },
      {
        h2: 'Built for phones and for search',
        content: [
          'Your buyers will mostly open the site on mobile data. Large 3D views and videos are the usual reason a property site is slow, so we compress them and load them only when they are needed.',
          'Google and AI tools also need to read the page. Some modern websites show an empty page until a script has finished running, and search engines may miss the content. We avoid this by sending the text with the page itself. Each project and area gets its own address and title, which gives our [real estate SEO](/services/seo-aeo-geo/) work something to build on.',
        ],
      },
      {
        h2: 'How we work',
        content: [
          'First we collect your floor plans, photos, approval documents and payment plan, and because this step takes the longest, we give you a list on day one. Next you see the design for the main page. Once you approve it, we build the rest, test it on ordinary Android phones and go through the contact form with your sales team. After launch we stay available for changes and maintenance, such as a new payment plan or a fresh set of site photos.',
        ],
      },
      {
        h2: 'Other websites we build',
        content: ['We also build custom sites and online stores for companies that supply the property industry.'],
      },
      {
        h2: 'Who owns the website?',
        content: [
          "You do. The domain and hosting should be registered to your company, and somebody in your office should have the administrator password. Check this with any developer you hire. If a site is held in a freelancer's account, getting it back can take longer than building a new one.",
        ],
      },
    ],
    faqs: [
      ['How much does website development cost in Pakistan?', 'It depends mainly on the number of page types and custom features, while Urdu or Arabic versions, writing and photography add to the cost. Hosting and the domain are yearly costs, and we list them separately.'],
      ['How much does a one-page website cost?', 'A single project page costs far less than a listing website with search, filters and agent logins. Send us your floor plans and payment plan, and we will give you a price in writing.'],
      ['How long does website development take?', 'Most of the wait is for floor plans, photos and approvals, so a project page moves quickly if those are ready on day one. A listing website takes longer, because every filter and form has to be tested.'],
      ['Do real estate companies need an app or a website?', 'Start with the website, because buyers rarely install an app to look at one project. An app becomes useful after the sale, for instalments and updates. Our [app development](/services/app-development/) page explains when it makes sense.'],
      ['Will a new website bring buyers by itself?', 'Not at first. A new site needs traffic from [Google and Meta ads](/services/ads-management/) or your social pages while its search rankings grow.'],
    ],
    closing: {
      h2: 'Get a quote',
      text: 'Tell us how many projects you have and send a link to a site you like. [Ask for a website quote](#contact) or call +92 323 2675312.',
    },
  },

  // ---------------------------------------------------------------- App Development
  {
    slug: 'app-development',
    name: 'App Development',
    serviceType: 'Mobile App Development',
    title: 'Mobile App Development in Pakistan | LandTrack.pk',
    description:
      'LandTrack.pk offers mobile app development in Pakistan for real estate companies: Android and iOS apps for buyers, agents and project updates.',
    h1: 'Mobile app development in Pakistan for real estate',
    intro:
      'LandTrack.pk provides mobile app development in Pakistan for developers, housing societies and brokerages. We build Android and iOS apps for buyers, agents and residents. Before we quote, we ask whether you need an app at all.',
    cta: 'Discuss your app',
    help: 'Website or mobile app',
    img: 'mobile_app_image.webp',
    alt: 'Buyer checking an instalment schedule in a real estate app',
    blocks: [
      {
        h2: 'Do you need an app or a website?',
        content: [
          {
            table: [
              ['Your goal', 'Better choice'],
              ['Show a new project to people who have never heard of it', 'Website'],
              ['Collect enquiries from ads', 'Website or lead form'],
              ['Give 500 buyers their instalment dates and receipts', 'App'],
              ['Let agents see stock and leads during site visits', 'App'],
              ['Handle complaints and notices in a housing society', 'App'],
            ],
          },
          "People install an app when they will use it again and again. Someone comparing projects won't, so that first contact belongs on your [project website](/services/website-development/). Someone who has already paid a deposit has a reason to come back every month.",
        ],
      },
      {
        h2: 'Apps we build for property companies',
        content: [
          { h3: 'Buyer app' },
          'Your customer sees the unit, the payments made, the next due date and the latest construction photos. Reminders go out before each instalment, so your accounts office gets fewer calls asking how much is left.',
          { h3: 'Agent app' },
          "Agents check which units are available, hold one for a client and log a site visit from the car park. New leads appear on the phone with the buyer's budget. Managers can see who called whom without asking for a report. Two agents can't promise the same flat to two families.",
          { h3: 'Community app' },
          'Residents pay service charges, book the community hall, register guests and send complaints with a photo. The management office can see what is still open.',
        ],
      },
      {
        h2: 'What to decide before you hire a mobile app developer',
        content: [
          'Write down the three things a user must be able to do in the first version. Everything else can wait, because projects run late when a payment system, a chat feature and a marketplace are added in the second month.',
          'Then check your data. If your unit list is spread over four Excel files, it needs to be cleaned before any app can show it. We can do that with your team.',
        ],
      },
      {
        h2: 'Android, iOS or both?',
        content: [
          'Most phones in Pakistan run Android, so for local buyers that is the place to start. If many of your customers live in the UK, North America or the Gulf, you will need an iPhone version too. We can build both from shared code, which costs less than making two separate apps. A game or a camera-heavy app may still need separate versions, but property apps rarely do.',
        ],
      },
      {
        h2: 'How the work goes',
        content: [
          {
            ul: [
              'We agree on the screens and draw them, so you can click through the app before any code is written',
              'We build in short stages and send you a test version after each one',
              'A small group of your own staff uses it for real work before launch',
              "We publish it on Google Play and the App Store under your company's account",
              'We fix problems and update the app when Android or iOS changes',
            ],
          },
        ],
      },
      {
        h2: 'Getting people to install it',
        content: [
          'Hand out the QR code at booking, when the customer is already in your office, and print it on receipts and at the site gate. Our [digital marketing team](/services/digital-marketing/) can prepare the material, and your [social media pages](/services/social-media-marketing/) can show buyers how to use it.',
        ],
      },
    ],
    faqs: [
      ['How much does app development cost in Pakistan?', 'The biggest factors are the number of user types, online payments, and links to your CRM or accounting software. An app that only shows information is much cheaper than one that takes money. Hosting, store accounts and maintenance come on top, so ask every company to quote these separately. To keep the first bill down, launch with the buyer app alone.'],
      ['How long does it take to develop an app?', 'It depends on the features and on how quickly you approve each stage. We give you a schedule once the screens are agreed.'],
      ['Can I build my own app for free?', 'You can make a simple test version with a free tool, and it is a good way to try an idea. An app that holds customer payments and records needs proper security, support and testing.'],
      ['Who owns the app after it is built?', 'The code, the store accounts and the customer information should belong to you, so ask for this in the contract, whichever company you choose.'],
      ['Can a real estate app connect to our CRM?', 'Yes, if your CRM allows other software to connect to it, and we check this first because it affects the price.'],
    ],
    closing: {
      h2: 'Describe your idea',
      text: 'Tell us who will use the app and what they need to do in it. If a cheaper option would work, we will say so. [Talk to our app team](#contact) or call +92 323 2675312.',
    },
  },

  // ---------------------------------------------------------------- SEO, AEO and GEO
  {
    slug: 'seo-aeo-geo',
    name: 'SEO, AEO and GEO',
    serviceType: 'Search Engine Optimization',
    title: 'SEO Services in Pakistan with AEO & GEO | LandTrack.pk',
    description:
      'SEO services in Pakistan for developers and brokers. LandTrack.pk helps buyers find your projects on Google, in AI Overviews and in ChatGPT answers.',
    h1: 'SEO services in Pakistan for real estate',
    intro:
      'LandTrack.pk offers SEO services in Pakistan for developers, builders and brokerages. We help buyers find your project when they search on Google, read an AI Overview or ask ChatGPT about an area. Our office is in Karachi, and real estate is the industry we understand best.',
    cta: 'Ask for an SEO review',
    help: 'SEO, AEO and GEO',
    img: 'data-dashboard.webp',
    alt: 'Google search results for a housing project in Karachi',
    blocks: [
      {
        h2: 'SEO, AEO and GEO in plain words',
        content: [
          {
            table: [
              ['Term', 'What it means for you'],
              ['SEO', 'Your pages appear when someone searches on Google'],
              ['AEO (answer engine optimization)', 'Your page is used for the short answer shown above the results'],
              ['GEO (generative engine optimization)', 'AI tools such as ChatGPT or Gemini mention your company in their reply'],
            ],
          },
          "You don't need three separate projects, because Google says its AI features rely on the same basics as normal search. Those basics are readable pages, useful information and a website people trust. Be careful with anyone selling GEO as a secret formula.",
        ],
      },
      {
        h2: 'What property buyers type into Google',
        content: [
          'Zameen and other large portals are hard to beat for broad searches such as "flats for sale in Karachi". You have a better chance with searches like these:',
          {
            ul: [
              'Your project\'s name with "price", "payment plan" or "location"',
              'Your company name with "reviews" or "complaints"',
              'A small area with a need, such as "2 bed apartment near Malir Cantt"',
              'Questions, for example "how do I check an SBCA approval?"',
            ],
          },
          'The first group is the most urgent. If someone searches your project and finds only dealers and old forum posts, other people are quoting your prices.',
        ],
      },
      {
        h2: 'What our SEO services include',
        content: [
          { h3: 'Technical fixes' },
          'We check whether Google can open and read your pages, how fast they load on a phone and whether old project pages lead nowhere. If the site itself is the problem, our [web development team](/services/website-development/) can repair or rebuild it.',
          { h3: 'Project and area pages' },
          'Each project needs its own page with prices, plans, approvals and a date showing when it was last updated. [Area pages](/services/content-marketing/) explain roads, schools, utilities and typical prices. We write them with your sales team, because they know what buyers ask.',
          { h3: 'Local SEO' },
          'Your Google Business Profile should show the right office, phone number and hours. Keep your site office details correct too, since a buyer who drives to a closed office may not come back. We also help you ask real customers for reviews and answer the bad ones politely.',
          { h3: 'Mentions on other websites' },
          "News coverage, trade bodies, architects and suppliers can all link to your site. These links help with Google, and artificial intelligence tools also draw on what others say about you. We don't buy bulk links, because they can get a website penalised.",
        ],
      },
      {
        h2: 'Getting mentioned in AI answers',
        content: [
          "AI tools repeat facts they can find and check. So we state the basics clearly on your pages. These include the developer's name, the project's location, the number of units, the approvals and the planned possession date. We keep the same information on your Google profile, your social pages and the property portals. When the details don't match, an AI answer may pick the wrong one.",
          'We also ask the main AI tools about your project from time to time and note what they get wrong. The answers change from day to day, so treat this as a rough check.',
        ],
      },
      {
        h2: 'What you see each month',
        content: [
          'We use your own Google Search Console account, which shows real searches and clicks. The report lists what we changed, which pages gained or lost visitors and how many enquiries came from search.',
        ],
      },
    ],
    faqs: [
      ['Are AEO and GEO the same?', 'They are closely related. AEO is about the short answer on a search page, while GEO is about being mentioned by an artificial intelligence tool. Clear facts on your website help with both.'],
      ['Is AEO better than SEO?', 'No. AEO depends on SEO, because an answer usually comes from a page that search engines already trust.'],
      ['How much does SEO cost in Pakistan?', 'The fee depends on the size of your site and how many pages need writing. For one project, a small plan is often enough: the project name, the payment plan page and your Google profile.'],
      ['How long does SEO take to show results?', 'Searches for your own project name can improve within weeks. Competitive terms usually take several months, and no honest agency can promise first place. If you have units to sell this quarter, run [Google Ads](/services/ads-management/) while the SEO work builds up.'],
      ['Do you offer local SEO services for brokers?', 'Yes. We focus on one or two areas and on the Google profile, where a small office can compete with bigger names. [Social media](/services/social-media-marketing/) can support this work, but it does not replace it.'],
    ],
    closing: {
      h2: 'See where you stand',
      text: 'Send us your website and your project names, and we will tell you what a buyer finds today. [Request an SEO review](#contact) or call +92 323 2675312.',
    },
  },

  // ---------------------------------------------------------------- Ads Management
  {
    slug: 'ads-management',
    name: 'Ads Management',
    serviceType: 'Online Advertising Management',
    title: 'Google Ads Agency for Real Estate | LandTrack.pk',
    description:
      'LandTrack.pk manages Google Ads, Meta Ads and LinkedIn Ads for property projects in Pakistan. You approve the budget and see what each lead costs.',
    h1: 'Google Ads agency for real estate, with Meta and LinkedIn',
    intro:
      'LandTrack.pk is a Google Ads agency for property businesses in Pakistan. We also run Meta Ads on Facebook and Instagram, and LinkedIn Ads for commercial projects. You approve the budget, the ad accounts stay in your name and we show you what each good lead cost.',
    cta: 'Start your ads',
    help: 'Google, Meta or LinkedIn ads',
    img: 'engine-dashboard.webp',
    alt: 'Google Ads results for a real estate campaign in Pakistan',
    blocks: [
      {
        h2: 'Which platform should you use?',
        content: [
          {
            table: [
              ['Platform', 'Use it when'],
              ['Google Ads', 'Buyers already search for your area, project or property type'],
              ['Meta Ads', 'You need to introduce a new project or show it on video'],
              ['LinkedIn Ads', 'You are selling offices, looking for investors or leasing to companies'],
            ],
          },
          'For most residential launches we begin with Meta to create interest and a small Google campaign for the project name. If you skip the second one, dealers can advertise on your name and collect buyers you paid to reach.',
        ],
      },
      {
        h2: 'Check these before you spend',
        content: [
          {
            ul: [
              'In Karachi, get the SBCA sale and advertisement NOC before the first ad goes live',
              'Put the payment plan on the page the ad opens',
              'Test the form and the WhatsApp number yourself',
              'Name the person who will call new leads, and a backup',
            ],
          },
          "If you don't have a suitable page, our [website development](/services/website-development/) team can build a single project page for the campaign.",
        ],
      },
      {
        h2: 'Why cheap leads can cost more',
        content: [
          'Say one campaign brings 100 leads at Rs 500 each and two of them visit the site. Another brings 40 leads at Rs 1,250 and eight visit. Both cost Rs 50,000. The first gave you visits at Rs 25,000 each, the second at Rs 6,250.',
          'That is why we ask two or three questions in the form, such as budget, area and when they plan to buy. You will get fewer names, but your agents will spend less time on people who tapped by accident.',
        ],
      },
      {
        h2: 'Google Ads for property',
        content: [
          "We choose searches that show someone is buying, then block the ones that waste money: rent, jobs, maps, and the names of schemes you don't sell. Each project gets its own campaign, so a popular one doesn't use up the budget of a slower one. Calls and [WhatsApp clicks](/services/whatsapp-automation/) are tracked along with forms.",
        ],
      },
      {
        h2: 'Meta Ads for property',
        content: [
          'Video usually explains a project better than a brochure image, so we prepare a few versions and compare the site visits each one produced. People who watched most of a video or opened the payment plan see a follow-up ad. Good regular posts from your [social media pages](/services/social-media-marketing/) can also be used as ads.',
        ],
      },
      {
        h2: 'LinkedIn Ads for commercial projects',
        content: [
          'Clicks cost more here, so we keep LinkedIn for offers where one deal pays for the campaign. You can choose people by job title, company size and industry. For example, a floor of offices could be shown to company owners and administration heads in Karachi.',
        ],
      },
      {
        h2: 'Reaching overseas Pakistanis',
        content: [
          'Ads for buyers abroad need their own campaign, budget and calling hours. There is also a rule many advertisers miss. Meta treats property ads as a special category. When they reach people in the United States, Canada and parts of Europe, it limits audience choices such as age. We set these campaigns up under that category, because ads that ignore it can be rejected.',
        ],
      },
      {
        h2: 'Budget, fee and account ownership',
        content: [
          'The ad budget is paid straight to Google, Meta or LinkedIn. Our management fee is separate and depends on the number of platforms, projects and ad designs. We suggest starting with a test budget.',
          'Your company should own the advertising account and its history, so you keep that information if you ever change agencies.',
        ],
      },
    ],
    faqs: [
      ['Are Google Ads worth it for real estate?', 'Yes, when people already search for your area, project or property type. If nobody knows the project yet, start with Meta Ads.'],
      ['Which is better for real estate, Google Ads or Facebook Ads?', 'Google reaches people who are looking now. Facebook reaches people who may be interested and shows them the project on video. Most launches need both, with more of the budget on the one that brings site visits.'],
      ['How much do Google Ads cost in Pakistan?', "You pay for each click, and the price changes with the area and the number of advertisers. Plan for enough clicks to bring in several dozen leads, or you won't be able to judge the result."],
      ['Are Google Ads better than SEO?', 'They are faster, but the calls stop when the budget stops, while SEO is slower and keeps working. Ads also show which searches lead to bookings, and our [SEO team](/services/seo-aeo-geo/) can write pages for those.'],
      ['Can you manage our other marketing too?', 'Yes. Our [digital marketing services](/services/digital-marketing/) cover the plan, content, ads and follow-up together.'],
    ],
    closing: {
      h2: 'Plan your first campaign',
      text: 'Tell us the project, the price range and what you spend now. [Ask for an ads plan](#contact) or call +92 323 2675312.',
    },
  },

  // ---------------------------------------------------------------- Content Marketing
  {
    slug: 'content-marketing',
    name: 'Content Marketing',
    serviceType: 'Content Marketing',
    title: 'Content Marketing Agency for Real Estate | LandTrack.pk',
    description:
      'LandTrack.pk is a content marketing agency in Karachi for developers and brokers. We write area guides, project pages and videos that answer property buyers.',
    h1: 'Content marketing agency for real estate',
    intro:
      'LandTrack.pk is a content marketing agency in Karachi for developers, builders and brokerages. We write and film the answers your buyers look for before they call you. You get material your sales team can send on WhatsApp the same day it goes on your website.',
    cta: 'Plan your content',
    help: 'Digital marketing or social media',
    img: 'technology-in-real-estate-12.webp',
    alt: 'Writer and sales manager planning content for a housing project in Karachi',
    blocks: [
      {
        h2: 'Start with the questions your agents hear',
        content: [
          'Ask any agent what buyers want to know. The list is short: the total price, the possession date, the approvals and what happens if an instalment is late. Most project websites answer only one or two of these.',
          'We sit with your sales team, write down the questions from their calls and chats, and check which ones people also type into Google. Those become the first ten or twelve pieces, so nobody has to guess what to write about.',
        ],
      },
      {
        h2: 'What our content marketing services include',
        content: [
          {
            ul: [
              'Area guides with roads, schools, utilities and typical prices',
              'Project pages, brochures and payment plan explainers',
              'Articles on transfer, taxes and documents, checked by someone who does this work',
              'Scripts and filming for site tours and short videos',
              'Emails and WhatsApp messages for people who have already asked',
            ],
          },
          'We write in English, Urdu or Roman Urdu. A plot scheme may need all three, while an office tower usually needs English.',
        ],
      },
      {
        h2: 'What to publish at each stage',
        content: [
          {
            table: [
              ['Where the buyer is', 'Content that helps'],
              ['Choosing an area', 'Area guides, travel times, price comparisons'],
              ['Comparing projects', 'Floor plans, payment plans, construction updates'],
              ['Checking the builder', 'Approval details, past projects, videos from the site'],
              ['Ready to book', 'List of documents, booking steps, who to call'],
              ['After booking', 'Progress updates, instalment dates, handover guide'],
            ],
          },
          "Many companies publish only for the second row. If a family is still choosing between Scheme 33 and Bahria Town Karachi, a floor plan won't help them yet.",
        ],
      },
      {
        h2: 'How content brings in leads',
        content: [
          'An article earns its place when a reader takes a next step. An area guide can link to your units in that area, while a payment plan explainer can offer the full price sheet on WhatsApp.',
          'We add a form or WhatsApp button that suits each page, and the enquiry goes to [your CRM](/services/crm-management/) with the page name attached. After a few months you can see which topics bring serious buyers, write more on those and stop the rest.',
        ],
      },
      {
        h2: 'Who checks the facts',
        content: [
          "Property content goes wrong easily, because prices and taxes change and a wrong line about approvals can cost you a buyer's trust. Each piece therefore has a named person on your side who approves it.",
          'We put a date on pages with prices or rules and keep a list of what needs a second look. When a figure changes, we update the old page so that two pages never say different things.',
        ],
      },
      {
        h2: 'Using AI for writing',
        content: [
          "We may use AI tools to sort research or make a first outline, but a person writes the final copy and checks it with your team. Ten quick articles that repeat other websites won't help a buyer, and Google may not show them.",
        ],
      },
      {
        h2: 'Getting the content seen',
        content: [
          'Our [SEO team](/services/seo-aeo-geo/) sets up each page so people can find it in search, and the same material is cut into short posts for [your social media](/services/social-media-marketing/). If one piece starts bringing enquiries, we can put a small budget behind it through [paid ads](/services/ads-management/).',
        ],
      },
      {
        h2: 'What you see each month',
        content: [
          'The report lists what we published and updated, how many people read it and how many enquiries came from each page. New articles often need a few months to show up in search, so we also count how often your agents share them.',
        ],
      },
    ],
    faqs: [
      ['What is content marketing in simple words?', 'It means helping people with useful information, so that they remember you and trust you when they are ready to buy.'],
      ['What is an example of content marketing?', "A builder in Karachi publishes a guide to the documents a flat buyer should check. Readers use it, some of them ask about the builder's own project, and agents send it to new leads."],
      ['What is the difference between content marketing and social media marketing?', 'Social media is one place to share content, and most posts are seen for a few days. Content marketing also covers your website, emails and brochures, which people can find for years.'],
      ['How much do content marketing services cost in Pakistan?', 'It depends on the number of pieces, the languages, and how much filming or expert checking they need. We give you a price in writing before we start.'],
      ['How do I start content marketing?', 'Write down the ten questions your buyers ask most and answer one of them properly. Put the answer on your website, then ask your agents to share it with new enquiries.'],
    ],
    closing: {
      h2: 'Tell us what buyers keep asking',
      text: 'Send us three questions your agents are tired of answering, and we will tell you which one to write about first. [Send your questions](#contact) or call +92 323 2675312.',
    },
  },

  // ---------------------------------------------------------------- Influencer Marketing
  // Not in the service page PDFs: written on 24 Dec 2026 for the new home page card.
  // Check the copy (especially the FAQs) with the team before going live.
  {
    slug: 'influencer-marketing',
    name: 'Influencer Marketing',
    serviceType: 'Influencer Marketing',
    title: 'Real Estate Influencer Marketing in Pakistan | LandTrack.pk',
    description:
      'Influencer marketing for real estate in Pakistan. LandTrack.pk finds the right creators, plans site visit videos and tracks every lead they bring.',
    h1: 'Real estate influencer marketing in Pakistan',
    intro:
      'LandTrack.pk runs influencer marketing for real estate developers and agencies in Pakistan. We find creators whose followers can actually buy in your project, plan what they film at your site and track every enquiry their posts bring in. You approve each script before it goes live.',
    cta: 'Plan an influencer campaign',
    help: 'Digital marketing or social media',
    img: 'services/influencer-marketing-photo.webp',
    alt: 'Smartphone on a tripod filming a building for a property video',
    blocks: [
      {
        h2: 'Why buyers listen to creators',
        content: [
          'Buyers see the same rendered tower in every ad. A local creator walking through the show apartment, standing on the balcony and asking the questions their followers would ask is a different kind of proof. People who follow a Karachi family vlogger often trust that person’s opinion of a neighbourhood more than a billboard.',
          'Influencer marketing works best alongside your ads. The creator’s video builds interest, [Meta and Google ads](/services/ads-management/) show it again to the people who watched, and your sales team takes it from there.',
        ],
      },
      {
        h2: 'Choosing the right creators',
        content: [
          'Follower count is the first number people look at and the least useful one. Before we put a creator on your shortlist, we check:',
          {
            ul: [
              'Where the audience lives: a creator whose followers are mostly in Lahore won’t sell plots in Karachi',
              'Who the audience is: age, signs of income and whether overseas Pakistanis follow them',
              'Real engagement: comments from people asking real questions, not chains of emojis',
              'Past brand work: how many paid posts they run and how those posts did',
              'Fit with your project: a luxury apartment and an instalment plot scheme need different voices',
            ],
          },
          'For most projects a mix works better than one big name: one or two well-known creators for reach, and several smaller local creators (micro-influencers) whose followers trust them more.',
        ],
      },
      {
        h2: 'Creators we work with',
        content: [
          {
            table: [
              ['Creator type', 'Good for'],
              ['Property and real estate creators', 'Explaining payment plans, approvals and location to serious buyers'],
              ['Lifestyle and family vloggers', 'Showing what living in the project feels like'],
              ['Local city and food creators', 'Introducing a new area to people who live nearby'],
              ['Overseas Pakistani creators', 'Reaching buyers in the Gulf, the UK and North America'],
              ['Finance and business creators', 'Investment projects and commercial units'],
            ],
          },
        ],
      },
      {
        h2: 'What our influencer marketing services include',
        content: [
          {
            ul: [
              'A shortlist of creators with their audience details and rates',
              'A brief for each creator: the key facts, what they should say and what they must not promise',
              'Site visit planning, filming days and permissions at the site',
              'Script and video approval by your team before anything is posted',
              'Paid partnership labels on every post, as Instagram, TikTok and YouTube require',
              'Tracking links and WhatsApp numbers, so each lead shows which creator sent it',
              'Reposting the best videos on [your social media](/services/social-media-marketing/) and in ads, with the creator’s permission',
            ],
          },
        ],
      },
      {
        h2: 'Keeping the facts right',
        content: [
          'A creator who says “guaranteed returns” or gives the wrong possession date can do real harm to your project. Every brief includes the approved prices, payment plan, approval status and handover date, with a list of claims the creator must not make. We check each video against that list before it goes live.',
          'The contract covers the fee, the number of posts, how long you can reuse the videos, the review process and what happens if a post has to be changed or removed.',
        ],
      },
      {
        h2: 'Tracking leads from influencers',
        content: [
          'Views and likes are easy to count, but they don’t sell units. Each creator gets their own link, landing page or WhatsApp number, so enquiries reach [your CRM](/services/crm-management/) with the creator’s name attached.',
          'After the campaign you can see which creator brought site visits and bookings, and which only brought views. The next campaign then goes to the creators who sold.',
        ],
      },
      {
        h2: 'What you see in the report',
        content: [
          'For each creator and each post: reach, views, link clicks, enquiries, site visits and the cost per enquiry. We also list what people asked in the comments, because those questions tell your sales team what buyers are worried about. The best questions often become [articles and videos](/services/content-marketing/) of their own.',
        ],
      },
    ],
    faqs: [
      ['What is influencer marketing in real estate?', 'It means paying creators people already follow to visit your project and show it to their audience. Their followers see the project through someone they trust, and the interested ones contact your sales team.'],
      ['Does influencer marketing work for property in Pakistan?', 'It works when the creator’s followers live in the right city and can afford the project, and when every enquiry is tracked. It works poorly when a company pays one big name and counts likes.'],
      ['How much does influencer marketing cost in Pakistan?', 'Creator fees vary widely with audience size, platform and the number of posts. We show each creator’s rate on the shortlist and give you the full campaign price in writing before anything is booked.'],
      ['Should we use big influencers or micro-influencers?', 'Usually both. A well-known creator gives reach quickly, and smaller local creators bring followers who trust their opinion and ask real questions.'],
      ['Who owns the videos after the campaign?', 'That depends on the contract. We agree usage rights with each creator in advance, so you know where and for how long you can reuse their videos in ads and on your website.'],
    ],
    closing: {
      h2: 'Find the right creators for your project',
      text: 'Tell us the project, the city and the buyers you want to reach, and we will send you a shortlist of creators who fit. [Ask for a shortlist](#contact) or call +92 323 2675312.',
    },
  },

  // ---------------------------------------------------------------- CRM Management
  {
    slug: 'crm-management',
    name: 'CRM Management',
    serviceType: 'CRM Management',
    title: 'Real Estate CRM in Pakistan: Bitrix24 & HubSpot | LandTrack',
    description:
      'Need a real estate CRM in Pakistan? LandTrack.pk sets up and manages Bitrix24 and HubSpot for developers and brokers, with lead routing and team training.',
    h1: 'Real estate CRM in Pakistan, set up and managed for you',
    intro:
      'LandTrack.pk sets up and manages Bitrix24 and HubSpot for developers and brokerages. If you want a real estate CRM in Pakistan that your agents will open every morning, the setup matters more than the brand, so we build it around the way your team sells.',
    cta: 'Book a CRM review',
    help: 'CRM and WhatsApp CRM',
    img: 'crm-inbox.webp',
    alt: 'Sales manager checking follow-ups in a real estate CRM',
    blocks: [
      {
        h2: 'Signs that you need a CRM',
        content: [
          {
            ul: [
              'Two agents call the same buyer',
              'Leads sit in a personal phone, and leave when the agent leaves',
              "Nobody can say which ad brought last month's bookings",
              'The manager asks for an update and waits for an Excel file',
            ],
          },
          'If you have three agents and thirty leads a month, a shared sheet may still do the job, and we will tell you if that is the case.',
        ],
      },
      {
        h2: 'Bitrix24 or HubSpot?',
        content: [
          {
            table: [
              ['What to compare', 'Bitrix24', 'HubSpot'],
              ['How you pay', 'One fee for the company, with a limit on users', 'By user seat, and the price rises with the plan'],
              ['Good for', 'Larger sales teams that also want tasks, calls and chat in one place', 'Marketing teams that rely on email, forms and reports'],
              ['WhatsApp', 'Listed on paid plans', 'Needs a Professional or Enterprise plan'],
              ['Watch out for', "Many menus, so hide what you don't use", 'Costs can jump when you need advanced features'],
            ],
          },
          'For a sales floor of twenty agents, we often look at Bitrix24 first because of the way it charges. A smaller team with a strong marketing side may prefer HubSpot. Both companies change their plans from time to time, so we check the current price with you before you pay.',
        ],
      },
      {
        h2: 'A pipeline that matches property sales',
        content: [
          'A new CRM comes with general stages such as "qualified" and "proposal", but property teams need their own. A common set is new enquiry, contacted, site visit booked, visited, token received, booked and lost.',
          'We also add the fields your team asks about: budget, area, unit type, cash or instalments, and where the buyer lives. For lost leads, the agent picks a reason, and after two months that list can tell you if the price or the follow-up is the problem.',
        ],
      },
      {
        h2: 'Every lead in one place',
        content: [
          "We connect your website forms, Facebook and Instagram lead forms, calls and [WhatsApp enquiries](/services/whatsapp-automation/). Each lead arrives with its source, so you can see what [your ad campaigns](/services/ads-management/) really bring. If your site can't send leads yet, our [website team](/services/website-development/) can fix that part.",
          'Leads then go to agents by project, by area or in turn. If nobody replies within the time you set, the lead moves to another agent and the manager gets a message.',
        ],
      },
      {
        h2: 'Moving your old data',
        content: [
          'Old sheets are full of repeated numbers and incomplete names, so we clean them first. Agents soon stop trusting a CRM that shows the same buyer four times. You decide how far back to go, although leads from the last year are usually enough to begin with.',
        ],
      },
      {
        h2: 'Getting agents to use it',
        content: [
          "A CRM fails when agents don't fill it in. We keep the agent's screen short, set it up on their phones and train them with their own leads. The sales manager then runs the weekly meeting from the CRM, which gives everyone a reason to keep it up to date.",
        ],
      },
      {
        h2: 'Monthly CRM management',
        content: [
          'A CRM needs care after launch, because new projects start, people leave and website forms stop working. Our CRM management covers:',
          {
            ul: [
              'Adding and removing users, and setting who can see what',
              'New pipelines, fields and reports',
              'Checking that every lead source still works',
              'Removing duplicates',
              'A monthly call with your sales manager',
            ],
          },
          'Your company owns the account and holds the main administrator login. When an agent leaves, you can stop their access that day and the leads stay with you.',
        ],
      },
    ],
    faqs: [
      ['What is CRM software used for?', "It keeps each customer's details, calls, messages and next step in one place, so a manager can see who followed up and who is still waiting."],
      ['Is Bitrix24 really free?', 'It has a free plan with basic tools, which Bitrix24 describes as suited to one or two users. WhatsApp integration is listed on its paid plans, so a sales team will normally need one of those.'],
      ['Is HubSpot good for real estate?', 'Yes, if you change the stages and fields to suit property. Your unit list and instalment plans will need extra setup or a separate tool.'],
      ['Can I use WhatsApp with HubSpot?', 'Yes. HubSpot connects to a WhatsApp Business account on its Marketing Hub or Service Hub Professional and Enterprise plans.'],
      ['How much does CRM software cost in Pakistan?', 'You pay the software company for its plan, and you pay us for setup and management. Our part depends on the number of users, the lead sources and the condition of your old data.'],
    ],
    closing: {
      h2: 'Show us how you track leads now',
      text: 'A photo of your sheet or whiteboard is enough for us to tell you what to keep and what to change. [Ask for a CRM review](#contact) or call +92 323 2675312.',
    },
  },

  // ---------------------------------------------------------------- WhatsApp Automation
  {
    slug: 'whatsapp-automation',
    name: 'WhatsApp Automation',
    serviceType: 'WhatsApp Automation',
    title: 'WhatsApp Automation in Pakistan for Property | LandTrack.pk',
    description:
      'WhatsApp automation in Pakistan for developers and brokers. LandTrack.pk builds chatbots, automatic follow-ups and a custom WhatsApp CRM for your sales team.',
    h1: 'WhatsApp automation in Pakistan for real estate teams',
    intro:
      'LandTrack.pk builds WhatsApp automation in Pakistan for developers, brokerages and housing societies. We make the chatbot that answers first, the messages that go out on time and the WhatsApp CRM where your team works. You can start with one of these and add the others when your team is ready.',
    cta: 'Plan your WhatsApp setup',
    help: 'CRM and WhatsApp CRM',
    img: 'chatbot.webp',
    alt: 'WhatsApp chatbot answering a property buyer in Roman Urdu',
    blocks: [
      {
        h2: 'Three things we build',
        content: [
          { h3: 'WhatsApp chatbot' },
          'It greets the buyer, asks for budget, area and unit type, sends the right payment plan and can book a site visit. We write the replies with your sales team, and the bot uses only the prices and documents you approve.',
          { h3: 'Automatic messages' },
          'These go out when something happens: a visit is booked, an instalment is due or a new floor is finished. A reminder the evening before a site visit also gives the buyer an easy way to change the time.',
          { h3: 'Custom WhatsApp CRM' },
          'Your whole team works from one number, and each chat has an owner, notes and a stage such as "visit booked". The manager can see which buyers are still waiting, and when an agent leaves, the chats stay with the company.',
        ],
      },
      {
        h2: 'What to automate, and what to leave to people',
        content: [
          {
            table: [
              ['Let the system do it', 'Keep a person on it'],
              ['Price list, location and floor plans', 'Discounts and special terms'],
              ['Booking and reminding about visits', 'Complaints and late possession'],
              ['Instalment dates', 'Questions about approvals or legal papers'],
              ['Sending a lead to the right agent', 'A buyer who is ready to pay'],
            ],
          },
          "A buyer should be able to reach a person at any point, and WhatsApp's own policy asks businesses for a clear way to do this. We pass the full chat to your agent so the buyer doesn't have to repeat anything.",
        ],
      },
      {
        h2: 'Which WhatsApp do you need?',
        content: [
          'The free WhatsApp Business app suits a small office, with quick replies, labels and a simple greeting. If two people can handle all your messages, stay with it for now.',
          "For a chatbot, a shared inbox or a link to your CRM, you need the WhatsApp Business Platform, also called the API. We set it up under your company's Meta account, and we don't use unofficial tools because WhatsApp can ban your number for that.",
        ],
      },
      {
        h2: 'Rules that protect your number',
        content: [
          {
            ul: [
              'Message only people who agreed to hear from you',
              "Don't upload a bought list of numbers",
              'After 24 hours without a message from the buyer, you can only send a template approved by WhatsApp',
              'Stop when someone asks you to stop',
            ],
          },
          'Dealers often have thousands of saved contacts and want to message them all on day one. If many people block or report you, WhatsApp can limit the number, so we begin with recent enquiries and build from there.',
        ],
      },
      {
        h2: 'Connecting it to your sales process',
        content: [
          'If you already use Bitrix24 or HubSpot, we link WhatsApp to it through our [CRM management](/services/crm-management/) service. If your team lives in WhatsApp and finds a full CRM too heavy, a custom WhatsApp CRM may suit you better.',
          "We can also open a chat straight from [Facebook and Instagram ads](/services/ads-management/), with the project name already filled in. Buyers can also start one from a button on [your website](/services/website-development/), and the bot can check your unit list so that it doesn't offer a flat that is already sold.",
        ],
      },
      {
        h2: 'How we set it up',
        content: [
          'We first read a sample of your real chats, with names removed, to see what buyers ask and how they spell it. Then we write the replies, connect the number and test everything with your own staff.',
          "The bot goes live on one project before the others, and for the first two weeks we read the chats it couldn't handle and improve its replies.",
        ],
      },
    ],
    faqs: [
      ['How does a WhatsApp chatbot work?', "It reads the message, finds the matching answer or asks the next question, and hands the chat to your team when it isn't sure."],
      ['How much does a WhatsApp chatbot cost in Pakistan?', "There are up to four parts: our setup fee, the software, AI use and Meta's message charges. A bot that shares a price list costs less than one connected to your unit availability, and we quote each part separately."],
      ['Is a WhatsApp chatbot free?', 'Buyers message you for free, and Meta gives each number 1,000 free replies a month inside open chats. After that it charges per message, and offers sent as templates are normally charged from the first one.'],
      ['Is WhatsApp a CRM tool?', 'By itself, no. The app keeps chats and labels, while a WhatsApp CRM adds sales stages, follow-up reminders and team reports.'],
      ['Can the chatbot reply in Roman Urdu?', 'Yes. We test it with the spellings your buyers use, such as "qeemat" and "kimat".'],
    ],
    closing: {
      h2: 'Send us your busiest chat',
      text: 'Tell us how many messages you get in a day and who answers them, and we will suggest the first thing to automate. [Message our team](#contact) or call +92 323 2675312.',
    },
  },
];

// Photos for each page, in public/images/services/ (free Unsplash photos, Unsplash License).
// hero: behind the H1. photo: next to the first section. photo2: next to the section named in `at`.
const PHOTOS = {
  'digital-marketing': {
    hero: ['services/digital-marketing-hero.webp', 'Karachi skyline with apartment towers'],
    photo: ['services/digital-marketing-photo.webp', 'Marketing team planning a campaign around a laptop'],
    photo2: ['services/digital-marketing-photo-2.webp', 'Team reviewing a campaign report on a screen in a meeting room', 'What we report'],
  },
  'social-media-marketing': {
    hero: ['services/social-media-marketing-hero.webp', 'Apartment building under construction with scaffolding'],
    photo: ['services/social-media-marketing-photo.webp', 'Phone filming a residential tower for a social media post'],
    photo2: ['services/social-media-marketing-photo-2.webp', 'Recording a video update on a smartphone', 'What our social media management services cover'],
  },
  'website-development': {
    hero: ['services/website-development-hero.webp', 'Apartment blocks in a residential complex'],
    photo: ['services/website-development-photo.webp', 'Working on a property website on a laptop'],
    photo2: ['services/website-development-photo-2.webp', 'Laptop, tablet and phone on one desk for testing a website on every screen', 'Enquiries that reach the right person'],
  },
  'app-development': {
    hero: ['services/app-development-hero.webp', 'Glass tower with a crane during construction'],
    photo: ['services/app-development-photo.webp', 'Mobile app open on a smartphone held in a hand'],
    photo2: ['services/app-development-photo-2.webp', 'Smartphone showing app icons on its home screen', 'Apps we build for property companies'],
  },
  'seo-aeo-geo': {
    hero: ['services/seo-aeo-geo-hero.webp', 'Aerial view of the Karachi coastline and city'],
    photo: ['services/seo-aeo-geo-photo.webp', 'Google search page open on a laptop'],
    photo2: ['services/seo-aeo-geo-photo-2.webp', 'Man working on a laptop at his desk', 'What our SEO services include'],
  },
  'ads-management': {
    hero: ['services/ads-management-hero.webp', 'Office towers against a blue sky'],
    photo: ['services/ads-management-photo.webp', 'Campaign performance charts on a laptop screen'],
    photo2: ['services/ads-management-photo-2.webp', 'Woman on a call with charts open on her laptop', 'Why cheap leads can cost more'],
  },
  'content-marketing': {
    hero: ['services/content-marketing-hero.webp', 'Facade of a residential building'],
    photo: ['services/content-marketing-photo.webp', 'Writer drafting notes on a clipboard beside a laptop'],
    photo2: ['services/content-marketing-photo-2.webp', 'Writing in a notebook next to a laptop', 'How content brings in leads'],
  },
  // Influencer Marketing photos: CC0 (rawpixel.com and the WordPress Photo Directory), found through Openverse.
  'influencer-marketing': {
    hero: ['services/influencer-marketing-hero.webp', 'Residential apartment blocks under a cloudy sky'],
    photo: ['services/influencer-marketing-photo.webp', 'Smartphone on a tripod filming a building for a property video'],
    photo2: ['services/influencer-marketing-photo-2.webp', 'Phone on a tripod recording a video at dusk', 'Tracking leads from influencers'],
  },
  'crm-management': {
    hero: ['services/crm-management-hero.webp', 'Karachi skyline with apartment towers'],
    photo: ['services/crm-management-photo.webp', 'Sales team working on laptops around a meeting table'],
    photo2: ['services/crm-management-photo-2.webp', 'Agent following up with a buyer on the phone at her laptop', 'A pipeline that matches property sales'],
  },
  'whatsapp-automation': {
    hero: ['services/whatsapp-automation-hero.webp', 'Apartment blocks in a residential complex'],
    photo: ['services/whatsapp-automation-photo.webp', 'Man reading a message on his phone'],
    photo2: ['services/whatsapp-automation-photo-2.webp', 'WhatsApp open on a smartphone', 'Connecting it to your sales process'],
  },
};
for (const p of SERVICE_PAGES) Object.assign(p, PHOTOS[p.slug]);

export const getServicePage = (slug) => SERVICE_PAGES.find((p) => p.slug === slug);
