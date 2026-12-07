/**
 * Support centre: topics and short articles.
 * Each topic has its own page (/support/<id>/); articles are anchored
 * sections (#<slug>) so search results can jump straight to them.
 * Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'Necro IPTV | Getting Started: Order, Login and Setup',
    metaDescription: 'Necro IPTV: the best IPTV subscription, explained step by step. Order, get your Xtream, M3U or MAG login and watch 50,000+ channels with 24/7 help.',
    intro: 'Everything for day one, from choosing a plan to the first channel on your screen.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How ordering works',
        body: [
          'Pick your screens and months on the [pricing page](/pricing/) or use the [order form](/order/). Both open WhatsApp with your choice already written, so all you do is press send.',
          'A team member replies in the chat, confirms the price and the way to pay, then switches your line on. The website itself never takes a payment.',
        ],
      },
      {
        slug: 'what-you-receive',
        title: 'Which login you will receive',
        body: [
          'You get one of three login types: **Xtream Codes** (server address, username and password), an **M3U playlist link**, or a **MAG portal** address for MAG boxes.',
          'Xtream Codes suits most modern players best, because it brings the groups, the TV guide and the VOD library in one go. An M3U link is a plain playlist that works almost everywhere, though some apps load the guide separately. A MAG portal is only for MAG boxes. Not sure which one your app wants? Ask us before you install anything.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Choosing a player app',
        body: [
          'Necro IPTV runs inside third-party player apps, and the best choice depends on your device. The team names a player that works well on your model right now.',
          'Once it is installed, follow the [guide for your device](/installation/). You can install the player on several devices, and your plan decides how many of them play together.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Your first sign-in',
        body: [
          'Type the details exactly as we sent them: logins are case-sensitive and a trailing space triggers an error. The first sync downloads the channel list and guide, which can take a minute or two.',
          'When it ends, star the channels you watch every day so they show up first.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial works',
        body: [
          'Fill in the [free trial form](/free-trial/) with your device, your player and the channels you care about. It opens WhatsApp with your answers ready to send.',
          'The team sends trial access in the chat. It costs nothing, and you choose a plan only if you like what you see. The [plan guide](/blog/pick-iptv-plan/) lists what is worth testing.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'Necro IPTV | Fixes for Buffering, Login and Guide Errors',
    metaDescription: 'Necro IPTV troubleshooting: quick fixes for buffering, a rejected login, an empty TV guide, a dead channel or a crashing app, plus 24/7 WhatsApp help.',
    intro: 'Quick fixes for the problems we meet most. If none of them works, the team is on WhatsApp day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels buffer or freeze',
        body: [
          'Restart the device and the router, then try a network cable instead of Wi-Fi. Pause downloads, game updates and other streams in the house.',
          'Also check that you are within your plan’s screen limit: a phone or second TV left playing counts too. The [buffering guide](/blog/stop-iptv-buffering/) goes through every step in order.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The player rejects the login',
        body: [
          'Retype the details by hand. Look for capital letters, the digit 0 against the letter O, and a missing “http://” or port number in the server address.',
          'If the error stays, send a photo of it to the [team](/contact/). We can check your line and resend the details.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide is empty',
        body: [
          'Guide data often arrives a few minutes after the first sign-in. Find “Refresh EPG” or “Update guide” in the player settings and run it once.',
          'Some players load the guide only with an Xtream Codes login. If you use an M3U link, ask whether switching login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'One channel will not start',
        body: [
          'Open two or three other channels. If they play, the problem is limited to that channel, so send us its exact name and group.',
          'If nothing plays, restart the player and the router and follow the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick, a full stick is the usual culprit.',
          'If it still crashes, reinstall the player or ask the team for another app that suits your hardware.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'Necro IPTV | Billing Help: Renewals, Screens and Refunds',
    metaDescription: 'Necro IPTV billing help: how renewals, extra screens and the 5-day refund work. Plans from $35 for 1 to 3 screens, with no automatic renewal.',
    intro: 'Renewals, upgrades, refunds and keeping your login safe.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing a plan',
        body: [
          'Plans never renew by themselves, because this website stores no card details. Message the team before your plan ends and choose the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding a screen',
        body: [
          'Need one more screen? Send your current plan details to the [team](/contact/) and we will explain how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Refunds',
        body: [
          'If a technical fault stops you watching and support cannot solve it within 5 days of purchase, you can ask for a refund. The exact terms are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login is for your own household. Do not post it online or hand it to people outside your home: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
