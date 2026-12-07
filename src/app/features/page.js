import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Necro IPTV | Features: 4K, TV Guide, VOD, 3 Screens';
const description =
  'Necro IPTV, the best IPTV subscription features at a glance: 50,000+ channels, 200,000+ VOD in 4K, an EPG guide, Xtream, M3U and MAG logins, 1 to 3 screens.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live channels with a guide you can read',
    text: 'Channels are grouped by type and country, each with its logo and the programme on air now. Hop between sport, news and entertainment with the remote and keep your favourites at the top.',
    points: ['50,000+ live channels', 'Now and next shown in the EPG', 'Favourites and history in most apps'],
    image: '/images/player/np-abc-morning-show.webp',
    alt: 'Necro IPTV player listing network stations by city, a morning show playing and the TV guide timeline underneath',
    w: 1920,
    h: 980,
    raw: true,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ VOD movies and series when live TV can wait',
    text: 'Movies and series have their own shelves with poster art and ratings. Episodes follow season order, and most players restart at the minute you left.',
    points: ['Movies and complete series', 'Posters, ratings and synopses', 'Resume where you stopped in most apps'],
    image: '/images/player/np-netflix-4k-series.webp',
    alt: 'Necro IPTV 4K series section with rows of series posters, years and ratings',
    w: 1920,
    h: 952,
    raw: true,
  },
  {
    eyebrow: 'Every screen',
    title: 'One login, every screen in the house',
    text: 'Put the player on each device you own. The plan decides how many play together, so a match, a drama and a cartoon can run side by side.',
    points: ['1, 2 or 3 screens at once', 'Smart TVs, sticks, MAG, phones and computers', 'A separate setup guide for each device'],
    image: '/images/sections/necro-devices.webp',
    alt: 'Illustration of a TV, laptop, phone and stick all running Necro IPTV',
    w: 1200,
    h: 800,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What you get with Necro IPTV"
        lead="Necro IPTV (or NecroIPTV, as many people type it) bundles live TV, a VOD library, a TV guide and three login types in one subscription. Here is what each part means in daily use, before you compare the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight features in every Necro IPTV plan" id="all-features-title">
            All eight come with every [plan](/pricing/), whatever the length or screen count.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Three ways to sign in with one subscription" id="login-title">
            We send the login type that suits your device. The [login help](/support/getting-started/#what-you-receive) compares all three.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. It loads groups, the EPG and the VOD library together, which is why most current players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>One web link that nearly every player can open, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Built for MAG set-top boxes and tied to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to type it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="See every feature on your own TV"
        text="Request a [free trial](/free-trial/) or go straight to the plans."
        primary={{ href: '/pricing/', label: 'Choose my plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
