/** Marketing content blocks. Every claim in this file must stay accurate for Necro IPTV. */

/** Content sections (home page + /channels/). Only the confirmed totals are published, no per-section counts. */
export const categoryTabs = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Kids & family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football, league by league', text: 'Weekend rounds, European cups and national-team windows, each kick-off listed in the guide before it starts.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NBA, NHL, MLB and NFL nights', text: 'Big sports networks plus game-by-game channels, so one match is easy to spot on a crowded evening.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Racing and fight cards', text: 'Grand prix weekends, boxing nights and MMA events sit in their own groups while they air.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A film library that keeps going', text: 'Fresh releases, old favourites and genre shelves across 200,000+ VOD titles, with poster, rating and synopsis.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Whole series, season by season', text: 'Start at episode one or pick up where you stopped: every show is split into seasons and episodes.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'Ultra HD shelves', text: '4K channels and titles are grouped apart, with Full HD copies close by for slower lines or older screens.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News from home and abroad', text: 'National and international bulletins running all day, plus live coverage when something breaks.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'Major networks and their regional stations, sorted by city, each showing what is on now and next.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Docs, music and lifestyle', text: 'Travel, food, nature, reality and music channels for the nights without a big fixture.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Kids’ channels', text: 'Cartoon and children’s channels have their own groups, and most apps let you keep them apart from the rest.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Family movie night', text: 'Animated features and all-ages films in the VOD library for a weekend afternoon on the sofa.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'TV from where you come from', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, handy for bilingual homes.' },
];

export const steps = [
  { n: 1, title: 'Choose screens and months', text: 'Pick 1, 2 or 3 screens and a 3, 6 or 12-month plan on the [pricing page](/pricing/). Prefer to test first? Ask for a [free trial](/free-trial/).', href: '/pricing/', cta: 'Compare the plans' },
  { n: 2, title: 'Message us on WhatsApp', text: 'Your choice opens as a ready-written chat. Once payment is agreed, your [Xtream, M3U or MAG details](/support/getting-started/#what-you-receive) arrive in the same conversation.', href: '/order/', cta: 'Use the order form' },
  { n: 3, title: 'Sign in and start watching', text: 'Open the [setup guide for your device](/installation/), enter the login and the channel list loads. If something looks off, a person answers.', href: '/installation/', cta: 'Find your device guide' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

/**
 * Real player screenshots supplied by the owner: app title bar cropped,
 * upscaled to 1920px wide and served without re-compression.
 * Captions describe only what is visible; channels come from all over the world.
 */
export const screenFilters = [
  { id: 'all', label: 'All' },
  { id: 'sport', label: 'Live sports' },
  { id: 'live', label: 'Live TV & news' },
  { id: 'vod', label: '4K movies & series' },
];

const S = (name) => `/images/player/${name}.webp`;

/** Size of each processed screenshot. */
const SIZE = {
  'np-netflix-4k-series': [1920, 952], 'np-anime-library': [1920, 951], 'np-disney-series': [1920, 951],
  'np-college-football-live': [1920, 951], 'np-nba-summer-league': [1920, 946], 'np-mlb-at-bat': [1920, 946],
  'np-general-news-hour': [1920, 947], 'np-world-news-live': [1920, 950], 'np-sports-studio-talk': [1920, 946],
  'np-f1-paddock': [1920, 946], 'np-ucl-replay-night': [1920, 952], 'np-ucl-replay-day': [1920, 950],
  'np-hbo-drama': [1920, 918], 'np-abc-morning-show': [1920, 980], 'np-cbs-saturday-feature': [1920, 971],
  'np-tsn-hockey': [1920, 968],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

export const screens = [
  { id: 'hockey', cat: 'sport', tag: 'Hockey', image: S('np-tsn-hockey'), title: 'Live NHL with the day’s schedule below', text: 'A hockey game fills the player, the sports group runs down the left and a timeline of upcoming shows sits underneath.' },
  { id: 'series-4k', cat: 'vod', tag: '4K series', image: S('np-netflix-4k-series'), title: 'Series in a 4K poster wall', text: 'An Ultra HD series section where every tile carries artwork, a year and a rating, beside a long list of groups.' },
  { id: 'morning', cat: 'live', tag: 'Networks', image: S('np-abc-morning-show'), title: 'One network, station after station', text: 'Local stations of a big network listed by city, a morning show on air and the programme timeline across the bottom.' },
  { id: 'gridiron', cat: 'sport', tag: 'Football', image: S('np-college-football-live'), title: 'College football on a Saturday', text: 'A game at the line of scrimmage on a sports network, with the neighbouring channels naming other matchups.' },
  { id: 'anime', cat: 'vod', tag: 'Anime', image: S('np-anime-library'), title: 'An anime shelf with hundreds of titles', text: 'Long-running favourites next to recent seasons in a poster grid, each tile dated and rated.' },
  { id: 'replay-night', cat: 'sport', tag: 'Soccer', image: S('np-ucl-replay-night'), title: 'European club football on replay', text: 'A replay channel with the match clock and score in the corner and numbered replays listed beside the picture.' },
  { id: 'drama', cat: 'live', tag: 'Premium', image: S('np-hbo-drama'), title: 'Prestige drama channels', text: 'A premium entertainment group, its channels listed on the left and a period drama playing in the preview.' },
  { id: 'baseball', cat: 'sport', tag: 'Baseball', image: S('np-mlb-at-bat'), title: 'A separate channel for each ball game', text: 'A baseball package where every game has its own channel, named after the teams and the first pitch.' },
  { id: 'family-series', cat: 'vod', tag: 'Family', image: S('np-disney-series'), title: 'Animated and family series', text: 'A family section sorted by date added, mixing live-action and cartoon shows across the grid.' },
  { id: 'paddock', cat: 'sport', tag: 'Motorsport', image: S('np-f1-paddock'), title: 'Race weekend in the paddock', text: 'A motorsport group with channels in several languages, here showing a pre-race interview.' },
  { id: 'bulletin', cat: 'live', tag: 'News', image: S('np-general-news-hour'), title: 'Entertainment channels at bulletin time', text: 'A general entertainment group where each channel shows its current programme, with an evening bulletin on screen.' },
  { id: 'hoops', cat: 'sport', tag: 'Basketball', image: S('np-nba-summer-league'), title: 'Basketball, one channel per game', text: 'An NBA package with a channel for every game and the player showing the end screen of a summer-league match.' },
  { id: 'world-news', cat: 'live', tag: 'World news', image: S('np-world-news-live'), title: 'Round-the-clock world news', text: 'A news section whose channels each show their live programme next to the picture.' },
  { id: 'replay-day', cat: 'sport', tag: 'Soccer', image: S('np-ucl-replay-day'), title: 'Full football matches to rewatch', text: 'Another replay channel, with an afternoon fixture running and the scoreline at the top of the frame.' },
  { id: 'feature', cat: 'live', tag: 'Local TV', image: S('np-cbs-saturday-feature'), title: 'A weekend feature on a regional station', text: 'A local station airing a Saturday travel piece, the next shows lined up in the guide below.' },
  { id: 'studio', cat: 'sport', tag: 'Sports TV', image: S('np-sports-studio-talk'), title: 'Numbered premium sports channels', text: 'A premium sports package listed channel by channel, with a studio analysis show on air.' },
];

/** Poster strip (home page). Artwork only, no captions: the strip is decoration for the VOD library. */
export const posterImages = Array.from({ length: 21 }, (_, i) => `/images/posters/np-${String(i + 1).padStart(2, '0')}.webp`);

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp support' },
  { icon: 'globe', value: 'USA · CA · EU', label: 'regions served' },
];

export const features = [
  { icon: 'spark', title: '4K where the stream has it', text: 'Many channels and titles play in 4K Ultra HD and the rest in Full HD. The result also depends on the device and on [your internet connection](/blog/stop-iptv-buffering/).' },
  { icon: 'epg', title: 'A proper TV guide', text: 'The EPG loads in supported apps, so you can see tonight’s schedule at a glance instead of flicking through channels. [Why a guide is sometimes empty](/support/troubleshooting/#empty-guide).' },
  { icon: 'devices', title: 'Nothing new to buy', text: 'Install a player app on a [device you already own](/devices/): Fire TV, Smart TV, Apple TV, MAG, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three ways to sign in', text: 'Xtream Codes, an M3U link or a MAG portal, whichever your app prefers. The [login help](/support/getting-started/#what-you-receive) explains the difference.' },
  { icon: 'grid', title: 'Sorted so you can find things', text: 'Sport, news, films, kids and world TV are grouped by type and country, which keeps the [channel line-up](/channels/) browsable.' },
  { icon: 'screens', title: 'One to three live screens', text: 'You decide how many devices stream together. Install the app as often as you like; the [plan’s screen count](/pricing/) is what plays at once.' },
  { icon: 'chat', title: 'People, not a chatbot', text: 'Write to the [support team](/support/) at any hour. Someone checks your setup and answers with a concrete fix.' },
  { icon: 'gift', title: 'Free trial on request', text: 'Ask for a [free trial](/free-trial/) and judge the picture on your own TV and line before you pay.' },
];

/** Short reassurances shown with the plans. */
export const promises = [
  { icon: 'gift', title: 'Try before you pay', text: 'Ask for a [free trial](/free-trial/) and see Necro IPTV on your own screen first.' },
  { icon: 'plans', title: 'Clear prices', text: '[Every plan](/pricing/) shows its total, its length and its screen count. No contract and no add-ons.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault blocks playback and support cannot fix it, the [refund policy](/refund-policy/) covers the first 5 days.' },
  { icon: 'globe', title: 'Built for three regions', text: 'Made for viewers in the USA, Canada and Europe, with channels collected from around the world.' },
];
