import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import { TrialForm } from '@/components/Forms';
import { JsonLd, PageHero } from '@/components/ui';
import { trialFaq } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Necro IPTV | Free IPTV Trial: Test It on Your Own TV';
const description =
  'Necro IPTV free trial: test the best IPTV subscription before you pay. Check 50,000+ channels, 200,000+ VOD and 4K on your own TV. No card needed.';
const path = '/free-trial/';

export const metadata = buildMetadata({ title, description, path });

const how = [
  { icon: 'doc', title: 'Fill in the short form', text: 'Your device, your player and the channels you want to test. About a minute.' },
  { icon: 'whatsapp', title: 'Send it on WhatsApp', text: 'The form opens WhatsApp with your answers already typed. Just press send.' },
  { icon: 'play', title: 'Watch, then choose', text: 'We reply with trial access. Judge the picture on your own screen and your own connection.' },
];

export default function FreeTrialPage() {
  const crumbs = [{ name: 'Free trial', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(trialFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Free trial"
        title="Test Necro IPTV for free at home"
        lead="The only test that matters happens in your own living room, with your TV, your broadband and the channels you actually watch. Necro IPTV offers a free trial on request, with no card and no commitment. Choose a [plan](/pricing/) afterwards, and only if you are happy."
      />
      <section className="section">
        <div className="container trial-layout">
          <TrialForm />
          <aside className="trial-aside" aria-label="How the free trial works">
            <h2 className="heading-style trial-aside__title">How the trial works</h2>
            <ol className="mini-steps">
              {how.map((h, i) => (
                <li key={h.title}>
                  <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="card card--quiet">
              <p><Icon name="info" width="18" height="18" style={{ display: 'inline', verticalAlign: '-3px' }} /> To get more out of the test, skim the <Link href="/blog/pick-iptv-plan/">plan guide</Link> and your device’s <Link href="/installation/">setup guide</Link> first.</p>
            </div>
          </aside>
        </div>
      </section>
      <section className="section section--alt" aria-labelledby="tfaq-title">
        <div className="container faq-split">
          <div className="section-head">
            <span className="eyebrow">Trial FAQ</span>
            <h2 id="tfaq-title">What people ask about the trial</h2>
            <p>Anything else? <Link href="/contact/">Reach the team</Link> whenever you like.</p>
          </div>
          <FaqAccordion items={trialFaq} />
        </div>
      </section>
    </>
  );
}
