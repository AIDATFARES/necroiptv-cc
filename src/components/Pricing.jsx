'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { pricingConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { activeDurations, formatMoney, getDiscount, getPrice, planFeatures, savingsVsShortest } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';

const screensLabel = (n) => `${n} screen${n > 1 ? 's' : ''}`;


/**
 * Accessible segmented control (radiogroup, arrow keys move the choice).
 * @param {{ label: string, options: {value: any, label: string, sub?: string}[], value: any, onChange: Function, name: string }} props
 */
export function Segmented({ label, options, value, onChange, name }) {
  const idx = options.findIndex((o) => o.value === value);
  const refs = useRef([]);
  const onKey = (e) => {
    if (!['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
    const next = (idx + dir + options.length) % options.length;
    onChange(options[next].value);
    refs.current[next]?.focus();
  };
  return (
    <div className="seg" role="radiogroup" aria-label={label} onKeyDown={onKey} style={{ '--index': idx, '--count': options.length }} data-name={name}>
      <span className="seg__thumb" aria-hidden="true" />
      {options.map((o, i) => (
        <button
          key={String(o.value)}
          ref={(el) => (refs.current[i] = el)}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          tabIndex={value === o.value ? 0 : -1}
          onClick={() => onChange(o.value)}
        >
          <span className="seg__label">{o.label}</span>
          {o.sub && <span className="seg__sub">{o.sub}</span>}
        </button>
      ))}
    </div>
  );
}

function useUrlSync(enabled, devices, setDevices, duration, setDuration) {
  useEffect(() => {
    if (!enabled) return;
    const p = new URLSearchParams(window.location.search);
    const d = Number(p.get('devices'));
    const plan = p.get('plan');
    if (pricingConfig.deviceOptions.includes(d)) setDevices(d);
    if (plan && activeDurations().some((x) => x.id === plan)) setDuration?.(plan);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);
  useEffect(() => {
    if (!enabled) return;
    const url = new URL(window.location.href);
    url.searchParams.set('devices', String(devices));
    if (duration) url.searchParams.set('plan', duration);
    window.history.replaceState(null, '', url);
  }, [enabled, devices, duration]);
}


const lengthName = { 3: 'Short plan', 6: 'Half-year plan', 12: 'Full-year plan' };

function PlanCard({ duration, devices, highlighted, badge, heading: H = 'h3' }) {
  const { price } = getPrice(devices, duration.id);
  const discount = getDiscount(devices, duration.id);
  const formatted = formatMoney(price);
  const perMonth = price != null ? formatMoney(price / duration.months) : null;
  const saving = savingsVsShortest(devices, duration.id);
  const wa = formatted ? whatsappMessages.planPrice(duration.label, devices, formatted) : whatsappMessages.plan(duration.label, devices);
  const perks = [
    `${screensLabel(devices)} streaming at the same time`,
    '50,000+ live channels',
    '200,000+ VOD movies & series',
    '4K & Full HD streams',
    'EPG TV guide included',
    'Works on TV, stick, phone and PC',
    'Free trial on request',
    '5-day refund window',
    '24/7 WhatsApp support',
  ];

  return (
    <article className={`plan-card${highlighted ? ' plan-card--star' : ''}`} aria-label={`${duration.label} plan, ${screensLabel(devices)}`}>
      <header className="plan-card__head">
        <H className="plan-card__name">{duration.label}</H>
        <p className="plan-card__kind">{lengthName[duration.months] || 'Plan'}</p>
        {badge && <span className="plan-card__badge">{badge}</span>}
      </header>
      <div className="plan-card__money">
        <p className="plan-card__price">
          <span className="plan-card__amount">{formatted ?? 'On request'}</span>
          {discount && <s className="plan-card__was">{formatMoney(discount.compareAt)}</s>}
        </p>
        {perMonth && <p className="plan-card__pm">{perMonth} per month, billed once</p>}
        <div className="plan-card__tags">
          {discount && <span className="tag tag--warm">10% off, save {formatMoney(discount.saved)}</span>}
          {!discount && saving && <span className="tag">Save {saving.pct}% vs the {saving.baseMonths}-month plan</span>}
          {!discount && !saving && <span className="tag">Lowest first payment</span>}
        </div>
      </div>
      <ul className="plan-card__perks">
        {perks.map((p) => (
          <li key={p}><Icon name="check" /> <span>{p}</span></li>
        ))}
      </ul>
      <div className="plan-card__actions">
        <a className={`btn ${highlighted ? 'btn--primary' : 'btn--secondary'} btn--block`} href={whatsappUrl(wa)} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" /> Order {duration.label}<span className="sr-only"> for {screensLabel(devices)} on WhatsApp (opens in a new tab)</span>
        </a>
        <Link href={`/order/?plan=${duration.id}&devices=${devices}`} className="plan-card__order">
          Or use the order form<span className="sr-only"> for {duration.label}, {screensLabel(devices)}</span>
        </Link>
      </div>
    </article>
  );
}

/** One card per plan side by side, with a 1/2/3-screens switch above. */
export default function Pricing({ syncUrl = false, planHeading = 'h3' }) {
  const [devices, setDevices] = useState(pricingConfig.defaultDevices);
  const durations = activeDurations();
  useUrlSync(syncUrl, devices, setDevices);

  return (
    <div className="plans-wrap">
      <div className="plans-switch">
        <span className="plans-switch__label"><Icon name="screens" /> Prices for how many screens?</span>
        <Segmented
          name="plan-screens"
          label="Show prices for"
          value={devices}
          onChange={setDevices}
          options={pricingConfig.deviceOptions.map((n) => ({ value: n, label: screensLabel(n) }))}
        />
      </div>
      <p className="sr-only" aria-live="polite">Prices shown for {screensLabel(devices)}.</p>
      <div className="plan-cards">
        {durations.map((d) => (
          <PlanCard
            key={d.id}
            duration={d}
            devices={devices}
            highlighted={pricingConfig.highlightedDuration === d.id}
            badge={pricingConfig.badges[d.id]}
            heading={planHeading}
          />
        ))}
      </div>
      <p className="plans-note">A two-screen plan costs 10% less than two single plans. Nothing is charged on this website: the team confirms payment and activation with you on WhatsApp.</p>
    </div>
  );
}
