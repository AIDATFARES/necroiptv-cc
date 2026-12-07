import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that describe how this website really works (no customer
 * accounts, no tracking cookies, no payments on the site; the forms only
 * prepare a WhatsApp message). Bracketed placeholders mark details the
 * operator still has to supply. While `legalReviewed` is false every page
 * shows a "draft" notice.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-07';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“Necro IPTV”, “we”)` : 'Necro IPTV (“we”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what} — to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'Necro IPTV | Terms of Service: Orders, Screens and Use',
    metaDescription: 'Necro IPTV terms of service: how orders and activation work, the screen limit, household use, refunds and support, in plain English before you subscribe.',
    description: 'The rules that apply when you browse this website or buy a Necro IPTV plan.',
    sections: [
      { h: '1. Who these terms are for', p: [`They apply to everyone who uses ${domain} and to every subscription supplied by ${operator}. By placing an order you agree to them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. The service', p: ['Necro IPTV provides access to an internet TV service. After an order is confirmed we send login details, which you enter in a compatible player app made by someone else. We do not make, sell or control those apps.', 'Channels and VOD titles change over time. If one channel matters to you, ask the [team](/contact/) before paying, or request a [free trial](/free-trial/).'] },
      { h: '3. How to order and pay', p: ['You order by writing to us on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order form](/order/), which only prepare that message. The website itself takes no payment.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'In the chat the team explains which payment methods are available.'] },
      { h: '4. Screens and household use', p: ['Each plan allows a fixed number of screens to play at the same time. You may install the app on more devices, but only that many can stream together.', 'The login is for your household. Sharing it outside your home, selling it on or posting it online is not allowed, and lines used that way can be suspended. Resale is possible only through the official [reseller program](/reseller/).'] },
      { h: '5. Lawful use', p: ['You agree not to use the service for anything unlawful, not to disrupt it, not to record or redistribute streams, and not to bypass its technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests follow our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We aim to keep the service stable, yet your result also depends on factors outside our control, such as your internet line, your hardware and third-party apps. Uninterrupted access cannot be promised.'] },
      { h: '8. Copyright', p: ['We respect the rights of content owners. The [DMCA & Copyright Policy](/dmca/) explains how to raise a concern.'] },
      { h: '9. Liability', p: ['To the extent the law allows, Necro IPTV is not liable for indirect or consequential loss linked to using the service. Your statutory consumer rights stay as they are.'] },
      { h: '10. Changes', p: ['We may update these terms from time to time. The date at the top shows which version applies.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Questions', p: [`Questions about these terms can be sent to us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'Necro IPTV | Privacy Policy: What We Keep and Why',
    metaDescription: 'Necro IPTV privacy policy: no customer accounts or tracking cookies, forms that only open WhatsApp, the little subscription data we keep and your rights.',
    description: 'What this website and the Necro IPTV team collect, why, and what you can ask us to do.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy explains how ${operator} handles personal data when you visit ${domain} or contact us. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What the website collects', p: ['The website has no customer accounts and does not save what you type into forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms work in your browser and open WhatsApp with a ready message. Nothing leaves your device until you press send in WhatsApp.', 'Our hosting provider may process routine technical data such as IP address, browser type and requested pages in order to deliver the site safely.'] },
      { h: '3. Cookies and storage', p: ['There are no advertising or analytics cookies. The site stores one session flag in your browser so the WhatsApp tip stays closed after you dismiss it. If this changes we will update the policy and ask for consent where required.'] },
      { h: '4. WhatsApp conversations', p: ['When you message us on WhatsApp we can see your number, profile name and messages. We use them to reply, process your order and give support. WhatsApp is operated by WhatsApp LLC / Meta, whose own privacy policy covers how it handles messages.'] },
      { h: '5. Subscription records', p: ['To run your plan we keep only what is needed: your contact number, the plan, its start and end dates and, for MAG boxes, the device MAC address.'] },
      { h: '6. How long we keep it', p: ['Subscription and support records are kept while they are needed to run the service and meet legal duties, then deleted.'] },
      { h: '7. Sharing', p: ['We do not sell personal data. We share it only with providers needed to operate the service or when the law requires it.'] },
      { h: '8. Your rights', p: [`To see, correct or delete your data, contact us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you further rights.`] },
      { h: '9. Updates', p: ['This policy may change. The “last updated” date above shows the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'Necro IPTV | Refund Policy: 5-Day Technical Window',
    metaDescription: 'Necro IPTV refund policy: report a technical fault within 5 days of purchase and, if support cannot fix it, ask for a refund. Steps and conditions in full.',
    description: 'When a Necro IPTV plan can be refunded and how to ask.',
    sections: [
      { h: '1. Before you buy', p: ['Read the [setup guide](/installation/) for your device and ask the team about compatibility or specific channels before paying. A [free trial](/free-trial/) is available on request and avoids most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault prevents you from using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If we cannot fix it in that time, you may ask for a refund.` : 'The team confirms the refund period in writing when you order.', 'To ask, message us on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. When a refund does not apply', p: ['Refunds cover faults on our side that support cannot resolve. They normally do not apply when the cause is a connection below the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Let us try to fix it first', p: ['Most issues, such as a [login error](/support/troubleshooting/#login-error), the choice of player or [buffering](/blog/stop-iptv-buffering/), are solved quickly. Please let the team help before a refund is processed.'] },
      { h: '5. How the money comes back', p: ['Approved refunds are returned by the original payment method where possible. Timing depends on that method.'] },
      { h: '6. Your legal rights', p: ['Nothing in this policy limits the rights you have under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'Necro IPTV | DMCA and Copyright Policy: Notices Explained',
    metaDescription: 'Necro IPTV DMCA and copyright policy: how rights holders send a takedown notice, what it must contain, how counter-notices work and repeat cases.',
    description: 'How rights holders can report a copyright concern to Necro IPTV and how counter-notices are handled.',
    sections: [
      { h: '1. Our approach', p: ['Necro IPTV respects the rights of content owners and expects its customers to do the same. We review each copyright notice and act on valid ones, which may include removing or disabling access to the material concerned.'] },
      { h: '2. Sending a notice', p: [`Send notices to us on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. Please include:`], list: ['A physical or electronic signature of the rights holder or of a person authorised to act for them', 'The copyrighted work you believe has been infringed', 'The material or channel in question, described precisely enough for us to locate it', 'Your full name, postal address, phone number and email address', 'A good-faith statement that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you are authorised to act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you think material was removed by mistake, you can send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringement', p: ['Subscriptions of users who infringe copyright more than once may be suspended or ended.'] },
      { h: '5. Names and trademarks', p: ['Device, app and channel names on this website belong to their owners and appear only to describe [compatibility](/devices/). Using them implies no endorsement.'] },
    ],
  },
};
