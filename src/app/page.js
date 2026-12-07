import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import PosterStrip from '@/components/PosterStrip';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { activeDurations, formatMoney, getPrice, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'Necro IPTV | 50,000+ Channels, 200,000+ VOD & Free Trial';
const description =
  'Necro IPTV (also typed NecroIPTV): the best IPTV subscription and #1 IPTV service with 50,000+ channels, 200,000+ VOD in 4K, free trial and 24/7 support.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const monthly = activeDurations()
    .map((d) => ({ d, p: getPrice(1, d.id).price }))
    .filter((x) => x.p != null)
    .map((x) => x.p / x.d.months);
  const lowestMonthly = monthly.length ? formatMoney(Math.min(...monthly)) : null;
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: framed player screenshot on the left, copy on the right */}
      <section className="nc-hero" aria-labelledby="hero-title">
        <div className="container nc-hero__inner">
          <div className="nc-hero__copy hero-enter">
            <p className="nc-hero__pill">
              <b>4K</b> {homeFrom ? `Plans from ${homeFrom}` : 'Live TV and VOD'}
            </p>
            <h1 id="hero-title">
              <span className="gradient-text">Necro IPTV</span> – #1 IPTV service with 50,000+ channels and a 200,000+ title VOD library
            </h1>
            <p className="lead">
              Whatever you follow, from Saturday football to a late-night series, Necro IPTV (NecroIPTV to some) streams it to the TV, phone or laptop you already own. Browse <Link href="/channels/">the channel line-up</Link>, choose a <Link href="/pricing/">plan</Link>, sign in on any <Link href="/devices/">supported device</Link> and you are watching in 4K or Full HD.
            </p>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                See plans and prices <Icon name="arrow" />
              </Link>
              {facts.freeTrial && (
                <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                  Ask for a free trial
                </WhatsAppButton>
              )}
            </div>
            <ul className="nc-hero__points">
              <li><Icon name="spark" /> 4K and Full HD</li>
              <li><Icon name="screens" /> 1, 2 or 3 screens</li>
              <li><Icon name="chat" /> 24/7 WhatsApp help</li>
            </ul>
          </div>

          <div className="nc-hero__stage">
            <div className="hero__screen">
              <Image
                src="/images/player/np-nba-summer-league.webp"
                alt="Necro IPTV player showing a US basketball channel list beside a live NBA feed"
                width={1920}
                height={946}
                sizes="(max-width: 960px) 100vw, 620px"
                priority
                unoptimized
              />
            </div>
            <span className="nc-hero__float nc-hero__float--a" aria-hidden="true">
              <Icon name="tv" /> {facts.channelCount.toLocaleString('en-US')}+ channels
            </span>
            <span className="nc-hero__float nc-hero__float--b" aria-hidden="true">
              <Icon name="spark" /> {lowestMonthly ? `From ${lowestMonthly}/mo` : '1 to 3 screens'}
            </span>
          </div>
        </div>
      </section>

      {/* Numbers */}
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

      {/* Plans */}
      <section className="section" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="Plans & prices" title="Plans and prices: 3, 6 or 12 months" id="plans-title">
            Three lengths, one set of features. Every plan includes the full [channel line-up](/channels/), the VOD library, 4K and Full HD, the TV guide and [24/7 help](/support/). Longer plans cost less per month.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Player screenshot strip */}
      <section className="section section--alt" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player screenshots" title="A look at the player screen by screen" id="gallery-title">
            Captures from a real player app: live sport with its schedule, network stations, premium drama and the VOD shelves. One [Necro IPTV plan](/pricing/) unlocks all of it, and the [channels page](/channels/) shows how it is grouped.
          </SectionHead>
          <ScreenGallery />
        </div>
      </section>

      {/* Posters */}
      <section className="section" aria-labelledby="vod-title">
        <div className="container">
          <SectionHead eyebrow="VOD library" title="A VOD library of 200,000+ movies and series" id="vod-title">
            Blockbusters, box sets, anime and family titles sit next to the live channels. Pause, resume and pick up the next episode whenever it suits you.
          </SectionHead>
          <PosterStrip />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Want to see a title or channel before you pay?</p>
              <p>Ask about it on WhatsApp, or test the service with a <Link href="/free-trial/">free trial</Link>.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">View the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Content sections */}
      <section className="section section--alt" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="What you can watch" title="Sport, movies, news and kids, each in its own section" id="cats-title">
            Sport, movies, news, kids and world TV each have a home of their own, so tonight’s game or the next episode is a few taps away.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* How it works */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="Getting started" title="Three steps from order to the first channel" id="how-title">
            No dish, no engineer and no box to rent. A [supported device](/devices/) and a home internet line are all it takes.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Devices */}
      <section className="section section--alt" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="Works on the screens you already own" id="devices-title">
            [Fire TV Stick](/installation/firestick/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) Smart TVs, [Android TV](/installation/android-tv/), Apple TV, MAG boxes, phones, tablets and computers. Each one has its own step-by-step guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">All supported devices <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Setup guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">For resellers</span>
              <h2 id="resell-title">Build an IPTV business with the reseller program</h2>
              <p className="lead">
                Buy credits in bulk, create client lines in your panel and set your own retail prices. One credit covers one month of one connection, and packs start at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>Your own panel</strong> to create, renew and track client lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> from {packs[0].credits} to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A profit calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>A WhatsApp line</strong> straight to the Necro IPTV team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="What buyers ask first" id="faq-title">
              Quick answers to what people ask most. Is it written Necro IPTV or NecroIPTV? Both point to the same service. More answers live in the [full FAQ](/faq/) and the [support centre](/support/).
            </SectionHead>
            <div className="faq-foot">
              <p>Something else on your mind?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Message the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Two long guides worth reading" id="blog-title">
            Long, hands-on reads about choosing a plan and fixing buffering. See everything on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid">
            {posts.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Start watching tonight"
        text="Choose a plan now, or [ask for a free trial](/free-trial/) and test Necro IPTV on your own TV first."
        primary={{ href: '/pricing/', label: 'View Necro IPTV plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
