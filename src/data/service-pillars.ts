export type PillarId = "events" | "retail" | "amplify";

export type ServiceItem = {
  title: string;
  desc: string;
};

export type PillarFAQ = {
  q: string;
  a: string;
};

export type ApproachPoint = {
  title: string;
  desc: string;
};

export type PillarApproach = {
  heading: string;
  headingHighlight: string;
  lead: string;
  points: ApproachPoint[];
};

export type ExtraWorkCard = {
  title: string;
  tag: string;
  summary: string;
  image: string;
  imageName: string;
  imageAlt: string;
  bgPosition?: string;
};

export type ServicePillar = {
  id: PillarId;
  slug: string;
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  heroImage: string;
  heroAlt: string;
  heroVideo?: string;
  heroVideoPoster?: string;
  heroVideoName?: string;
  secondaryImage: string;
  secondaryAlt: string;
  items: ServiceItem[];
  caseSlugs: string[];
  extraCards?: ExtraWorkCard[];
  otherPillars: { href: string; name: string }[];
  faqs: PillarFAQ[];
  approach?: PillarApproach;
};

const R2 = "https://pub-c591ee037cf34224a3fb5b70122e4a59.r2.dev/uploads";

export const SERVICE_PILLARS: Record<PillarId, ServicePillar> = {
  events: {
    id: "events",
    slug: "events-and-activations",
    eyebrow: "Events & Activations",
    titlePrefix: "Events &",
    titleHighlight: "Activations",
    metaTitle: "Events & Activations in India",
    metaDescription:
      "Events and activations by Anthem, an integrated creative marketing agency: brand activations, live events, corporate conferences, immersive installations, roadshows and trade shows across 30+ cities including Delhi NCR, Mumbai and Bengaluru.",
    intro:
      "We have produced over 150 large-scale brand experiences across 30+ Indian cities and international markets. Festivals, executive summits, immersive brand worlds, multi-city roadshows. Concept to production to on-ground delivery, all under one roof.",
    heroImage: `${R2}/what-we-do-events.webp`,
    heroAlt: "Live events, festivals, and large-scale brand productions by Anthem",
    secondaryImage: `${R2}/what-we-do-brand-activation.webp`,
    secondaryAlt: "Immersive experiential brand activation and consumer engagement by Anthem",
    items: [
      {
        title: "Brand Activations",
        desc: "Product sampling, consumer engagement, mall activations, campus programs, venue-based launches. We build activations that get people to show up, try the product and talk about it. FMCG, spirits, tech, lifestyle.",
      },
      {
        title: "Large-scale and Live Events",
        desc: "Festivals, concerts, ticketed IPs, mass-audience experiences. We have done events for 5,000 people and events for 50,000+. Creative direction, artist management, staging, crowd logistics, all handled in-house.",
      },
      {
        title: "Conferences, Summits & Corporate Events",
        desc: "Leadership summits, annual offsites, award nights, dealer meets, partner conferences. Delegate registration, AV production, speaker coordination, post-event reporting. We have delivered for BCG, Diageo and Google.",
      },
      {
        title: "Roadshows & Outreach",
        desc: "Multi-city tours across India. Mobile experiential units, college outreach, community drives, regional product launches. Same branding, same quality, city after city.",
      },
      {
        title: "Event Production & Management",
        desc: "Venue scouting, stage design, sound and lighting, artist and talent management, local licensing, logistics, crew coordination, live show calling. Our production team works across 30+ Indian cities.",
      },
      {
        title: "Immersive Brand Experiences & Installations",
        desc: "Brand worlds, art installations, experience zones, tech-led activations. Spaces that hold people longer and get shared online. Pop-up museums, AR/VR setups, interactive environments.",
      },
      {
        title: "IP Development",
        desc: "We create and scale our own experiential properties. Food Talk India and Explorers Club are formats we built for multi-city runs, ticketing and sponsorship. We apply the same thinking to brand-owned IPs.",
      },
      {
        title: "Exhibitions & Trade Shows",
        desc: "Stall design and fabrication, custom pavilions, product showcases, visitor engagement zones. Spatial design through to on-ground build and staffing for trade exhibitions across India and internationally.",
      },
    ],
    caseSlugs: [
      "world-class-festival-india",
      "bcg-india-leadership-meet",
      "hendricks-house-of-oddities",
    ],
    otherPillars: [
      { href: "/retail", name: "Retail" },
      { href: "/amplify", name: "Amplify" },
    ],
    faqs: [
      {
        q: "What types of events and brand activations does Anthem produce?",
        a: "Brand activations, large-scale festivals, live concerts, corporate conferences, leadership summits, multi-city roadshows, immersive installations, owned IPs and exhibition pavilions. India's live events industry is valued at over ₹13,000 crore (EY-BookMyShow report), and we work across all major segments.",
      },
      {
        q: "Which cities does Anthem execute events and activations in?",
        a: "We are headquartered in Delhi NCR with offices in Mumbai and Bengaluru. So far we have delivered 150+ brand experiences across 30+ Indian cities, including Hyderabad, Pune, Chennai, Kolkata, Jaipur and Goa, plus international markets.",
      },
      {
        q: "Does Anthem manage end-to-end event production?",
        a: "Yes. Our production team covers venue scouting, stage and spatial design, sound and lighting, artist and talent management, local licensing, logistics, crew coordination and live show calling. We take it from the first creative concept all the way through to post-event reporting.",
      },
      {
        q: "Can Anthem build custom experiential IPs for brands?",
        a: "Yes. We have built and scaled our own properties, including Food Talk India and Explorers Club. We use the same approach for brand-owned formats: multi-city scale, repeat editions, ticketing and sponsorship baked in from day one.",
      },
      {
        q: "What is a brand activation and why do companies invest in it?",
        a: "A brand activation is a live, in-person experience designed to get consumers to interact with a product or brand. Companies invest in them because they work. Freeman research shows 91% of consumers feel more positive about a brand after attending a live event. We design activations like product sampling, mall pop-ups, campus programs and launch events. For in-store activations, see our <a href=\"/retail\">Retail</a> services.",
      },
      {
        q: "How much does it cost to organise a brand activation or corporate event in India?",
        a: "It depends on scale, city and format. A single-city brand activation can start from ₹5 to 10 lakh. A multi-city roadshow or large corporate conference can range from ₹25 lakh to several crore. We share detailed proposals with transparent breakdowns after a briefing call.",
      },
      {
        q: "What industries does Anthem work with for experiential marketing?",
        a: "FMCG, spirits and beverages, technology, automotive, luxury, fashion, real estate and financial services. Clients include Diageo, BCG, Google and <a href=\"/services/hendricks-house-of-oddities\">Hendrick's Gin</a>, alongside homegrown companies looking to grow their consumer engagement through live events.",
      },
      {
        q: "How is Anthem different from other event management companies in India?",
        a: "Most event companies handle logistics. We do that too, but we also do brand strategy, creative, activation design, IP development, immersive installations and digital amplification through <a href=\"/amplify\">Anthem Amplify</a>. Everything in-house, one team, no outsourcing the parts that matter.",
      },
      {
        q: "What is experiential marketing and how is it different from event management?",
        a: "Event management is about logistics and production. Getting the stage built, the sound right, the crowd in. Experiential marketing is the layer above that: brand storytelling, audience targeting, activation design, measurement and turning the event into content. We do both.",
      },
    ],
    approach: {
      heading: "How We Build Events That Brands and Audiences",
      headingHighlight: "Remember",
      lead: "Before we book a venue or pick a date, we ask one question: what should your audience feel, do or remember? Every activation, festival, summit and roadshow we produce is built backwards from that answer.",
      points: [
        {
          title: "Strategy Before Staging",
          desc: "Every event starts with a brand and audience brief. We find the experience gap, the moment where a brand message turns into something physical and shareable, then design the format, flow and touchpoints around it. That is what separates experiential marketing from event management: the strategy work happens before the production plan.",
        },
        {
          title: "Creative, Production and Content in One Team",
          desc: "Strategists, designers, spatial producers and show callers work as one team from pitch to post-event wrap. No outsourced creative, no separate production vendor. The creative idea actually makes it to the ground because the people who came up with it are the same people building it.",
        },
        {
          title: "Every Event Becomes Content",
          desc: "Through Anthem Amplify, we build every live moment to generate digital reach. Creator teams, clipping crews and social-first producers are embedded directly into on-ground activations. One brand experience in one city turns into weeks of online conversation.",
        },
      ],
    },
  },

  retail: {
    id: "retail",
    slug: "retail",
    eyebrow: "Retail",
    titlePrefix: "Retail",
    titleHighlight: "Experiences",
    metaTitle: "Retail Experiences & Store Rollouts in India",
    metaDescription:
      "Anthem builds retail experiences across India. Flagship store launches, pop-ups, in-store branding, visual merchandising, POSM and multi-store rollouts across 30+ cities including Delhi NCR, Mumbai and Bengaluru.",
    intro:
      "We design and build retail experiences that make people stop, walk in and buy. Flagship store launches, pop-up stores, in-store branding, visual merchandising, shopper marketing and audited multi-store rollouts across 30+ Indian cities. From store concept to on-ground installation, all in-house.",
    heroImage: `${R2}/what-we-do-retail.webp`,
    heroAlt: "Smirnoff retail activation and consumer brand experience produced by Anthem",
    secondaryImage: `${R2}/projects-ARKS-2.webp`,
    secondaryAlt: "Interactive retail installation and studio space at ARKS flagship launch",
    items: [
      {
        title: "Retail Strategy & Design",
        desc: "Store layout planning, customer journey mapping, format design and visual merchandising guidelines. We work with brands to define how a store should look, feel and flow before anything gets built. Covers everything from fixture planning to zone-wise merchandising for FMCG, fashion, electronics and lifestyle retail.",
      },
      {
        title: "In-store Branding & POSM",
        desc: "Signage systems, product displays, point-of-sale materials, window dressing, shelf branding and visibility solutions. We handle design, production and installation so the branding stays consistent whether it is one store or two hundred. Formats include counter displays, danglers, standees, aisle branders and endcap units.",
      },
      {
        title: "Flagship Store Launches",
        desc: "End-to-end flagship store launch execution. Spatial design, installations, guest curation, celebrity management and launch-day operations. We launched ARKS: A Ranbir Kapoor Studio at DLF Avenue, Saket with an immersive experience that brought the brand's identity to life across the entire store.",
      },
      {
        title: "Retail Activations",
        desc: "Promoter-led sampling, product demonstrations, festive campaigns, seasonal in-store activations and mall activations. We staff, train and manage activation teams on the ground. Brands use these to drive trial, collect feedback and move product during key retail windows.",
      },
      {
        title: "Pop-ups & Kiosks",
        desc: "Pop-up stores, mall kiosks, high-street installations and travel retail setups. Pop-ups cost roughly 80% less than a permanent store and let brands test markets, launch products or build buzz in high-footfall locations. We handle design, fabrication and on-ground build.",
      },
      {
        title: "Shopper & Trade Marketing",
        desc: "Shopper promotions, trade programs, retailer engagement, channel incentives and in-store conversion campaigns. We work with FMCG and spirits brands on programs that move product at the point of purchase. Includes planogram implementation, retailer training and campaign tracking.",
      },
      {
        title: "Retail Production & Rollouts",
        desc: "Fabrication, installation and multi-store rollouts across India with structured on-ground audits and post-installation reporting. Same branding, same quality, city after city. We have rolled out store branding and retail environments across 30+ cities for clients including Diageo.",
      },
    ],
    caseSlugs: ["arks-store-launch", "whisky-experiments", "chambal-gin"],
    otherPillars: [
      { href: "/events-and-activations", name: "Events & Activations" },
      { href: "/amplify", name: "Amplify" },
    ],
    faqs: [
      {
        q: "What retail marketing services does Anthem offer?",
        a: "Store design and retail strategy, in-store branding and POSM production, flagship store launches, retail activations, pop-up stores and kiosks, shopper and trade marketing, and multi-store rollouts with on-ground audits. We cover concept to installation, all in-house.",
      },
      {
        q: "Which cities does Anthem execute retail projects in?",
        a: "We are based in Delhi NCR with offices in Mumbai and Bengaluru. Our retail production and rollout teams have delivered across 30+ Indian cities including Hyderabad, Pune, Chennai, Kolkata and Jaipur. Same branding standards, same quality, every city.",
      },
      {
        q: "Does Anthem handle flagship store launches?",
        a: "Yes. We do end-to-end flagship launches, from spatial design and visual merchandising to guest curation, celebrity management and launch-day operations. We launched <a href=\"/services/arks-store-launch\">ARKS: A Ranbir Kapoor Studio</a> at DLF Avenue, Saket, Delhi with an immersive brand experience across the entire store.",
      },
      {
        q: "Can Anthem manage multi-city retail rollouts?",
        a: "Yes. We handle fabrication, installation and pan-India multi-store rollouts with structured on-ground audits and post-installation reporting. We have rolled out retail branding across 30+ cities for brands including Diageo.",
      },
      {
        q: "What is a retail activation and why do brands invest in it?",
        a: "A retail activation is a live, in-store experience designed to drive trial and purchase at the point of sale. Product sampling, demonstrations, festive campaigns, mall activations. Brands invest because in-store activations influence up to 70% of purchase decisions (POPAI research). We staff, train and manage activation teams on the ground. For large-scale brand activations outside stores, see our <a href=\"/events-and-activations\">Events &amp; Activations</a> work.",
      },
      {
        q: "How much does a pop-up store cost in India?",
        a: "It depends on location, size and duration. A basic mall pop-up can start from 3 to 5 lakh for a weekend activation. A fully designed pop-up with custom fabrication runs 10 to 25 lakh. Pop-ups cost roughly 80% less than a permanent retail outlet and let brands test markets or launch products without a long-term lease. We share detailed proposals after a briefing call.",
      },
      {
        q: "What industries does Anthem work with for retail marketing?",
        a: "FMCG, spirits and beverages, fashion and lifestyle, electronics, luxury and beauty. Clients include Diageo, Johnnie Walker and <a href=\"/services/arks-store-launch\">ARKS</a>. We also work with D2C brands building their first physical retail presence through pop-ups and experience centres.",
      },
      {
        q: "How does Anthem connect retail activations with digital reach?",
        a: "Through <a href=\"/amplify\">Anthem Amplify</a>, our digital and creator vertical. Flagship launches, pop-ups and in-store activations get paired with creator visits, product seeding, live social coverage and content production. One retail moment in one city turns into weeks of online conversation.",
      },
      {
        q: "What is visual merchandising and why does it matter for retail?",
        a: "Visual merchandising is how products are displayed and presented in a store to attract shoppers and drive sales. It covers window displays, store layout, fixture design, signage and product grouping. Well-executed VM can increase retail sales by 20 to 30% (Retail Design Institute). We create VM guidelines and handle implementation across single stores or multi-city rollouts.",
      },
    ],
    approach: {
      heading: "How Anthem Builds Retail Experiences That",
      headingHighlight: "Sell",
      lead: "India's retail market crossed $1 trillion in 2025 (IBEF). Over 12 million retail outlets, organised retail growing at double digits year on year, and every brand fighting for the same shopper's attention. Store design and in-store branding directly affect whether someone walks in, picks something up, or walks past. We build the retail experiences that make that difference.",
      points: [
        {
          title: "Retail Strategy That Starts With the Shopper",
          desc: "We work backwards from the person walking through the door. Who are they, what are they looking for, what makes them pick up a product instead of moving on. We map customer journeys, define store zones, plan fixture layouts and create visual merchandising guidelines before anything gets fabricated. Same process for a 200 sq ft pop-up kiosk and a 5,000 sq ft flagship store. Clients in FMCG, spirits, fashion, electronics and lifestyle retail use this work to increase dwell time and conversion at the shelf.",
        },
        {
          title: "Design, Production and Rollout Under One Roof",
          desc: "Our in-house teams handle store design, POSM production, signage systems, spatial installations and multi-city rollouts end to end. No third-party fabricator in between. For the <a href=\"/services/arks-store-launch\">ARKS: A Ranbir Kapoor Studio</a> flagship launch at DLF Avenue, Saket, Delhi, we managed spatial design, brand installations, guest curation and launch-day operations as one team. That same setup scales to 30+ city rollouts where consistent branding and on-ground audits matter. The design intent stays intact because nobody is translating it for someone else to build.",
        },
        {
          title: "Every Retail Moment Becomes Content",
          desc: "A flagship launch or pop-up activation happens once. The content from it can run for weeks. Through <a href=\"/amplify\">Anthem Amplify</a>, we embed creator teams, photographers and social-first producers directly into retail activations. Product seeding, creator walkthroughs, live coverage, clipping crews. Brands like Diageo and Johnnie Walker use this to extend the value of a retail investment well past the event itself, turning a single store moment into an online campaign.",
        },
      ],
    },
  },

  amplify: {
    id: "amplify",
    slug: "amplify",
    eyebrow: "Amplify",
    titlePrefix: "Anthem",
    titleHighlight: "Amplify",
    metaTitle: "Creator & Influencer Marketing in India — Anthem Amplify",
    metaDescription:
      "Creator and influencer marketing from Anthem, an integrated creative marketing agency. Product seeding, paid media, meme marketing, brand films, digital strategy and owned media IPs by Anthem.",
    intro:
      "Creator and influencer marketing that turns brands into culture. Product seeding, paid media buying, meme marketing, brand films, digital strategy and owned media IPs across India. We build and manage full-spectrum creator ecosystems from nano and regional creators to celebrity talent, run always-on seeding calendars, produce brand films from script to final cut and operate owned media platforms including Food Talk India. Campaign-led or retainer, all in-house.",
    heroImage: `${R2}/what-we-do-digital.webp`,
    heroAlt: "Digital campaigns, creator collaborations, and content production by Anthem",
    heroVideo: `${R2}/anthem-amplify-banner.mp4`,
    heroVideoPoster: `${R2}/anthem-amplify-poster.webp`,
    heroVideoName: "Anthem Amplify — Creators, Culture & Brand Production Showreel",
    secondaryImage: `${R2}/sliders-12.webp`,
    secondaryAlt: "Creator-led brand campaign and experiential pop-up content by Anthem",
    items: [
      {
        title: "Seeding",
        desc: "Product seeding and gifting programmes that put your product in the right hands before launch day. We design launch kits, build always-on seeding calendars and manage sampling campaigns for FMCG, beauty, spirits and lifestyle brands. Each drop is tracked from dispatch to unboxing post, and 68% of consumers trust creator recommendations over brand ads (Nielsen).",
      },
      {
        title: "Media",
        desc: "Media planning and buying across Meta, Google, YouTube, programmatic and OTT platforms. Paid amplification for creator content, partnership ads, page network distribution and content clipping for short-form reels. Our media desk optimises spend daily against reach, CPV and engagement benchmarks. India's digital ad spend crossed $6 billion in 2025 (Dentsu).",
      },
      {
        title: "Creators",
        desc: "Influencer and creator marketing across India, from nano and regional-language creators to celebrity talent. We recruit, brief and manage every tier: micro, macro, brand ambassadors, collectives and UGC creators. Campaigns run on Instagram, YouTube, LinkedIn and emerging platforms. 93% of Indian brands now prioritise Instagram for influencer campaigns (Kofluence).",
      },
      {
        title: "Digital",
        desc: "Digital and social media strategy beyond the posting calendar. Always-on content creation, community management, social listening, monthly reporting and platform-specific growth plans. Instagram Reels strategy, LinkedIn thought leadership, YouTube Shorts calendars. We build a consistent brand voice and grow engaged audiences month over month.",
      },
      {
        title: "Memes & Culture",
        desc: "Meme marketing and culture-led content that puts brands inside the conversation. Trend-jacking, moment marketing around festivals, cricket, pop culture and news cycles, and meme-led product launches. Meme content averages 3-5x higher share rates than standard branded posts. Our in-house meme studio tracks trending formats daily and ships same-day.",
      },
      {
        title: "Owned Media & IPs",
        desc: "Branded content and sponsorship integrations on Anthem's owned media platforms: Food Talk India (1M+ followers) and Explorers Club. Publisher partnerships for native content distribution across lifestyle, food and travel verticals. Owned media gives brands editorial credibility and direct audience access alongside paid campaigns.",
      },
      {
        title: "Creative & Brand",
        desc: "Brand strategy, verbal identity, visual identity systems, campaign ideation and key visual development. We work with brands at launch stage and at rebrand stage, building everything from naming and tone-of-voice guides to full campaign toolkits. Every piece of creative is designed to work across digital, print, OOH and experiential touchpoints.",
      },
      {
        title: "Production",
        desc: "Brand film production from script to final cut: TVC shoots, product photography, behind-the-scenes content, print design and marketing collateral. Our production team covers casting, location scouting, filming and post-production across documentary, narrative and commercial formats. India's branded content video market is growing 25%+ year on year.",
      },
      {
        title: "Web & Experience Design",
        desc: "Website design, campaign microsites, interactive landing pages and immersive digital brand experiences. Built on modern frameworks with performance, mobile-first design and SEO from the start. Product launch microsites, full brand websites and interactive campaign pages, all built to convert visitors into enquiries.",
      },
      {
        title: "Experience to Content",
        desc: "Turning live events and activations into high-reach digital content. We embed dedicated creator teams, videographers and clipping editors directly into on-ground brand experiences, festivals and launches. The content goes live the same day across Instagram, YouTube Shorts and brand channels. Brands that pair events with real-time content see 40-60% higher post-event engagement compared to events without a content strategy.",
      },
    ],
    caseSlugs: [
      "por-amor-potluck-don-julio",
      "hiring-campaign-diageo-india",
      "roku-gin-come-alive",
    ],
    extraCards: [
      {
        title: "J&B Motorcade Activation",
        tag: "Digital Campaign - Creator & CGI",
        summary:
          "Brought J&B's Smooth Operator platform to life for its Non-Alcoholic range through CGI-led content, creator collaborations and social seeding across meme, city and nano-creator pages, driving 75M total reach.",
        image: `${R2}/jb-motorcade-activation.webp`,
        imageName: "J&B Motorcade Activation — Diageo Campaign by Anthem",
        imageAlt:
          "Creators holding J&B cans in front of the Smooth Operator motorcade car during Diageo campaign by Anthem",
        bgPosition: "object-[center_25%]",
      },
    ],
    otherPillars: [
      { href: "/events-and-activations", name: "Events & Activations" },
      { href: "/retail", name: "Retail" },
    ],
    faqs: [
      {
        q: "What is Anthem Amplify?",
        a: "Anthem Amplify is Anthem's digital, creator, creative and production vertical. It covers product seeding, paid media buying, influencer and creator marketing, social strategy, meme marketing, owned media IPs (Food Talk India, Explorers Club), brand film production, web design and experience-to-content campaigns. Amplify works as a standalone service or alongside Anthem's <a href=\"/events-and-activations\">Events &amp; Activations</a> and <a href=\"/retail\">Retail</a> verticals.",
      },
      {
        q: "How much does influencer marketing cost in India?",
        a: "It depends on creator tier, platform and campaign scope. Nano creators (1K to 10K followers) typically charge ₹2,000 to ₹10,000 per post. Micro creators (10K to 100K) range from ₹10,000 to ₹75,000. Macro and celebrity creators vary widely, from ₹1 lakh to ₹25 lakh+ per deliverable. India's influencer marketing industry is valued at roughly ₹3,500 crore in 2026 (Kofluence). We share detailed proposals with rate cards after a briefing call.",
      },
      {
        q: "What is product seeding and how does it work?",
        a: "Product seeding is sending your product to creators, media and community figures before or during a launch, without a paid posting obligation. The goal is organic conversation. We design seeding kits, build creator lists by category and city, manage dispatch logistics and track every delivery through to unboxing content. Seeding works well for FMCG, beauty, spirits and D2C launches where peer recommendations carry more weight than ads. 68% of consumers trust creator recommendations over brand advertising (Nielsen).",
      },
      {
        q: "What creator tiers does Anthem work with?",
        a: "Every tier: nano (1K to 10K), micro (10K to 100K), macro (100K to 1M), mega and celebrity creators. We also manage brand ambassadors, regional-language creators, UGC talent and lifestyle collectives across India. Campaigns run on Instagram, YouTube, LinkedIn and emerging platforms. 93% of Indian brands prioritise Instagram for influencer campaigns (Kofluence).",
      },
      {
        q: "What is meme marketing and does it work for brands?",
        a: "Meme marketing uses internet memes, trending formats and pop-culture references to promote a brand in a way that feels native to social feeds. It works because meme content averages 3 to 5x higher share rates than standard branded posts. Our in-house meme studio tracks trending formats daily, creates brand-safe adaptations and ships same-day. We handle moment marketing around festivals, cricket, Bollywood and news cycles, plus meme-led product launches.",
      },
      {
        q: "Is Anthem Amplify available as a standalone retainer or per campaign?",
        a: "Both. Brands partner with Amplify for standalone launches, seeding drops and film production, or for always-on monthly retainers covering social content, creator management, community management and media amplification. Retainer clients get a dedicated account team, monthly reporting and quarterly strategy reviews.",
      },
      {
        q: "How does Experience to Content work for live events?",
        a: "We embed dedicated creator teams, videographers and clipping editors directly into on-ground activations and festivals. Content goes live the same day across Instagram, YouTube Shorts and brand channels. Brands that pair events with real-time content see 40 to 60% higher post-event engagement. For the full range of live experiences we produce, see <a href=\"/events-and-activations\">Events &amp; Activations</a>.",
      },
      {
        q: "Does Anthem produce brand films and video content?",
        a: "Yes. Our production team handles brand films, TVCs, product shoots, behind-the-scenes content, photography and print collateral from script to final cut. We cover casting, location scouting, filming and post-production across documentary, narrative and commercial formats. India's branded content video market is growing 25%+ year on year. For a recent example, see the <a href=\"/services/roku-gin-come-alive\">Roku Gin Come Alive</a> campaign.",
      },
      {
        q: "What industries does Anthem Amplify work with?",
        a: "FMCG, spirits and beverages, beauty, fashion, technology, automotive, luxury, real estate and financial services. Clients include Diageo, Don Julio, Roku Gin and Google. We also work with D2C brands building their first digital and creator marketing stack. For the <a href=\"/services/por-amor-potluck-don-julio\">Don Julio Por Amor</a> campaign, we combined seeding, creator content and media amplification into one integrated push.",
      },
    ],
    approach: {
      heading: "How Anthem Amplify Turns Brands Into",
      headingHighlight: "Culture",
      lead: "India's creator and influencer marketing industry is valued at roughly ₹3,500 crore in 2026, projected to cross ₹5,000 crore by 2027 (Kofluence). E-commerce accounts for 23% of influencer spend, festive campaigns alone drove ₹900 crore last year. The brands winning in this space treat creator marketing, media buying and content production as one connected system, not three separate agency briefs. That is what Amplify is built for.",
      points: [
        {
          title: "Creators, Seeding and Media as One Campaign",
          desc: "Most brands run influencer outreach, product seeding and paid media as separate workstreams with separate agencies. We run them together. A seeding drop triggers creator content, which feeds into paid amplification, which drives more organic conversation. For the <a href=\"/services/por-amor-potluck-don-julio\">Don Julio Por Amor</a> campaign, seeding kits went out to 50+ creators, their content was amplified through partnership ads and page networks, and the whole thing ran as one timeline with shared reporting. One team, one dashboard, one set of learnings feeding back into the next wave.",
        },
        {
          title: "Culture-First Content, Not Brand-First Ads",
          desc: "Meme marketing, moment marketing and trend-led content work because they meet audiences where they already are. Our in-house meme studio tracks trending formats daily and ships same-day. We create content around festivals, cricket, Bollywood, pop culture and news cycles that people share because it is good content, not because it has a logo on it. Meme content averages 3 to 5x higher share rates than standard branded posts. Owned platforms like Food Talk India (1M+ followers) and Explorers Club give brands editorial credibility and direct audience access alongside paid campaigns.",
        },
        {
          title: "Events Become Content, Content Becomes Reach",
          desc: "Through <a href=\"/events-and-activations\">Events &amp; Activations</a>, we produce brand experiences, festivals, launches and <a href=\"/retail\">retail activations</a> across India. Amplify embeds creator teams, videographers and clipping editors directly into those moments. Content goes live the same day. A flagship launch in one city turns into weeks of Instagram Reels, YouTube Shorts and creator stories. Brands that pair events with real-time content see 40 to 60% higher post-event engagement. The physical moment and the digital reach are designed together from the start.",
        },
      ],
    },
  },
};

export function buildPillarSchemas(pillar: ServicePillar) {
  const url = `https://theanthem.in/${pillar.slug}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${pillar.titlePrefix} ${pillar.titleHighlight}`,
    description: pillar.metaDescription,
    url,
    provider: {
      "@type": "Organization",
      name: "Anthem",
      url: "https://theanthem.in",
    },
    areaServed: [
      "Delhi NCR",
      "Mumbai",
      "Bengaluru",
      "Hyderabad",
      "Pune",
      "Chennai",
      "Kolkata",
      "Jaipur",
      "Goa",
      "India",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${pillar.eyebrow} Services`,
      itemListElement: pillar.items.map((item) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: item.title,
          description: item.desc,
        },
      })),
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: pillar.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://theanthem.in",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: pillar.eyebrow,
        item: url,
      },
    ],
  };

  return { serviceSchema, faqSchema, breadcrumbSchema };
}
