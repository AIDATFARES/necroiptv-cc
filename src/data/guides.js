import { devices } from './devices';

/**
 * Setup guides, one per supported device.
 * The steps are app-neutral on purpose: the Necro IPTV team tells each customer
 * which login type applies (Xtream Codes, M3U playlist or MAG portal) and which
 * player runs best on their hardware today.
 */

const loginStep = {
  title: 'Enter your Necro IPTV details',
  body: 'Use the [login type](/support/getting-started/#what-you-receive) we sent you: Xtream Codes (server address, username, password) or an M3U playlist link. Type slowly, because logins are case-sensitive and one trailing space after the password is the most common reason for a “login failed” message.',
};

const firstLoadStep = {
  title: 'Let the first sync finish',
  body: 'The first sign-in downloads the channel list and the TV guide, which can take a minute or two. When it ends, open a group, start a channel and star the ones you watch daily so they appear first.',
};

const sharedRequirements = [
  'A Necro IPTV plan or free trial, with the login we sent you on WhatsApp',
  'A steady internet connection (a network cable beats Wi-Fi on a TV)',
  'A little free storage for one player app',
];

const sharedFixes = [
  {
    q: 'The app says the login is wrong',
    a: 'Type the details by hand instead of pasting. Watch for capital letters and the digit 0 against the letter O, and check that the server address starts with “http://” and ends with its port. Still no luck? Send a screenshot through the [contact page](/contact/).',
  },
  {
    q: 'Channels stutter or stop',
    a: 'Restart the device and the router, use a cable where you can and pause big downloads on the network. Also make sure you are inside the screen limit of [your plan](/pricing/). The [buffering guide](/blog/stop-iptv-buffering/) walks through every check.',
  },
  {
    q: 'The TV guide stays empty',
    a: 'Guide data can land a few minutes after the first login. If it stays blank, look for “Refresh EPG” or “Update guide” in the settings. More fixes are on the [troubleshooting page](/support/troubleshooting/#empty-guide).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick turns almost any TV with an HDMI port into a screen for Necro IPTV. Download a single player from the Amazon Appstore, enter your [login](/support/getting-started/#what-you-receive) once, and the channel list is waiting every time you switch on.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition TV signed in to an Amazon account'],
    steps: [
      { title: 'Open Find, then Search', body: 'On the Fire TV home screen, highlight Find and select Search. You can also hold the microphone button and say the name of the player our team suggested.' },
      { title: 'Download the player', body: 'Open the app page, press Get (or Download) and wait until the button changes to Open. Unsure which player to choose? [Ask us](/contact/) before installing.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player lags or closes by itself', a: 'Go to Settings → Applications → Manage Installed Applications, pick the player and choose Clear cache, then Force stop. Restart the stick from Settings → My Fire TV. A nearly full stick is the usual cause, so delete apps you no longer use.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, Chromecast with Google TV and the NVIDIA Shield all fetch players straight from Google Play. After the first sign-in, Necro IPTV behaves like a built-in TV app, and the same login also runs on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Start Google Play', body: 'On Google TV, open the Apps tab and choose Search for apps. On older Android TV models, launch the Google Play Store from the apps row.' },
      { title: 'Install the player', body: 'Search for the player our team recommended (the [getting started help](/support/getting-started/#choosing-a-player) explains the choice), press Install, then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app freezes on its start screen', a: 'Open Settings → Apps, select the player and clear its cache and storage. Restart from Settings → System → Restart, then sign in again.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen and have a store full of IPTV players. Some let you type your Necro IPTV login on the TV; others show a device code that you activate on the player’s website. [LG owners](/installation/lg-tv/) follow almost the same route.',
    requirements: ['A Samsung Smart TV (Tizen) that is online and signed in to a Samsung account'],
    steps: [
      { title: 'Open Apps in Smart Hub', body: 'Press Home on the remote, go to Apps and use the magnifier to search for the player our team named.' },
      { title: 'Install and launch it', body: 'Select Install, then Open. If the app displays a device ID or MAC address instead of a login form, write it down for the next step.' },
      { title: 'Activate the TV, or sign in', body: 'For apps with a device code, visit the player’s website on a phone or computer, enter the code and add your Necro IPTV M3U link or Xtream details there. Other apps accept the login on the TV itself. You can also send the code to the [team](/contact/) and we will check it.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is not in the store', a: 'App lists differ by country and model year. Ask us for an alternative that runs on your set, or plug a [Firestick](/installation/firestick/) into an HDMI port as a simple workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG TVs run webOS and the LG Content Store. Install a player from there and Necro IPTV streams directly on the TV with no extra box. The steps are close to those for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store (just called Apps on some models).' },
      { title: 'Get the player', body: 'Search for the player we recommended, choose Install and start it from the launcher bar once it finishes.' },
      { title: 'Register the TV, or sign in', body: 'If the app shows a MAC address or device key, register it on the player’s website together with your Necro IPTV playlist. If not, type the login on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Sport looks jerky', a: 'Switch off TruMotion (motion smoothing) in the picture menu and use a network cable if possible. The [buffering guide](/blog/stop-iptv-buffering/) explains why wired is steadier.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, Necro IPTV plays inside an App Store player driven by the Siri Remote, which makes one of the tidiest living-room setups. Other devices are covered in the [setup guides](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K on a current version of tvOS'],
    steps: [
      { title: 'Open the App Store', body: 'From the home screen, open the App Store and choose Search.' },
      { title: 'Download the player', body: 'Find the player we suggested, select Get and open it when the download ends.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not open after a tvOS update', a: 'Hold the TV button and pick Restart, or use Settings → System → Restart. If it still fails, delete and reinstall the app, and [tell us](/contact/) if it happens again.' },
    ],
  },
  mag: {
    intro:
      'MAG boxes need no app. They load Necro IPTV from a portal that recognises the box by its MAC address. We link the box to your plan and send a [portal address](/support/getting-started/#what-you-receive) to type into the settings.',
    requirements: ['A MAG box connected to your TV and the internet', 'The MAC address on the sticker under the box (usually starting 00:1A:79)'],
    steps: [
      { title: 'Send us the MAC address', body: 'Message the MAC address from the sticker to Necro IPTV [on WhatsApp](/contact/). We attach it to your plan and reply with your portal URL.' },
      { title: 'Find the portal settings', body: 'On the box, go to Settings → System settings → Servers → Portals.' },
      { title: 'Add the portal', body: 'Name Portal 1 “Necro IPTV”, enter the portal URL exactly as sent and press OK to save.' },
      { title: 'Restart the box', body: 'Select Restart portal, or unplug the box for ten seconds. The Necro IPTV channel list loads while it boots.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” appears at start-up', a: 'Compare the MAC address you sent with the sticker one character at a time, look for typos in the portal URL and restart. The [login help](/support/getting-started/#what-you-receive) explains portal logins.' },
    ],
  },
  iphone: {
    intro: 'With an App Store player, Necro IPTV goes wherever you do on iPhone and iPad: the kitchen, the garden or a hotel abroad. At home it pairs nicely with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS version'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: show it on the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Center and choose Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: 'Open Settings → Mobile Data (Cellular) and allow the player to use it. Live TV uses a lot of data, and the [buffering guide](/blog/stop-iptv-buffering/) has ideas for keeping usage down.' },
    ],
  },
  android: {
    intro: 'Google Play has many IPTV players for Android phones and tablets, so Necro IPTV can follow you anywhere with a [steady connection](/blog/stop-iptv-buffering/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Get a player', body: 'Open Google Play, search for the player we recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon during playback to send the channel to your TV.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen turns off', a: 'Go to Settings → Apps → your player → Battery and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC, install a dedicated IPTV player from the Microsoft Store or open your playlist in a media player such as VLC. The [Mac guide](/installation/mac/) is almost identical.',
    requirements: ['A PC running Windows 10 or Windows 11'],
    steps: [
      { title: 'Choose a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, sign in as described in the next step. In VLC, choose Media → Open Network Stream, paste your [M3U link](/support/getting-started/#what-you-receive) and press Play.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, press Ctrl + L to see the whole playlist. A dedicated IPTV player adds groups, favourites and the TV guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays just one channel', a: 'Open View → Playlist (Ctrl + L) to list all channels and switch between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch Necro IPTV in a native Mac App Store player or open the playlist in VLC, exactly as on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent macOS version'],
    steps: [
      { title: 'Choose a player', body: 'Install the player we recommended from the Mac App Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, enter your Necro IPTV login. In VLC, choose File → Open Network, paste your [M3U link](/support/getting-started/#what-you-receive) and click Open.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, open Window → Playlist to see every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS blocks the app', a: 'Apps from outside the App Store may need approval in System Settings → Privacy & Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if you are unsure.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player is best on ${d.short}?`,
          a: 'Player apps change often, so the [Necro IPTV team](/contact/) names one that runs well on your exact model today. Ask on WhatsApp any time.',
        },
        {
          q: `Does one plan cover ${d.short} and my other devices?`,
          a: 'Yes. Put the player on every device you own. How many can stream together depends on the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
