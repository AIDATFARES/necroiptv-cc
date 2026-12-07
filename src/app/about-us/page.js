import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Necro IPTV | About the Service and the Team Behind It';
const description =
  'Necro IPTV, the best IPTV subscription for the USA, Canada and Europe, about us: 50,000+ channels, 200,000+ VOD, free trial, 5-day refund and 24/7 help.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Open information', text: 'Prices, setup guides and [policies](/terms-of-service/) are public, so you decide with all the facts in front of you.' },
  { icon: 'devices', title: 'Your own hardware', text: 'Necro IPTV runs on the [devices already at home](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'One guide per device', text: 'Each [setup guide](/installation/) deals with a single device, so you only read the steps that apply.' },
  { icon: 'chat', title: 'Answers from people', text: 'Your message reaches a team member who looks at your real setup. Start on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About Necro IPTV"
        lead="Necro IPTV (also written NecroIPTV or Necro TV) is an [IPTV subscription](/features/) for people who want live sport, news and movies on their own schedule, without a cable contract, a satellite dish or any technical know-how."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/sections/necro-regions.webp" alt="Illustration of a globe linking the USA, Canada and Europe with channels from every region" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What the service does</h2>
            <p>
              Necro IPTV streams live channels and a VOD library over your home internet, in up to 4K. You install a player on a <Link href="/devices/">device you already have</Link>, enter the login we send, and the whole line-up shows up sorted by type and country.
            </p>
            <h2>Why we run it this way</h2>
            <p>
              Hardly anyone watches on one screen any more. A match is on in the lounge, a drama plays on a tablet and the news runs on a phone. Necro IPTV is organised around that habit: <Link href="/pricing/">plans you can read at a glance</Link>, a <Link href="/free-trial/">free trial</Link> before you commit, and help that never assumes you know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="Necro IPTV in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="How we work" title="Four habits that shape the service" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Made for the USA, Canada and Europe</h2>
          <p>
            Necro IPTV serves viewers in the USA, Canada and Europe. The line-up carries national and local channels from those regions plus packages from the rest of the world. Looking for something specific? Open the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>Space for resellers</h2>
          <p>
            Independent sellers can offer Necro IPTV to their own customers through the <Link href="/reseller/">reseller program</Link>, with a personal panel and credit packs they price themselves.
          </p>
          <h2>Respect for content owners</h2>
          <p>
            Our <Link href="/dmca/">copyright policy</Link> is public, and valid notices from rights holders get a response.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">Compare plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Want to talk to the Necro IPTV team?" text="Write to us on WhatsApp before you buy. Many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
