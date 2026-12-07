export const faqCategories = [
  {
    id: 'basics',
    title: 'About Necro IPTV',
    items: [
      { q: 'What is Necro IPTV?', a: 'Necro IPTV is an IPTV subscription service: live TV and an on-demand library delivered over your internet line instead of a cable or satellite signal. You sign in to a player app on your TV, stick, phone or computer, and the whole line-up loads from one login. Every common device has its own [setup guide](/installation/).' },
      { q: 'Is it written Necro IPTV or NecroIPTV?', a: 'Both spellings are used, and both mean this service. You will also see people type “Necro TV” or “necro iptv” in search. On this website we write it Necro IPTV.' },
      { q: 'What is included in a subscription?', a: 'Every plan has 50,000+ live channels and 200,000+ VOD movies and series, sorted by country and category, in 4K and Full HD, plus an EPG TV guide. The [channels page](/channels/) shows how the line-up is organised.' },
      { q: 'Do I need a dish, an aerial or a cable box?', a: 'No. Necro IPTV only needs your broadband. You need a [supported device](/devices/), a player app and the login we send you.' },
      { q: 'Can I test it for free?', a: 'Yes. Send a [free trial request](/free-trial/) and the team replies on WhatsApp with test access, so you can judge the picture on your own TV and line before paying.' },
      { q: 'Which regions is it made for?', a: 'Necro IPTV is built for homes in the USA, Canada and Europe, and the line-up includes channels from all over the world. Live elsewhere? [Ask the team](/contact/) first and you will get an honest answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'Which plan lengths are available?', a: 'Plans last 3, 6 or 12 months, each with 1, 2 or 3 screens streaming at once. The [pricing page](/pricing/) lists every price with its monthly equivalent.' },
      { q: 'What counts as a screen?', a: 'A screen is one device playing at a given moment. Install the app on as many devices as you like; your plan sets how many can play together.' },
      { q: 'Is a two-screen plan cheaper than two single plans?', a: 'Yes. A two-screen plan costs 10% less than two one-screen plans of the same length, which suits couples and families.' },
      { q: 'Can I add a screen or renew later?', a: 'Normally yes. [Message the team](/contact/) with your plan details and we will explain how to add a screen or renew.' },
      { q: 'Does my plan renew by itself?', a: 'No. The website stores no card details, so nothing renews automatically. You choose when to renew, in the WhatsApp chat.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices can I use?', a: 'Amazon Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. See the [devices page](/devices/).' },
      { q: 'Which player app should I choose?', a: 'It depends on your device. When you order, the team names a player that runs well on your model today, and the [getting started help](/support/getting-started/#choosing-a-player) explains the choice.' },
      { q: 'Does it work while I travel?', a: 'Yes. The login works on any internet connection, at home or abroad, as long as you stay within your plan’s screen count.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and signing in',
    items: [
      { q: 'How do I receive my login?', a: 'After your order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address on WhatsApp. The [login help](/support/getting-started/#what-you-receive) explains each type.' },
      { q: 'Is setup difficult?', a: 'No. Install a player, type the details and wait for the first sync. Each [setup guide](/installation/) takes a few minutes, and the team can talk you through it live.' },
      { q: 'Is there a TV guide?', a: 'Yes. The EPG is included and shows what is on now and next in apps that support it. If it looks empty, see [this fix](/support/troubleshooting/#empty-guide).' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your choice from the [pricing page or the order form](/order/). The team confirms the payment options and activates your line in the WhatsApp chat. No payment is taken on this website.' },
      { q: 'What if it does not work for me?', a: 'If a technical fault stops you watching and the team cannot solve it within 5 days of purchase, you can request a refund. The conditions are in the [refund policy](/refund-policy/).' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'How fast should my internet be?', a: 'Roughly 10 Mbps per screen for Full HD and 25 Mbps or more for 4K. A cable to the router is steadier than Wi-Fi. The [buffering guide](/blog/stop-iptv-buffering/) covers every check.' },
      { q: 'A channel will not load. What should I do?', a: 'Open two other channels to rule out your connection, restart the app, then [send us the channel name](/contact/). The [troubleshooting page](/support/troubleshooting/) has more fixes.' },
      { q: 'When can I reach support?', a: 'At any hour. People answer WhatsApp messages 24/7 about setup, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[1],
  faqCategories[5].items[0],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Does the trial cost anything?', a: 'No. Testing Necro IPTV is free and you never enter card details. The team sends your test access on WhatsApp.' },
  { q: 'What should I test?', a: 'Live channels, the TV guide and the picture on your own device and connection. List the channels that matter most in the form, and read the [plan guide](/blog/pick-iptv-plan/) for other checks worth making.' },
  { q: 'What happens when the trial ends?', a: 'Nothing is charged. If you like it, pick a [plan](/pricing/) and the team activates it.' },
  { q: 'Can I trial on a MAG box?', a: 'Yes. Choose “MAG portal” in the form, then send the MAC address from the label under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'What is a credit worth?', a: 'One credit equals one month of service for one client connection. A 12-month single-screen line uses 12 credits, and a 3-month two-screen line uses 6.' },
  { q: 'Who sets my clients’ prices?', a: 'You do. Charge what suits your market. The [profit calculator](/reseller/#calculator) gives a quick margin estimate.' },
  { q: 'How do I get panel access?', a: 'Choose a credit pack and send the request on WhatsApp. Once payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I see the panel before buying?', a: 'Yes. Ask for a demo on WhatsApp and the team will show you how lines are created and renewed.' },
  { q: 'Who supports my clients?', a: 'You are their first contact. Necro IPTV supports you, the reseller, on WhatsApp 24/7, and your clients can use the free public [setup guides](/installation/).' },
];
