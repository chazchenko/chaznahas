/* Case studies: data and HTML renderers, shared by the homepage grid and the /work/<id>/ pages.
   Moved from the inline script in index.astro. */
/* ================================================================
   PORTFOLIO DATA — one object per card.
   type: "case" (problem/solution/results) · "portfolio" (screenshots) · "hybrid" (both + funnel)
   Images live in img/<id>/ beside this page.
   draft:true items are layout templates and are hidden once real work exists.
   ================================================================ */
export const WORK = [
  { id:"bonte-filipidis", type:"hybrid",
    seoTitle:"Real Estate Meta Ads Case Study: 196 Leads at €5.89",
    seoDescription:"How rebuilding the ICP and Meta funnel for a Lisbon luxury real estate brand turned €1,154 of ad spend into 196 high-net-worth buyer leads at €5.89 each.",
    client:"Bonte Filipidis", cardName:"Real estate client in Portugal", sector:"Real estate", channels:["Meta ads","Lead gen"],
    cover:"/img/bonte-filipidis/cover.jpg", coverAlt:"Living room of a 3-bed apartment in Príncipe Real, Lisbon", coverTone:"#7a6a58",
    title:"Turning an audience of followers into", keyword:"property leads.",
    summary:"A founder-led luxury real estate brand in Lisbon had spent heavily building a following, but it wasn't bringing in buyers. Rebuilding the ICP and the Meta funnel around high-net-worth buyers produced 196 leads at an average of €5.89 each.",
    metric:{value:"196", label:"Leads at €5.89 average CPL"},
    meta:{Role:"Strategy, targeting & creative", Channel:"Meta ads (lead forms + follow campaigns)", Market:"Lisbon, Portugal", Offer:"Luxury apartments for sale"},
    results:[
      {value:"196", label:"Leads from Meta lead forms", note:"From €1,154 total ad spend"},
      {value:"€5.89", label:"Average cost per lead", note:"Across all 6 ad sets"},
      {value:"€3.49", label:"Best-performing ad", note:"Príncipe Real 3-bed carousel, 71 leads"},
      {value:"66.7k", label:"People reached", note:"171.5k impressions at a €6.73 CPM"}],
    problem:{h:"A big audience, the wrong audience", body:[
      "The founder had invested heavily in growing her following, but it wasn't producing enough leads, and the leads it did produce were poor quality.",
      "The diagnosis was an ICP problem. Her follow campaigns targeted the wrong locations and pulled in a high volume of unqualified traffic. Many people were following her for her looks, not because they were in the market for a property."]},
    funnelTitle:"Four layers, each with its own job",
    funnel:[
      {s:"Layer 1 · Build", t:"Audience building", d:"Follow campaigns using her top organic posts as creative, aimed at luxury-property interests, real estate investors and lookalikes of past clients."},
      {s:"Layer 2 · Prospect", t:"Cold lead campaigns", d:"Instant-form lead ads to high-net-worth buyers interested in real estate who had recently visited Portugal.", n:"114 leads · €4.65 CPL"},
      {s:"Layer 3 · Re-engage", t:"Engager retargeting", d:"Lead forms shown to post engagers, new followers and people who watched 95% of her videos.", n:"72 leads · €7.33 CPL"},
      {s:"Layer 4 · Close the loop", t:"Website retargeting", d:"Lead forms for people who visited her website in the last 30 days.", n:"10 leads · €9.68 CPL"}],
    solution:{h:"Fix who we talk to, then what we say", body:["Nothing was going to change until the right people saw the ads, so the work started with the customer, not the campaigns."],
      steps:[
        {t:"Defined the ICP properly", d:"High-net-worth buyers and property investors looking at Lisbon, not a broad social audience."},
        {t:"Repositioned from personal brand to agency brand", d:"The messaging moved from her personal brand to Bonte Filipidis, the boutique real estate agency, with her as its face. Content now leads with the properties and locations, which attracts buyers and investors rather than followers."},
        {t:"Rebuilt top-of-funnel audience building", d:"Her best-performing organic posts became the candidates for ad creative."},
        {t:"Launched cold lead campaigns to HNWIs", d:"Facebook lead forms with creative and audiences built for high-net-worth buyers."},
        {t:"Relaunched follow campaigns on the right people", d:"Targeting people interested in luxury property and real estate investment, plus lookalikes of past clients."},
        {t:"Added a retargeting layer", d:"Website visitors, new followers, engagers and 95% video viewers were retargeted with lead forms."}]},
    outcome:{h:"Where the leads came from", bullets:[
      "Cold prospecting did most of the work: the \"interest in real estate + recently visited Portugal\" audience on carousel produced 74 leads at €3.58, the cheapest in the account.",
      "Carousel beat video on the same budget: among post engagers it produced 45 leads at €5.87, against 27 at €9.77 for video.",
      "In the creative split test, the Príncipe Real 3-bed carousel brought in 71 leads at €3.49, while the Alcácer do Sal 2-bed brought in 3 at €5.89.",
      "Website retargeting was the most expensive at €9.68 per lead, but those leads come from people who had already looked at her listings."],
      body:["Over the campaign, €1,154 of ad spend produced 196 leads across six ad sets, at an average of €5.89 per lead."]},
    gallery:[
      {kind:"mobile", src:"/img/bonte-filipidis/instagram.jpg", title:"The repositioned brand", caption:"Bonte Filipidis on Instagram: the agency brand leads, with property reels and her as the face", url:""},
      {kind:"mobile", src:"/img/bonte-filipidis/ad.png", title:"The ad", caption:"Carousel lead ad for the Príncipe Real 3-bed, with an on-Facebook lead form", url:""},
      {kind:"wide", src:"/img/bonte-filipidis/adsets.png", title:"Ad sets", caption:"196 leads from €1,154 across cold prospecting, engager and visitor retargeting", url:"Meta Ads Manager · Ad sets"},
      {kind:"wide", src:"/img/bonte-filipidis/ads.png", title:"Creative split test", caption:"Príncipe Real 3-bed: 71 leads at €3.49, against 3 leads for Alcácer do Sal", url:"Meta Ads Manager · Ads"}] },
  { id:"dental-clinic-abroad", type:"hybrid",
    seoTitle:"DentalClinicAbroad Case Study: 700+ Dental Tourism Leads",
    seoDescription:"A quiz funnel, high-intent Google Ads and layered Meta campaigns took a new UK dental tourism brand from launch to 700+ patient leads and £352k clinic revenue.", related:"global-dental-collective",
    client:"DentalClinicAbroad", cardName:"Dental tourism consumer brand", sector:"Dental tourism", channels:["Google Ads","Meta ads"],
    cover:"/img/dca/cover.jpg", coverAlt:"DentalClinicAbroad landing page on a phone", coverTone:"#dff3f6",
    title:"Launching a dental tourism brand", keyword:"from zero.",
    summary:"A new UK consumer brand and comparison site needed patient leads to qualify and pass to its network of dental clinics in Turkey. A quiz funnel, high-intent search and a layered Meta programme took it from launch to 700+ leads.",
    metric:{value:"£352k", label:"Clinic revenue from 700+ patient leads"},
    meta:{Role:"Funnel, landing page & paid media", Channels:"Google Ads + Meta ads", Market:"UK patients → clinics in Turkey", Model:"Lead gen comparison site"},
    results:[
      {value:"323", label:"Google Ads conversions", note:"£28.93 per conversion on £9.34k spend"},
      {value:"398", label:"Meta leads at scale", note:"£19.28 blended across £7.7k spend"},
      {value:"109", label:"Fully qualified leads (Meta)", note:"Plus 188 prequalified at £10.29 each"},
      {value:"£352k", label:"Revenue generated for clinics", note:"From patients referred through DCA"}],
    problemLabel:"Challenge",
    problem:{h:"A new brand with no audience, no data and no trust", body:[
      "DentalClinicAbroad was launching as a new UK consumer brand and comparison site in the dental tourism space, starting from scratch.",
      "The goal was patient leads that DCA could qualify and distribute to its network of dental clinics in Turkey. That meant volume alone wasn't enough: every lead had to be a real person with real intent, at a cost the model could sustain."]},
    funnelTitle:"Capture intent, create demand, then qualify",
    funnel:[
      {s:"Capture · Google", t:"High-intent search", d:"Commercial and transactional keywords: treatment costs in Turkey and the best clinics to use.", n:"323 conv. · £28.93"},
      {s:"Create · Meta cold", t:"Cold audiences", d:"Creative angles tested side by side: savings, VIP experience, relief and confidence, lifestyle.", n:"398 leads · £19.28"},
      {s:"Recover · Meta warm", t:"Retargeting", d:"Warm audiences who had already visited the site, brought back to finish their enquiry.", n:"9 leads · £13.89"},
      {s:"Qualify · Funnel", t:"Quiz + phone validation", d:"A multi-step quiz scores intent and a validated number confirms a real person before leads go to clinics."}],
    solution:{h:"Build a funnel that qualifies, then feed it from both sides", body:["Leads were only worth something to the clinics if they were real and ready, so qualification was built into the funnel before any traffic was bought."],
      steps:[
        {t:"Built a multi-step quiz funnel", d:"I helped build the landing page around a multi-step quiz designed to prequalify intent before a patient becomes a lead."},
        {t:"Added phone number validation", d:"Fake and mistyped numbers are stopped at the form, so clinics only receive contactable patients."},
        {t:"Launched Google search on high-intent keywords", d:"Commercial and transactional searches from people looking up the cost of specific treatments in Turkey and the best clinics to use."},
        {t:"Ran cold and retargeting campaigns on Meta", d:"Balanced to find a healthy mix of blended cost per lead, lead volume and treatment plans proposed."}]},
    outcome:{h:"What the numbers showed", body:["The leads generated £352,000 in revenue for the partner clinics. Google captured people already searching. Meta created demand, with results tracked by qualification level: prequalified, qualified and website leads."],
      bullets:[
        "On Google, the \"Get a free quote today | Book your free consultations\" ad won the copy test: 1,806 clicks at an 8.22% CTR and an 8.42% conversion rate, giving 152 conversions at £28.25. The other variants converted at £37 to £54.",
        "On Meta, the scaling phase produced 188 prequalified leads at £10.29, 109 qualified leads at £35.83 and 101 website leads at £18.17.",
        "The SmartSaver angle drove the most prequalified volume (124 leads at £10.97). The VIP Experience videos held a 21% to 38% hook rate.",
        "In the early creative test, the person-led and standard single images converted at £14.55 to £14.88 per lead, while the comparison-table creative cost £31.85 to £50.21 and was switched off.",
        "Retargeting was the cheapest source: 9 leads at £13.89 each in a two-week test."]},
    gallery:[
      {kind:"raw", src:"/img/dca/landing-mobile.jpg", title:"Landing page", caption:"Mobile landing page leading into the multi-step quiz"},
      {kind:"wide", src:"/img/dca/google-overview.png", title:"Google Ads account", caption:"4.82k clicks, 323 conversions at £28.93 on £9.34k spend", url:"Google Ads · Overview"},
      {kind:"wide", src:"/img/dca/google-ads.png", title:"Search ad copy test", caption:"Free-quote ad: 152 conversions at an 8.42% conversion rate", url:"Google Ads · Ads"},
      {kind:"wide", src:"/img/dca/meta-scale.png", title:"Meta at scale", caption:"Prequalified, qualified and website leads by creative angle", url:"Meta Ads Manager · Ads"},
      {kind:"wide", src:"/img/dca/meta-creative-test.png", title:"Early creative test", caption:"Person-led and single-image creative beat the comparison table", url:"Meta Ads Manager · Ads"},
      {kind:"wide", src:"/img/dca/meta-retargeting.png", title:"Retargeting", caption:"9 website leads at £13.89", url:"Meta Ads Manager · Campaigns"}] },
  { id:"global-dental-collective", type:"hybrid",
    seoTitle:"Dental Event Meta Ads Case Study: 3.44x ROAS",
    seoDescription:"A rebuilt website and layered Meta prospecting and retargeting grew paid ticket sales for a dental industry event, returning 3.44x on ad spend.", related:"dental-clinic-abroad",
    client:"Global Dental Collective", cardName:"Dental industry event brand", sector:"Events", channels:["Meta ads","Website"],
    cover:"/img/gdc/cover.jpg", coverAlt:"The event website before and after the revamp, on mobile", coverTone:"#fff6f8",
    title:"Growing a dental industry event", keyword:"beyond organic.",
    summary:"A founder-led events brand for dental professionals had grown on organic reach and needed more paid ticket sales for its next event. A rebuilt website and a layered Meta programme followed, with Meta ads bringing in £2,518 of ticket sales at a 3.44x return.",
    metric:{value:"3.44x", label:"ROAS on ticket sales from Meta ads"},
    meta:{Role:"Website revamp & paid media", Channel:"Meta ads", Market:"UK dental professionals", Model:"Paid event tickets (e-commerce)"},
    results:[
      {value:"3.44x", label:"Return on ad spend", note:"£2,518 in ticket sales from £732 spend"},
      {value:"25", label:"Ticket purchases", note:"£29.29 per purchase"},
      {value:"127", label:"Adds to cart", note:"£5.77 each, with 74 checkouts started"},
      {value:"6.21x", label:"Best ad's ROAS", note:"FOMO poster: 6 purchases from £84"}],
    problemLabel:"Challenge",
    problem:{h:"Organic had built the brand. Growth needed more.", body:[
      "The founder had done a great job of building both his personal brand and the Global Dental Collective event brand organically. The challenge was to keep growing attendee numbers for the next event.",
      "The website was also outdated and built on Wix. It needed work on two fronts: brand positioning, and converting visitors into ticket buyers."]},
    funnelTitle:"From a better site to a full paid funnel",
    funnel:[
      {s:"Foundation · Site", t:"Website revamp", d:"Rebuilt from an outdated Wix site into a branded event site focused on getting people to buy tickets."},
      {s:"Prospect · Meta cold", t:"Cold audiences", d:"UK audiences layered with an interest in dentistry."},
      {s:"Convert · Meta warm", t:"Retargeting", d:"The brand's existing warm audiences and engagers, pushed to buy.", n:"25 sales · 3.44x ROAS"},
      {s:"Test · Creative", t:"Organic + fresh creative", d:"The most engaged organic content tested against new statics and video."}],
    solution:{h:"Fix the storefront, then send it buyers", body:["Paid traffic only pays off if the page converts, so the website came first and the campaigns were built around it."],
      steps:[
        {t:"Revamped the website", d:"Moved from an outdated Wix site to a site that positions the brand properly and makes buying a ticket simple. See the before and after below."},
        {t:"Launched prospecting and retargeting on Meta", d:"Cold campaigns to grow reach beyond the existing community, and retargeting to convert people who already knew the brand."},
        {t:"Combined organic winners with fresh creative", d:"The most engaged organic content was tested alongside new static and video ads."},
        {t:"Layered the targeting", d:"Cold audiences in the UK with an interest in dentistry, plus the brand's existing warm audiences."}]},
    outcome:{h:"What the campaigns delivered", body:["Across the two warm retargeting ad sets, £732 of spend produced 25 ticket purchases worth £2,518, a 3.44x return on ad spend."],
      bullets:[
        "The funnel moved people steadily toward purchase: 127 adds to cart at £5.77, 74 checkouts started at £9.90 and 25 purchases at £29.29.",
        "The second ad set, on a £10 daily budget, outperformed the first at £5: 15 purchases at £28.70 and a 3.98x ROAS, against 10 purchases at £30.18 and 2.66x.",
        "Static FOMO posters beat video. The \"50% of tickets left\" poster returned 6.21x (6 purchases from £84) and the \"70%\" poster 5.02x, while the testimonial video returned 2.17x."]},
    gallery:[
      {kind:"raw", src:"/img/gdc/before-after.jpg", title:"Before and after", caption:"The old Wix site (left) and the rebuilt site (right)", wide:true},
      {kind:"raw", src:"/img/gdc/after-mobile.jpg", title:"The new site", caption:"Mobile hero for the Dentorama event"},
      {kind:"video", video:"/img/gdc/reel.mp4", poster:"/img/gdc/reel-poster.jpg", title:"Video ad 1", caption:"Reel used in Meta creative testing"},
      {kind:"video", video:"/img/gdc/reel2.mp4", poster:"/img/gdc/reel2-poster.jpg", title:"Video ad 2", caption:"Talking-head video: one of the show's writers and performers introduces Dentorama"},
      {kind:"raw", src:"/img/gdc/poster.jpg", title:"Static ad", caption:"FOMO poster creative, the strongest performer"},
      {kind:"wide", src:"/img/gdc/adsets.png", title:"Ad sets", caption:"25 purchases and £2,518 in ticket sales at a 3.44x ROAS", url:"Meta Ads Manager · Ad sets"},
      {kind:"wide", src:"/img/gdc/ads.png", title:"Creative test", caption:"FOMO posters at 6.21x and 5.02x ROAS, against 2.17x for video", url:"Meta Ads Manager · Ads"}] },
  { id:"investors-club", type:"case",
    seoTitle:"Investors Club Case Study: 621% ROAS on Google Ads",
    seoDescription:"Sell-side, buy-side and competitor Google Search campaigns turned $5,221 of ad spend into $32.5K in success fees for an online business marketplace.",
    client:"Investors Club", cardName:"Online business marketplace", sector:"Marketplace", channels:["Google Ads"],
    coverArt:"ic",
    title:"Out-competing bigger marketplaces on a", keyword:"fraction of the budget.",
    summary:"A fast-growing marketplace for buying and selling profitable online businesses was up against far better-funded rivals. Google Search campaigns for sellers, buyers and competitor brand terms turned $5,221 of ad spend into $32.5K in success fees: a 621% return.",
    metric:{value:"621%", label:"Return on ad spend from success fees"},
    meta:{Role:"PPC strategy, landing pages & optimisation", Channel:"Google Search Ads", Market:"US, UK & Canada", Model:"Two-sided marketplace (success fees)"},
    results:[
      {value:"$32.5K", label:"Success fees earned", note:"621% return on $5,221 of ad spend"},
      {value:"$464.2K", label:"Total completed deals", note:"Businesses bought and sold through IC"},
      {value:"1,173", label:"Users acquired", note:"$4.45 each across four campaigns"},
      {value:"297", label:"Conversions from competitor terms", note:"Flippa and Empire Flippers searches"}],
    problemLabel:"Challenge",
    problem:{h:"A crowded market and a smaller budget", body:[
      "Investors Club is a rapidly growing online marketplace for buying and selling established, profitable businesses. It competes with well-funded players like Flippa, Empire Flippers and Motion Invest.",
      "The client had two goals: grow market share by driving more traffic to the site, and increase conversions by improving lead quality."],
      bullets:["A limited budget compared with competitors","Bespoke landing pages needed for each campaign","Results needed quickly to keep pace with a fast-moving market"]},
    solution:{h:"Win the searches that matter, then convert them", body:["The strategy was built on Google Search, where intent is highest, with a separate campaign and landing page for each audience."],
      steps:[
        {t:"Sell-side campaign", d:"Targeted sell-side keywords, sending owners to bespoke landing pages pitching why IC is the best place to sell."},
        {t:"Buy-side campaign", d:"Reached qualified buyers and investors actively looking for online businesses to acquire, including e-commerce businesses."},
        {t:"Competitor keyword campaigns", d:"Bid on competitor brand terms such as Flippa and Empire Flippers, taking clicks and conversions from the competition and growing IC's market share."},
        {t:"Bespoke landing pages", d:"A dedicated page for each campaign, so every visitor got a message matched to their needs."},
        {t:"Ongoing optimisation", d:"Performance was reviewed regularly and campaigns adjusted continuously to maximise return."}]},
    outcome:{h:"Small budget, outsized return", body:["Across four live campaigns, $5,221 of ad spend acquired 1,173 users. Those users completed $464.2K in deals, earning IC $32.5K in success fees, a 621% return on ad spend."],
      bullets:[
        "The sell-side campaign was the volume engine: 739.5 conversions at $1.57 each, from 8,782 clicks at a $0.13 CPC.",
        "The buyer campaign added 136.5 conversions at $5.31.",
        "The competitor campaigns converted best in the account. The Flippa campaign (US, UK and Canada) delivered 225 conversions at $7.07 with a 21.7% conversion rate, while still limited by budget. The Empire Flippers campaign (US) converted at 25.1%."]},
    gallery:[
      {kind:"wide", src:"/img/ic/google-ads.png", title:"Google Ads campaigns", caption:"Sell-side, buyer and competitor campaigns: $5,221 spend and 1,173 conversions", url:"Google Ads · Campaigns"}] },
  { id:"traininpink", type:"hybrid",
    seoTitle:"Traininpink Case Study: 3.1:1 LTV to CAC, Going Global",
    seoDescription:"How a paid, email and funnel programme took an Italian Pilates app international, acquiring subscribers at a 3.1:1 LTV to CAC across Meta, Google and Apple.",
    client:"Traininpink", cardName:"Wellness subscription app", sector:"Health & wellness", channels:["Meta ads","Google & Apple"],
    cover:"/img/tip/cover.jpg", coverAlt:"Pilates instructor on a tan background, from the app's homepage", coverTone:"#aa8867",
    title:"Taking a founder-led fitness app", keyword:"beyond Italy.",
    summary:"An Italian Pilates subscription app built on its founder's viral content had 45,000 subscribers at home and almost no awareness abroad. A paid, email and funnel programme amplified her content internationally and acquired subscribers at a 3.1:1 LTV to CAC ratio.",
    metric:{value:"3.1:1", label:"LTV to CAC on paid acquisition"},
    meta:{Role:"Head of Growth & Go-to-Market", Channels:"Meta, Google, Apple Search Ads, email", Markets:"Italy → US, UK & UAE", Model:"Subscription fitness app"},
    results:[
      {value:"3.1:1", label:"LTV to CAC ratio", note:"€35 CAC against a €110 LTV"},
      {value:"516k", label:"Social followers", note:"180k Instagram and 336k Facebook, with 30M+ views"},
      {value:"10k", label:"Newsletter subscribers in 2 months", note:"From zero, at CPLs as low as €0.80"},
      {value:"+39%", label:"Onboarding conversion", note:"From quiz and onboarding experiments"}],
    problemLabel:"Challenge",
    problem:{h:"Famous in Italy, unknown everywhere else", body:[
      "The app's 45,000 Italian subscribers were slowly declining, so growth had to come from new markets.",
      "The business is founder-led. The founder is a leading Italian creator in Pilates for lymphatic drainage, and the app built on her method includes workouts and nutrition plans. But outside Italy, nobody had heard of her or her product."]},
    funnelTitle:"Borrow her audience, build our own, then convert",
    funnel:[
      {s:"Build · Meta", t:"Audience building", d:"Her viral organic content amplified with paid follower and engager campaigns, targeting fitness, wellness and Pilates interests.", n:"€0.34 per follower"},
      {s:"Capture · Email", t:"Newsletter", d:"Promoted on Facebook and Instagram, then a 14-day nurture sequence soft-selling the app.", n:"10k subs · €0.80 CPL"},
      {s:"Prospect · Paid", t:"Cold & app campaigns", d:"Lookalikes of existing subscribers in the US, UK, UAE and more, plus Apple Search Ads and Google App campaigns."},
      {s:"Convert · Funnel", t:"Retargeting + onboarding", d:"Warm audiences retargeted into an optimised multi-step quiz and onboarding flow.", n:"+39% onboarding conversion"}],
    solution:{h:"Turn one creator's reach into an international growth engine", body:["The founder's content was the strongest asset the business had, so the plan was built around putting it in front of the right people abroad, then capturing and converting them."],
      steps:[
        {t:"Amplified her viral organic content with paid ads", d:"Audience-building campaigns (followers, engagers and more) targeting people interested in fitness, wellness and Pilates."},
        {t:"Launched warm audience campaigns", d:"Retargeted followers, engagers and video viewers to drive trials and subscriptions."},
        {t:"Built lookalikes and cold prospecting", d:"Lookalike audiences of existing subscribers across the US, UK, UAE and other markets."},
        {t:"Launched a newsletter with a 14-day nurture sequence", d:"Promoted on Facebook and Instagram, with a drip sequence that soft-sells the app."},
        {t:"Optimised the quiz and onboarding flow", d:"Ran experiments on the multi-step quiz and onboarding to lift conversion to paid."},
        {t:"Audited and fixed 30+ Klaviyo flows", d:"Repaired the lifecycle automations behind onboarding, nurture and retention."},
        {t:"Ran Apple Search Ads and Google App campaigns", d:"Captured app-store and search demand alongside paid social."}]},
    outcome:{h:"A profitable path into new markets", body:["Paid acquisition ran at a €35 CAC against a €110 LTV, a 3.1:1 ratio, inside a €1m paid media plan across Meta, Google, TikTok and Apple Search Ads."],
      bullets:[
        "Social audiences grew to 180k on Instagram and 336k on Facebook, with 30M+ combined views, at a cost per follower as low as €0.34.",
        "The newsletter went from zero to 10,000 subscribers in two months, at CPLs as low as €0.80.",
        "Experiments on the quiz and onboarding flow lifted web onboarding conversion by 39%.",
        "Organic traffic grew 32% month on month, and 30+ Klaviyo flows were audited and fixed."]},
    gallery:[
      {kind:"wide", src:"/img/tip/home.jpg", title:"Website", caption:"Homepage hero with the Black Friday offer", url:"traininpink.net"},
      {kind:"wide", src:"/img/tip/quiz.jpg", title:"Quiz onboarding", caption:"First step of the multi-step quiz that personalises each plan", url:"app.traininpink.net"},
      {kind:"mobile", src:"/img/tip/ad-audience-1.jpg", title:"Audience building", caption:"Organic video amplified with paid"},
      {kind:"mobile", src:"/img/tip/ad-audience-2.jpg", title:"Audience building", caption:"Educational content that grows followers"},
      {kind:"mobile", src:"/img/tip/ad-cold.jpg", title:"Cold prospecting", caption:"Free first class offer for new audiences"},
      {kind:"mobile", src:"/img/tip/ad-retargeting.jpg", title:"Retargeting", caption:"50% off the annual plan for warm audiences"},
      {kind:"wide", src:"/img/tip/email.jpg", title:"Email", caption:"Launch email for The Summer Reset challenge", url:"Klaviyo · Campaign"}] },
  { id:"sunswap", type:"hybrid",
    seoTitle:"Sunswap Case Study: £10.1M B2B Cleantech Pipeline",
    seoDescription:"How positioning, ABM, LinkedIn demand gen and AI-researched outbound contributed £10.1M in pipeline for a zero-emission transport refrigeration maker.",
    client:"Sunswap", cardName:"B2B cleantech manufacturer", sector:"B2B cleantech", channels:["ABM","LinkedIn"],
    cover:"/img/sunswap/cover.jpg", coverAlt:"Hero image from the redesigned website: a truck with a solar-powered refrigeration unit", coverTone:"#3b4a33",
    title:"Building the B2B growth engine behind a", keyword:"cleantech scale-up.",
    summary:"A British maker of zero-emission transport refrigeration needed to win cautious fleet operators and expand abroad. There was no single growth lever, so positioning, ABM, LinkedIn demand gen, conversion and AI-researched outbound were built as one system, contributing to £10.1M in pipeline.",
    metric:{value:"£10.1M", label:"Pipeline contributed by marketing"},
    meta:{Role:"Marketing strategy lead (consultant)", Channels:"ABM events, LinkedIn, SEO, outbound", Markets:"UK → Europe, LATAM & Australia", Model:"B2B hardware, enterprise fleets"},
    results:[
      {value:"£10.1M", label:"Pipeline contributed", note:"With £5.6M in closed revenue"},
      {value:"300+", label:"Units deployed", note:"Scaled from pre-production in under two years"},
      {value:"100", label:"Units in a single order", note:"An Australian deal sourced through organic inbound"},
      {value:"637K", label:"Search impressions in 6 months", note:"13.5K organic clicks, organic traffic +20% YoY"}],
    problemLabel:"Challenge",
    problem:{h:"New technology, conservative buyers, several markets at once", body:[
      "Sunswap makes battery and solar-powered refrigeration for refrigerated trucks and trailers, replacing diesel units. Its buyers are fleet operators and food retailers, where purchases are large, slow and decided by committees who can't risk a failed delivery.",
      "The company was moving from pre-production to scale while expanding from the UK into Europe, Latin America and Australia. Marketing had to build trust with a small number of high-value accounts, create demand in new markets and support distributors, all at the same time."]},
    funnelTitle:"Six workstreams, one growth system",
    funnel:[
      {s:"1 · Position", t:"Brand & messaging", d:"Outcome-led messaging: lower running costs, zero emissions, and proof from named customers."},
      {s:"2 · Target", t:"ABM & open days", d:"One-to-few events for target accounts in specific markets, from the UK Technology Centre to Spain."},
      {s:"3 · Create demand", t:"LinkedIn demand gen", d:"ICP-targeted campaigns plus paid amplification of press coverage and customer milestones."},
      {s:"4 · Convert", t:"Website & CRO", d:"Redesigned site with case studies and savings calculators to turn visits into qualified leads.", n:"13.5K clicks · 637K impr."},
      {s:"5 · Reach out", t:"AI-researched outbound", d:"Prospects enriched with AI research and packaged into hyper-personalised campaigns."},
      {s:"6 · Expand", t:"Markets & distributors", d:"Brand and marketing support for new markets and distribution partners.", n:"5+ countries"}],
    solution:{h:"Develop the strategy, then run every piece of it", body:["My role was to develop and refine the marketing strategy and make each workstream feed the others: positioning sharpened the ads, the ads filled the events, and the events and content gave sales a reason to talk to target accounts."],
      steps:[
        {t:"Developed the ABM strategy", d:"One-to-few open day events for target accounts in specific markets, alongside ICP-targeted demand gen campaigns on LinkedIn."},
        {t:"Refined the brand positioning and messaging", d:"Led with the outcomes fleets care about (lower running costs, zero emissions, uptime) and proof from customers such as Tesco, Ocado and Happy Egg."},
        {t:"Redesigned the website", d:"Rebuilt the site to position the brand and convert technical buyers."},
        {t:"Boosted MQLs through conversion optimisation", d:"Added case studies and savings calculators, ran LinkedIn demand gen, and amplified news coverage of major milestones to the ICP."},
        {t:"Built AI-driven GTM processes", d:"Prospecting, AI research to enrich prospect data, and hyper-personalised outbound campaigns for the sales team."},
        {t:"Supported expansion markets and distributors", d:"Marketing and brand support for new markets, including open days run with distribution partners."}]},
    outcome:{h:"What the system contributed to", body:["Growth came from all six workstreams working together rather than any single channel. Over the engagement, marketing contributed to £10.1M in pipeline and £5.6M in closed revenue as the company scaled from pre-production to 300+ units."],
      bullets:[
        "Sunswap units now run in fleets across the UK, France, the Netherlands, Chile and Australia, with open days extending into Spain.",
        "One of the largest deals in company history, a 100-unit order from Australia, came in through organic inbound.",
        "Organic search reached 637K impressions and 13.5K clicks over six months, with organic traffic up 20% year on year.",
        "The company's LinkedIn audience grew to 7,000+ followers, with AI-assisted distribution of thought-leadership content across customer-facing accounts."]},
    gallery:[
      {kind:"wide", src:"/img/sunswap/website.jpg", title:"Website redesign", caption:"New product page leading with outcomes and customer logos", url:"sunswap.co.uk"},
      {kind:"wide", src:"/img/sunswap/calculator.jpg", title:"Savings calculator", caption:"Lead-capture calculator showing fleets their cost and CO₂ savings", url:"sunswap.co.uk/calculator"},
      {kind:"wide", src:"/img/sunswap/case-study.jpg", title:"Case studies", caption:"Customer proof such as Happy Egg's 40-unit deployment", url:"sunswap.co.uk/case-studies"},
      {kind:"wide", src:"/img/sunswap/news.jpg", title:"News and announcements", caption:"Customer milestones published and amplified on LinkedIn", url:"sunswap.co.uk/blog"},
      {kind:"mobile", src:"/img/sunswap/ad-zero-emission.jpg", title:"Demand gen", caption:"ICP-targeted LinkedIn ad offering a demo unit trial"},
      {kind:"mobile", src:"/img/sunswap/ad-customers.jpg", title:"Positioning", caption:"Customer proof built into the creative"},
      {kind:"mobile", src:"/img/sunswap/ad-happy-egg.jpg", title:"Customer amplification", caption:"Promoting a named customer's results"},
      {kind:"mobile", src:"/img/sunswap/ad-fleetowner.jpg", title:"PR amplification", caption:"Paid promotion of FleetOwner coverage to the ICP"},
      {kind:"wide", src:"/img/sunswap/open-day-uk.jpg", title:"ABM: UK", caption:"Open day at the new Technology Centre for fleet operators, partners and officials", url:"sunswap.co.uk/blog"},
      {kind:"wide", src:"/img/sunswap/open-day-spain.jpg", title:"ABM: Spain", caption:"Open day in Spain, run with distribution partners", url:"Event page"},
      {kind:"wide", src:"/img/sunswap/organic.jpg", title:"Organic search", caption:"13.5K clicks and 637K impressions over six months", url:"Google Search Console"}] },
  { id:"template-case", draft:true, type:"case",
    client:"Case study template", sector:"Sector", channels:["Channel"],
    title:"How the result was", keyword:"achieved.",
    summary:"One or two lines on who the client is and the outcome, written for a prospect skimming the page.",
    metric:{value:"—", label:"Headline result"},
    meta:{Role:"Your role", Channels:"Channels used", Timeline:"Duration", Market:"Market"},
    results:[{value:"—",label:"Primary KPI",note:"Before → after"},{value:"—",label:"Secondary KPI",note:"Context"},{value:"—",label:"Volume or revenue",note:"Context"}],
    problem:{h:"Where the client started", body:["The situation before you came in: the goal, what wasn't working, and the numbers that proved it."]},
    solution:{h:"What I changed", body:["The strategy in one paragraph."], steps:[{t:"Step one",d:"The first thing you did and why."},{t:"Step two",d:"The second lever."},{t:"Step three",d:"How it was tested and scaled."}]},
    outcome:{h:"What it moved", body:["The results in context, with the time frame and what they meant for the business."]},
    gallery:[{kind:"desktop",caption:"Screenshot slot",url:"example.com"}] },
  { id:"template-portfolio", draft:true, type:"portfolio",
    client:"Portfolio template", sector:"Sector", channels:["Landing page"],
    title:"Landing page or website name", keyword:"",
    summary:"What the page is for, who it targets, and the conversion goal it was built around.",
    meta:{Role:"Design & build", Platform:"Builder or stack", Goal:"Conversion goal", Live:"Year"},
    gallery:[{kind:"desktop",caption:"Desktop, above the fold",url:"example.com"},{kind:"mobile",caption:"Mobile view",url:"example.com"}] },
  { id:"template-hybrid", draft:true, type:"hybrid",
    client:"Campaign template", sector:"Sector", channels:["Paid social","Funnel"],
    title:"The full campaign,", keyword:"end to end.",
    summary:"A campaign where the strategy, the pages and the results all need showing together.",
    metric:{value:"—", label:"Headline result"},
    meta:{Role:"Strategy & build", Channels:"Channels used", Timeline:"Duration", Market:"Market"},
    results:[{value:"—",label:"Primary KPI"},{value:"—",label:"Secondary KPI"},{value:"—",label:"Volume"}],
    problem:{h:"The brief", body:["What the client needed and the constraints."]},
    funnel:[{s:"Stage 1",t:"Traffic",d:"Channel and targeting"},{s:"Stage 2",t:"Landing page",d:"Offer and capture"},{s:"Stage 3",t:"Nurture",d:"Follow-up and qualification"},{s:"Stage 4",t:"Conversion",d:"Booked call or sale"}],
    solution:{h:"Campaign strategy", body:["How the pieces fit together."]},
    outcome:{h:"Results", body:["What the campaign delivered."]},
    gallery:[{kind:"desktop",caption:"Landing page",url:"example.com"},{kind:"desktop",caption:"Ad creative",url:""}] }
];

export const TYPES = {case:"Case study", portfolio:"Portfolio", hybrid:"Campaign"};
export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* Display order on the grid: ids listed here come first, in this order; anything else follows */
const ORDER = ["traininpink","sunswap","dental-clinic-abroad","bonte-filipidis","global-dental-collective","investors-club"];
const rank = w => { const i = ORDER.indexOf(w.id); return i < 0 ? ORDER.length : i; };
export const real = WORK.filter(w => !w.draft).sort((a,b) => rank(a) - rank(b));
export const items = real.length ? real : WORK;

/* drawn placeholder for a missing screenshot or cover */
const skeleton = (mobile) => `<svg viewBox="0 0 ${mobile?"300 560":"800 480"}" role="img" aria-label="Screenshot placeholder"><rect width="100%" height="100%" fill="#fdeef2"/><rect x="${mobile?24:48}" y="${mobile?40:56}" width="${mobile?180:420}" height="${mobile?22:34}" fill="#2a0f1f" opacity=".85"/><rect x="${mobile?24:48}" y="${mobile?74:104}" width="${mobile?240:520}" height="12" fill="#6a4a58" opacity=".35"/><rect x="${mobile?24:48}" y="${mobile?94:126}" width="${mobile?200:460}" height="12" fill="#6a4a58" opacity=".35"/><rect x="${mobile?24:48}" y="${mobile?126:168}" width="${mobile?150:190}" height="${mobile?40:46}" fill="#ff4f6d" stroke="#2a0f1f"/>${mobile?"":`<rect x="540" y="56" width="212" height="250" fill="#fff" stroke="#f0d6de"/><rect x="560" y="80" width="172" height="14" fill="#2a0f1f" opacity=".2"/><rect x="560" y="110" width="172" height="30" fill="#fff" stroke="#f0d6de"/><rect x="560" y="150" width="172" height="30" fill="#fff" stroke="#f0d6de"/><rect x="560" y="246" width="172" height="40" fill="#2a0f1f"/>`}<rect x="${mobile?24:48}" y="${mobile?210:350}" width="${mobile?252:704}" height="${mobile?120:90}" fill="#2a0f1f" opacity=".07"/></svg>`;

const ART = {
  ic: `<svg class="pf-cover-art" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="icg" cx=".85" cy=".05" r="1"><stop offset="0" stop-color="#e0245e" stop-opacity=".5"/><stop offset=".45" stop-color="#5a1a3a"/><stop offset="1" stop-color="#1a0812"/></radialGradient><linearGradient id="icb" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff9a1a"/><stop offset=".55" stop-color="#ff8a5c"/><stop offset="1" stop-color="#ff4f6d"/></linearGradient></defs><rect width="400" height="500" fill="url(#icg)"/><g font-family="Creato Display, Arial, sans-serif" fill="#fff6f8"><text x="40" y="84" font-size="12" opacity=".7">Conversions by campaign</text>${[["Sell-side",739.5],["Buyer",136.5],["Flippa",225],["Empire F.",72]].map(([n,v],i)=>{const h=v/739.5*100,x=40+i*82;return `<rect x="${x}" y="${222-h}" width="58" height="${h}" fill="url(#icb)"/><text x="${x}" y="${216-h}" font-size="12" font-weight="700">${v}</text><text x="${x}" y="238" font-size="11" opacity=".75">${n}</text>`}).join("")}<line x1="40" y1="222" x2="360" y2="222" stroke="#fff6f8" stroke-opacity=".3"/></g></svg>`
};
const cover = w => w.coverArt && ART[w.coverArt] ? ART[w.coverArt] : w.cover
  ? `<img src="${esc(w.cover)}" alt="${esc(w.coverAlt || w.cardName || w.client)}" loading="lazy" onerror="this.remove()">`
  : `<svg class="pf-cover-art" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="g${esc(w.id)}" cx=".8" cy=".1" r=".9"><stop offset="0" stop-color="#e0245e" stop-opacity=".55"/><stop offset=".5" stop-color="#5a1a3a"/><stop offset="1" stop-color="#1a0812"/></radialGradient></defs><rect width="400" height="500" fill="url(#g${esc(w.id)})"/><g transform="translate(60 70) rotate(-6)"><rect width="280" height="190" rx="10" fill="#fff6f8" opacity=".95"/><rect width="280" height="22" rx="10" fill="#2a0f1f" opacity=".2"/><rect x="20" y="42" width="150" height="16" fill="#2a0f1f" opacity=".8"/><rect x="20" y="68" width="200" height="8" fill="#2a0f1f" opacity=".25"/><rect x="20" y="84" width="170" height="8" fill="#2a0f1f" opacity=".25"/><rect x="20" y="108" width="80" height="24" fill="#ff4f6d"/></g></svg>`;

export function card(w){
  const tags = [TYPES[w.type], ...(w.channels||[]).slice(0,1), w.sector].filter(Boolean).slice(0,3);
  const hasMetric = w.metric && w.type !== "portfolio";
  return `<a class="cn-work-card" href="/work/${esc(w.id)}/" data-type="${esc(w.type)}">
    <div class="cn-work-photo" style="background-color:${esc(w.coverTone||"#5a1a3a")}">${cover(w)}</div>
    <div class="cn-work-tags">${tags.map((t,i)=>`<span class="cn-blog-tag${i?"":" pf-type"}">${esc(t)}</span>`).join("")}</div>
    <div class="cn-work-body"><h3 class="cn-work-client">${esc(w.cardName || w.client)}</h3>
      ${hasMetric ? `<span class="cn-work-metric">${esc(w.metric.value)}</span><span class="cn-work-label">${esc(w.metric.label)}</span>`
                  : `<span class="cn-work-metric is-title">${esc((w.title+" "+(w.keyword||"")).trim())}</span>`}
      <span class="cn-work-more"><b>${w.type==="portfolio"?"View project":"View case study"}</b> <span>→</span></span></div></a>`;
}

/* Homepage grid, rendered at build time. Filtering happens client-side by toggling cards on data-type. */
export function filtersHtml(){
  const counts = {all:items.length}; items.forEach(w => counts[w.type]=(counts[w.type]||0)+1);
  return [["all","All work"],["case","Case studies"],["portfolio","Portfolio"],["hybrid","Campaigns"]]
    .filter(([k]) => counts[k]).map(([k,l]) => `<button class="pf-filter" type="button" data-f="${k}" aria-pressed="${k==="all"}">${l}<span>${counts[k]}</span></button>`).join("");
}
export const draftNoteHtml = () => real.length ? "" :
  `<p class="pf-draft"><b>Draft</b> These three cards are layout templates, one per card type. They disappear as soon as the first real piece of work is added.</p>`;
export const gridHtml = () => items.map(card).join("");

const paras = a => (a||[]).map(p => `<p>${esc(p)}</p>`).join("");
const section = (label, s, extra="") => s ? `<div class="cf-section"><div><span class="cf-label">${label}</span></div><div><h2>${esc(s.h)}</h2><div class="cf-prose">${paras(s.body)}${s.bullets?`<ul>${s.bullets.map(b=>`<li>${esc(b)}</li>`).join("")}</ul>`:""}</div>${extra}</div></div>` : "";

function shot(g){
  if (g.video) return `<figure class="cf-shot video"><video class="cf-video" controls playsinline preload="none" poster="${esc(g.poster||"")}" aria-label="${esc(g.caption||"Video ad")}"><source src="${esc(g.video)}" type="video/mp4"></video>
    ${g.caption?`<figcaption><b>${esc(g.title||"")}</b>${g.title?" · ":""}${esc(g.caption)}</figcaption>`:""}</figure>`;
  const m = g.kind === "mobile";
  const media = g.src ? `<img src="${esc(g.src)}" alt="${esc(g.caption||"Screenshot")}" loading="lazy">` : skeleton(m);
  return `<figure class="cf-shot ${esc(g.kind||"desktop")}${g.wide?" sq":""}"><button type="button" class="cf-frame" data-src="${esc(g.src||"")}" data-cap="${esc(g.caption||"")}" ${g.src?"":"disabled"}>
    <span class="cf-bar"><i></i><i></i><i></i>${g.url?`<span>${esc(g.url)}</span>`:""}</span>${media}</button>
    ${g.caption?`<figcaption><b>${esc(g.title||"")}</b>${g.title?" · ":""}${esc(g.caption)}</figcaption>`:""}</figure>`;
}

export function viewHtml(w){
  const i = items.indexOf(w), next = items[(i+1) % items.length];
  const rel = w.related && w.related !== next.id ? items.find(x => x.id === w.related) : null;
  const tags = [TYPES[w.type], ...(w.channels||[]), w.sector].filter(Boolean);
  const isCase = w.type !== "portfolio";
  const steps = w.solution?.steps ? `<ol class="cf-steps">${w.solution.steps.map(s=>`<li><div><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></div></li>`).join("")}</ol>` : "";
  const funnel = w.funnel ? `<div class="cf-funnel${w.funnel.length===6?" six":""}">${w.funnel.map(f=>`<div class="cf-stage"><small>${esc(f.s)}</small><strong>${esc(f.t)}</strong><p>${esc(f.d)}</p>${f.n?`<span class="num">${esc(f.n)}</span>`:""}</div>`).join("")}</div>` : "";
  const gal = (w.gallery||[]).length ? `<section class="cf-band${isCase?" white":""}"><div class="wrap">
      <div class="cf-gal-head"><h2>${w.type==="portfolio"?"The":"Inside the"} ${esc(w.client)} <span class="cn-accent cn-gk cn-gk-ink">build.</span></h2>${w.gallery.length>1?`<div class="cf-gal-nav"><button type="button" data-dir="-1" aria-label="Previous screenshot" width="720" height="360" loading="lazy" decoding="async">←</button><button type="button" data-dir="1" aria-label="Next screenshot">→</button></div>`:""}</div>
      <div class="cf-gallery" tabindex="0" aria-label="Screenshots">${w.gallery.map(shot).join("")}</div>
      ${w.liveUrl?`<p style="margin:8px 0 0"><a class="cn-btn cn-btn-outline" href="${esc(w.liveUrl)}" target="_blank" rel="noopener">Visit the live page →</a></p>`:""}</div></section>` : "";

  return `
  <header class="cf-head cn-bg cn-bg-plum-glow cn-grain"><i class="cn-grain-fx"></i>
    <div class="wrap cf-head-inner"${isCase && w.results?' style="padding-bottom:168px"':""}>
      <a class="cf-back" href="/#work">← All work</a>
      <div class="cf-tags">${tags.map(t=>`<span class="cn-tag cn-tag-blush">${esc(t)}</span>`).join("")}</div>
      <h1 class="cf-title cf-title-client"><span class="cf-client">${esc(w.client)} ${isCase?"case study":"project"}</span> ${esc(w.title)}${w.keyword?` <span class="cn-accent cn-gk cn-gk-coral">${esc(w.keyword)}</span>`:""}</h1>
      <p class="cf-summary">${esc(w.summary)}</p>
      ${w.meta?`<dl class="cf-meta">${Object.entries(w.meta).map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`:""}
    </div>
  </header>
  ${isCase && w.results ? `<div class="cf-band" style="padding-top:0"><div class="wrap"><div class="cf-results">${w.results.map(r=>`<div class="cf-stat"><span class="cf-stat-num">${esc(r.value)}</span><span class="cf-stat-label">${esc(r.label)}</span>${r.note?`<span class="cf-stat-note">${esc(r.note)}</span>`:""}</div>`).join("")}</div></div></div>` : ""}
  ${isCase ? `<section class="cf-band"${w.results?' style="padding-top:8px"':""}><div class="wrap">
      ${section(w.problemLabel||"Problem", w.problem)}
      ${w.funnel ? `<div class="cf-section"><div><span class="cf-label">Funnel</span></div><div><h2>${esc(w.funnelTitle||"How the campaign flows")}</h2>${funnel}</div></div>` : ""}
      ${section("Solution", w.solution, steps)}
      ${section("Results", w.outcome)}
      ${w.quote?`<div class="cf-section"><div></div><blockquote class="cf-quote">“${esc(w.quote.text)}”<cite>${esc(w.quote.by)}</cite></blockquote></div>`:""}
    </div></section>` : (w.brief ? `<section class="cf-band"><div class="wrap">${section("Brief", w.brief)}</div></section>` : "")}
  ${gal}
  ${items.length>1?`<section class="cf-band"><div class="wrap cf-next">${rel?`<a class="np" href="/work/${esc(rel.id)}/"><small>Related case study</small><strong>${esc(rel.client)} →</strong></a>`:""}<a class="np" href="/work/${esc(next.id)}/"><small>Next project</small><strong>${esc(next.client)} →</strong></a><a class="cn-btn cn-btn-outline" href="/#work">All work</a></div></section>`:""}`;
}
