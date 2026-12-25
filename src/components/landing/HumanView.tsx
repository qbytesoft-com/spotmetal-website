"use client";

import { useState } from 'react';
import {
  ArrowRight,
  Bot,
  Check,
  Clock,
  Globe,
  Lock,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  Sliders,
  Store,
} from 'lucide-react';
import { PrismFlow } from '../motion-brew/prism-flow';
import { BlurText } from '../motion-brew/blur-text';
import { MagneticButton } from '../motion-brew/magnetic-button';
import { TiltCard } from '../motion-brew/tilt-card';
import { BlurAccordion } from '../motion-brew/blur-accordion';
import { NumberTicker } from '../affectui/number-ticker';
import { InteractiveWorkbench } from './InteractiveWorkbench';
import { WidgetScrollShowcase } from './WidgetScrollShowcase';
import { ShopifyBagIcon } from '../shared/ShopifyBagIcon';
import {
  PRICING_TIERS,
  SITE_LINKS,
  VERIFIED_FAQS,
} from '../../data/spotmetal-truth';
import { setGlobalViewMode } from '../../lib/viewMode';
import { useThemeMode } from '../../lib/themeMode';

const ATELIER_SHADOW =
  'shadow-[0_1px_2px_rgba(20,20,19,0.04),0_14px_34px_-18px_rgba(20,20,19,0.14)] dark:shadow-[0_1px_2px_rgba(0,0,0,0.35),0_18px_42px_-18px_rgba(0,0,0,0.72)]';

const CORE_OUTCOMES = [
  {
    icon: Clock,
    eyebrow: 'Jewelry vs. Bullion',
    title: 'Fast updates for bullion. Calm prices for jewelry.',
    body: 'Update bullion every 5 or 15 minutes while fine jewelry refreshes hourly or daily—and only when prices move past your $2 or 1% drift threshold.',
  },
  {
    icon: Sliders,
    eyebrow: '3 Sync Modes',
    title: 'Live market feeds—or your own daily board rates.',
    body: 'Run Automated API Sync, trigger live pulls manually, or type your own custom 22K and 18K per-purity board rates on any plan, including Free.',
  },
  {
    icon: Lock,
    eyebrow: 'Checkout Protection',
    title: 'Lock cart prices for 4 to 120 minutes—even on Basic.',
    body: 'Give every shopper a personal cart countdown timer. Works on Shopify Basic through Plus with Smart Native sync deferral, Draft Order lock, or Plus Cart Transform.',
  },
  {
    icon: ShieldCheck,
    eyebrow: 'Stop-Loss Guard',
    title: 'Never sell below wholesale during a sudden dip.',
    body: 'Set a Bottom Selling Price floor on any item. If spot drops below your floor, SpotMetal auto-drafts the listing and restores it to Active when rates recover.',
  },
  {
    icon: RefreshCw,
    eyebrow: 'Circular Buyback',
    title: 'Turn customer gold trade-ins into daily inventory.',
    body: 'Embed a live Buyback Calculator, PDP Sell button, or multi-step Form Studio with photo uploads. Track every lead in your built-in Buyback Orders console.',
  },
  {
    icon: Store,
    eyebrow: 'Branches & Sidekick',
    title: 'Live store pickup badges & Shopify Sidekick answers.',
    body: 'Display real-time warehouse shipping and branch pickup stock on product pages, and ask Shopify Sidekick about today’s spreads, Floor Drafts, or open buybacks.',
  },
];

const MERCHANT_WORKFLOWS = [
  {
    num: '01',
    badge: 'Fine Jewelry Houses',
    headline: '18K, 14K & Diamond Collections',
    summary:
      'Price rings, chains, and bridal pieces by exact karat weight, making charges, stones, and GST—showing shoppers a clean Luxury Accordion Price Breakup without jittery penny edits.',
    setup: 'Hourly sync · $2.00 drift threshold · Luxury Accordion Breakup',
  },
  {
    num: '02',
    badge: 'Bullion & Coin Dealers',
    headline: '24K Gold Bars, Silver Rounds & Collector Coins',
    summary:
      'Track LBMA, MCX, or IBJA benchmarks every 5 minutes, freeze volatile bullion carts with a 4-minute Spot Price Lock, and keep numismatic Collector Coins fixed while bullion moves live.',
    setup: '5-min sync · 4-min Price Lock · Bullion Spec Card',
  },
  {
    num: '03',
    badge: 'Scrap & Buyback Shops',
    headline: 'High-Trust Customer Trade-In Desks',
    summary:
      'Capture scrap jewelry and coin appraisals directly on your Shopify storefront using live Bid rates, photo uploads, and automatic merchant and customer confirmation emails.',
    setup: 'Multi-Step Buyback Form · Live Metal Estimator · Orders Console',
  },
  {
    num: '04',
    badge: 'Multi-Branch Retailers',
    headline: 'Online Warehouses + Local Boutique Pickup',
    summary:
      'Keep 15 admin languages and 22 currencies aligned across regions while showing customers live warehouse shipping versus local branch pickup stock on every product page.',
    setup: 'Multi-Location Badges · 22 Currencies · §25a UStG Metadata',
  },
];

export function HumanView() {
  const [theme] = useThemeMode();
  const [heroPreset, setHeroPreset] = useState<'jewelry' | 'bullion'>('jewelry');
  const [billing, setBilling] = useState<'monthly' | 'annual'>('annual');

  const faqItems = VERIFIED_FAQS.map((f) => ({
    id: f.id,
    title: f.title,
    content: (
      <p className="text-sm sm:text-[15px] leading-relaxed text-[#57534E] dark:text-[#A8A29E]">
        {f.content}
      </p>
    ),
  }));

  const heroContent = (
    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
      {/* Main 12-Col Hero Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Editorial Column (7 cols) */}
        <div className="lg:col-span-7 space-y-7">
          <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#131315] border border-[#E7E2D8] dark:border-[#262422] text-xs font-mono text-[#57534E] dark:text-[#A8A29E] shadow-xs">
            <ShopifyBagIcon className="h-3.5 w-auto shrink-0" />
            <span className="text-[#141413] dark:text-[#F5F2EB] font-medium">Shopify Public App</span>
            <span className="text-[#D6CEBE] dark:text-[#3A3631]">·</span>
            <span>Official Shopify Partner (QByteSoft)</span>
            <span className="text-[#D6CEBE] dark:text-[#3A3631]">·</span>
            <span className="text-[#9A7214] dark:text-[#D4AF37] font-medium">50+ Trusted Stores</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.65rem] font-bold text-[#141413] dark:text-[#F5F2EB] tracking-tight leading-[1.06]">
            <BlurText
              as="span"
              trigger="mount"
              stagger={0.045}
              duration={0.55}
              text="Gold moves every minute."
              className="block"
            />
            <span className="block mt-1">
              Sell{' '}
              <span className="font-serif-italic font-normal text-[#9A7214] dark:text-[#D4AF37] text-[1.12em]">
                live,
              </span>{' '}
              lock checkout, and buy back.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[#57534E] dark:text-[#A8A29E] max-w-2xl leading-relaxed">
            Sync bullion every 5 minutes or keep fine jewelry calm with drift thresholds and custom board rates. Freeze carts at checkout for 4 minutes on any Shopify plan, auto-draft below wholesale floors, show itemized Price Breakups, and capture customer trade-ins in one app.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <MagneticButton
              href={SITE_LINKS.shopifyAppStore}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              strength={0.25}
              className="cta-primary !rounded-full !px-7 !py-3.5 !text-sm sm:!text-base !font-semibold"
            >
              <ShopifyBagIcon inverted className="h-4 w-auto shrink-0" />
              <span>Install on Shopify — 7-Day Free Trial</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </MagneticButton>

            <a
              href="#live-lab"
              className="px-6 py-3.5 rounded-full bg-white dark:bg-[#131315] hover:bg-[#F3EFE8] dark:hover:bg-[#1B1A19] border border-[#E7E2D8] dark:border-[#262422] text-sm sm:text-base font-medium text-[#141413] dark:text-[#F5F2EB] transition-colors"
            >
              Try Interactive Lab ↓
            </a>

            <button
              type="button"
              onClick={() => setGlobalViewMode('agent')}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-full text-xs sm:text-sm font-mono text-[#57534E] dark:text-[#A8A29E] hover:text-[#9A7214] dark:hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              <Bot className="size-4 text-[#9A7214] dark:text-[#D4AF37]" aria-hidden="true" />
              <span>Agent View</span>
            </button>
          </div>

          {/* Grounded Shopify Partner & Merchant Trust Row */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs text-[#78716C] dark:text-[#A8A29E]">
            <span className="inline-flex items-center gap-1.5 text-[#44403C] dark:text-[#D6D3CE] font-medium">
              <Check className="size-3.5 text-[#9A7214] dark:text-[#D4AF37]" aria-hidden="true" />
              Trusted by 50+ Shopify jewelers, bullion dealers &amp; buyback stores
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="size-3.5 text-[#9A7214] dark:text-[#D4AF37]" aria-hidden="true" />
              Available on the Shopify App Store
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="size-3.5 text-[#9A7214] dark:text-[#D4AF37]" aria-hidden="true" />
              Zero theme code edits
            </span>
          </div>
        </div>

        {/* Right Storefront Preview Card (5 cols) */}
        <div className="lg:col-span-5">
          <div
            className={`rounded-3xl bg-white dark:bg-[#131315] border border-[#E7E2D8] dark:border-[#262422] p-6 sm:p-7 space-y-5 ${ATELIER_SHADOW}`}
          >
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E7E2D8] dark:border-[#262422]">
              <div>
                <div className="tag-label text-[#9A7214] dark:text-[#D4AF37]">
                  Storefront Price Breakup
                </div>
                <div className="text-sm font-semibold text-[#141413] dark:text-[#F5F2EB] mt-0.5">
                  {heroPreset === 'jewelry'
                    ? '18K Gold Solitaire Ring (5.4 g)'
                    : '1 oz 24K Gold Maple Leaf Bar'}
                </div>
              </div>
              <div className="inline-flex rounded-full bg-[#F3EFE8] dark:bg-[#1B1A19] border border-[#E7E2D8] dark:border-[#262422] p-1 text-[11px] font-mono">
                <button
                  type="button"
                  onClick={() => setHeroPreset('jewelry')}
                  className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
                    heroPreset === 'jewelry'
                      ? 'bg-[#141413] text-[#FAF8F5] dark:bg-[#D4AF37] dark:text-[#0A0A0B] font-semibold'
                      : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#141413] dark:hover:text-[#F5F2EB]'
                  }`}
                >
                  Jewelry
                </button>
                <button
                  type="button"
                  onClick={() => setHeroPreset('bullion')}
                  className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
                    heroPreset === 'bullion'
                      ? 'bg-[#141413] text-[#FAF8F5] dark:bg-[#D4AF37] dark:text-[#0A0A0B] font-semibold'
                      : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#141413] dark:hover:text-[#F5F2EB]'
                  }`}
                >
                  Bullion
                </button>
              </div>
            </div>

            {/* Price Readout */}
            <div className="flex items-end justify-between gap-4">
              <div>
                <div className="text-xs text-[#78716C]">Live Calculated Shopify Price</div>
                <div className="text-3xl sm:text-4xl font-bold font-mono text-[#141413] dark:text-[#F5F2EB] tabular-nums mt-1">
                  $
                  <NumberTicker
                    value={heroPreset === 'jewelry' ? 853.15 : 3059.78}
                    format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
                  />
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#FAF6EC] dark:bg-[#D4AF37]/12 border border-[#E6D6AE] dark:border-[#D4AF37]/30 text-[11px] font-mono text-[#9A7214] dark:text-[#D4AF37] tabular-nums">
                {heroPreset === 'jewelry' ? '$70.94/g today' : '$94.59/g today'}
              </span>
            </div>

            {heroPreset === 'jewelry' ? (
              <div className="rounded-2xl bg-[#FAF8F5] dark:bg-[#0D0D0F] border border-[#E7E2D8] dark:border-[#262422] p-4 space-y-2.5 text-xs">
                <div className="flex justify-between text-[#57534E] dark:text-[#A8A29E]">
                  <span>18K Gold (5.4 g × $70.94)</span>
                  <span className="font-mono text-[#141413] dark:text-[#F5F2EB] tabular-nums">$383.08</span>
                </div>
                <div className="flex justify-between text-[#57534E] dark:text-[#A8A29E]">
                  <span>Making &amp; Setting Charges</span>
                  <span className="font-mono text-[#141413] dark:text-[#F5F2EB] tabular-nums">$165.00</span>
                </div>
                <div className="flex justify-between text-[#57534E] dark:text-[#A8A29E]">
                  <span>Certified Accent Diamonds</span>
                  <span className="font-mono text-[#141413] dark:text-[#F5F2EB] tabular-nums">$280.00</span>
                </div>
                <div className="flex justify-between text-[#57534E] dark:text-[#A8A29E]">
                  <span>GST / Tax (3%)</span>
                  <span className="font-mono text-[#141413] dark:text-[#F5F2EB] tabular-nums">$25.07</span>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="p-3 rounded-xl bg-[#FAF8F5] dark:bg-[#0D0D0F] border border-[#E7E2D8] dark:border-[#262422]">
                  <div className="text-[#78716C]">Purity</div>
                  <div className="font-mono font-semibold text-[#141413] dark:text-[#F5F2EB] mt-0.5">24K · 999.9 Fine</div>
                </div>
                <div className="p-3 rounded-xl bg-[#FAF8F5] dark:bg-[#0D0D0F] border border-[#E7E2D8] dark:border-[#262422]">
                  <div className="text-[#78716C]">Spot Weight</div>
                  <div className="font-mono font-semibold text-[#141413] dark:text-[#F5F2EB] mt-0.5">31.1035 g (1 oz)</div>
                </div>
                <div className="p-3 rounded-xl bg-[#FAF8F5] dark:bg-[#0D0D0F] border border-[#E7E2D8] dark:border-[#262422]">
                  <div className="text-[#78716C]">Sync Schedule</div>
                  <div className="font-mono font-semibold text-[#9A7214] dark:text-[#D4AF37] mt-0.5">Every 5 min</div>
                </div>
                <div className="p-3 rounded-xl bg-[#FAF8F5] dark:bg-[#0D0D0F] border border-[#E7E2D8] dark:border-[#262422]">
                  <div className="text-[#78716C]">Checkout Lock</div>
                  <div className="font-mono font-semibold text-[#141413] dark:text-[#F5F2EB] mt-0.5">4:00 min Timer</div>
                </div>
              </div>
            )}

            <div className="pt-2 border-t border-[#E7E2D8] dark:border-[#262422] flex items-center justify-between text-[11px] font-mono text-[#78716C]">
              <span>
                {heroPreset === 'jewelry'
                  ? 'Schedule: Hourly · Drift ≥ $2.00'
                  : 'Stop-Loss Floor: $2,850.00 Active'}
              </span>
              <a href="#live-lab" className="text-[#9A7214] dark:text-[#D4AF37] hover:underline">
                Customize →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative">
      {/* ═══════════════════ HERO: ARCHITECTURAL LIGHT / PRISMFLOW DARK ═══════════════════ */}
      <section className="relative overflow-hidden border-b border-[#E7E2D8] dark:border-[#262422]">
        {theme === 'dark' ? (
          <PrismFlow
            background="#0A0A0B"
            colors={['#3A2606', '#8C6512', '#C9A227', '#F2DC94']}
            speed={1.4}
            width={2.4}
            spread={1.3}
            intensity={1.35}
            grain={1.3}
            className="w-full"
          >
            <div
              className="absolute inset-0 bg-gradient-to-b from-[#0A0A0B]/75 via-[#0A0A0B]/60 to-[#0A0A0B] pointer-events-none"
              aria-hidden="true"
            />
            {heroContent}
          </PrismFlow>
        ) : (
          <div className="relative atelier-grid-bg bg-[#FAF8F5]">
            <div
              className="absolute inset-0 bg-gradient-to-b from-[#FAF8F5]/40 via-transparent to-[#FAF8F5] pointer-events-none"
              aria-hidden="true"
            />
            {heroContent}
          </div>
        )}
      </section>

      {/* ═══════════════════ VERIFIED TRUST & CAPABILITY METRICS BAR ═══════════════════ */}
      <section className="border-b border-[#E7E2D8] dark:border-[#262422] bg-white/70 dark:bg-[#0E0E10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { value: '50+ Stores', label: 'Trusted Shopify Clients', sub: 'Jewelers, bullion dealers & buyback shops' },
            { value: '5 min', label: 'Fastest Auto-Sync Floor', sub: '5m Advanced · 15m Pro · 60m Free' },
            { value: '11 Blocks', label: 'Online Store 2.0 Widgets', sub: 'Incl. 6 Price Breakup Templates' },
            { value: '1–120 min', label: 'Spot Price Lock Timer', sub: 'Shopify Basic through Plus · 15 languages' },
          ].map((stat) => (
            <div key={stat.label} className="space-y-1">
              <div className="text-2xl sm:text-3xl font-bold font-title text-[#141413] dark:text-[#F5F2EB] tabular-nums">
                {stat.value}
              </div>
              <div className="text-sm font-medium text-[#9A7214] dark:text-[#D4AF37]">{stat.label}</div>
              <div className="text-xs text-[#78716C]">{stat.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════ 01. UNIFIED 4-SIMULATOR INTERACTIVE WORKBENCH ═══════════════════ */}
      <InteractiveWorkbench />

      {/* ═══════════════════ 02. CORE OUTCOMES (MOTION BREW TILTCARDS) ═══════════════════ */}
      <section id="features" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#E7E2D8] dark:border-[#262422]">
        <div className="max-w-3xl space-y-4 mb-14">
          <div className="tag-label text-[#9A7214] dark:text-[#D4AF37]">02 / Capabilities</div>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#141413] dark:text-[#F5F2EB] tracking-tight leading-[1.08]">
            Every pricing rule a jeweler or bullion desk{' '}
            <span className="font-serif-italic font-normal text-[#9A7214] dark:text-[#D4AF37]">actually</span> needs.
          </h2>
          <p className="text-base sm:text-lg text-[#57534E] dark:text-[#A8A29E] leading-relaxed">
            No duct-taped spreadsheets or fragile theme hacks. Configure your margins once and let SpotMetal keep every product, widget, and buyback quote aligned.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CORE_OUTCOMES.map((item) => {
            const Icon = item.icon;
            return (
              <TiltCard
                key={item.title}
                maxTilt={6}
                hoverScale={1.012}
                glareOpacity={0.1}
                className={`rounded-3xl bg-white dark:bg-[#131315] border border-[#E7E2D8] dark:border-[#262422] p-7 flex flex-col justify-between gap-5 ${ATELIER_SHADOW}`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="size-11 rounded-2xl bg-[#FAF8F5] dark:bg-[#1B1A19] border border-[#E7E2D8] dark:border-[#262422] grid place-items-center text-[#9A7214] dark:text-[#D4AF37]">
                      <Icon className="size-5" aria-hidden="true" />
                    </div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#78716C]">
                      {item.eyebrow}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[#141413] dark:text-[#F5F2EB] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#57534E] dark:text-[#A8A29E] leading-relaxed">{item.body}</p>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </section>

      {/* ═══════════════════ 03. STICKY SCROLL SHOWCASE (11 STOREFRONT BLOCKS) & PLAYBOOKS ═══════════════════ */}
      <section id="widgets" className="py-20 sm:py-28 border-y border-[#E7E2D8] dark:border-[#262422] bg-[#F3EFE8]/60 dark:bg-[#0E0E10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          <WidgetScrollShowcase />

          {/* Grounded Merchant Playbooks */}
          <div className="space-y-8">
            <div className="max-w-2xl space-y-3">
              <div className="tag-label text-[#9A7214] dark:text-[#D4AF37]">Proven Store Setups</div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#141413] dark:text-[#F5F2EB] tracking-tight">
                Four ready-made operating patterns.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {MERCHANT_WORKFLOWS.map((m) => (
                <div
                  key={m.badge}
                  className={`rounded-3xl bg-white dark:bg-[#131315] border border-[#E7E2D8] dark:border-[#262422] p-7 space-y-4 ${ATELIER_SHADOW}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#FAF6EC] dark:bg-[#D4AF37]/12 border border-[#E6D6AE] dark:border-[#D4AF37]/30 text-xs font-mono text-[#9A7214] dark:text-[#D4AF37]">
                      {m.badge}
                    </span>
                    <span className="text-xs font-mono text-[#A8A29E]">{m.num}</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#141413] dark:text-[#F5F2EB]">{m.headline}</h3>
                  <p className="text-sm text-[#57534E] dark:text-[#A8A29E] leading-relaxed">{m.summary}</p>
                  <div className="pt-3 border-t border-[#E7E2D8] dark:border-[#262422] text-xs font-mono text-[#141413] dark:text-[#D6D3CE]">
                    {m.setup}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ 04. TRANSPARENT PRICING MATRIX ═══════════════════ */}
      <section id="pricing" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <div className="tag-label text-[#9A7214] dark:text-[#D4AF37]">04 / Shopify Managed App Pricing</div>
            <h2 className="text-3xl sm:text-5xl font-bold text-[#141413] dark:text-[#F5F2EB] tracking-tight leading-[1.08]">
              Transparent plans. Start free or try any paid tier for{' '}
              <span className="font-serif-italic font-normal text-[#9A7214] dark:text-[#D4AF37]">7 days.</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#EFEAE1] dark:bg-[#171615] border border-[#E2DACB] dark:border-[#262422] self-start">
            <button
              type="button"
              onClick={() => setBilling('monthly')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                billing === 'monthly'
                  ? 'bg-white dark:bg-[#262422] text-[#141413] dark:text-[#F5F2EB] shadow-xs'
                  : 'text-[#57534E] dark:text-[#A8A29E]'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBilling('annual')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors flex items-center gap-2 cursor-pointer ${
                billing === 'annual'
                  ? 'bg-[#141413] text-[#FAF8F5] dark:bg-[#D4AF37] dark:text-[#0A0A0B] shadow-xs'
                  : 'text-[#57534E] dark:text-[#A8A29E]'
              }`}
            >
              <span>Annual</span>
              <span className="text-[10px] font-mono opacity-80">Save ~15%</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PRICING_TIERS.map((tier) => {
            const isAnnual = billing === 'annual';
            const displayPrice =
              tier.monthlyPrice === 0
                ? '$0'
                : isAnnual
                  ? `$${tier.annualPrice}`
                  : `$${tier.monthlyPrice}`;
            const periodLabel = tier.monthlyPrice === 0 ? '/ forever' : isAnnual ? '/ year' : '/ month';
            const annualSavings = tier.monthlyPrice * 12 - tier.annualPrice;
            const billingSub =
              tier.monthlyPrice === 0
                ? 'Free forever · no card required'
                : isAnnual
                  ? `Billed annually · Save $${annualSavings}/yr · ${tier.trialDays}-day free trial`
                  : `Billed monthly · ${tier.trialDays}-day free trial`;

            return (
              <div
                key={tier.id}
                className={`rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-7 border transition-all ${ATELIER_SHADOW} ${
                  tier.recommended
                    ? 'bg-white dark:bg-[#161514] border-[#9A7214] dark:border-[#D4AF37]/60 ring-1 ring-[#9A7214]/20 dark:ring-[#D4AF37]/20'
                    : 'bg-white dark:bg-[#131315] border-[#E7E2D8] dark:border-[#262422]'
                }`}
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-bold text-[#141413] dark:text-[#F5F2EB]">{tier.name}</h3>
                    {tier.recommended && (
                      <span className="px-2.5 py-1 rounded-full bg-[#FAF6EC] dark:bg-[#D4AF37]/15 border border-[#E6D6AE] dark:border-[#D4AF37]/40 text-[10px] font-mono font-semibold text-[#9A7214] dark:text-[#D4AF37] uppercase tracking-wider">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-[#57534E] dark:text-[#A8A29E] leading-relaxed">{tier.tagline}</p>

                  <div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-4xl sm:text-5xl font-bold font-title text-[#141413] dark:text-[#F5F2EB] tabular-nums">
                        {displayPrice}
                      </span>
                      <span className="text-sm text-[#78716C]">{periodLabel}</span>
                    </div>
                    <div className="text-xs font-mono text-[#78716C] mt-1.5">{billingSub}</div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 p-3.5 rounded-2xl bg-[#FAF8F5] dark:bg-[#0D0D0F] border border-[#E7E2D8] dark:border-[#262422] text-xs">
                    <div>
                      <div className="text-[#78716C]">Sync Floor</div>
                      <div className="font-mono font-semibold text-[#9A7214] dark:text-[#D4AF37] mt-0.5">{tier.syncFloor}</div>
                    </div>
                    <div>
                      <div className="text-[#78716C]">Variants</div>
                      <div className="font-mono font-semibold text-[#141413] dark:text-[#F5F2EB] mt-0.5">{tier.variantsLimit}</div>
                    </div>
                    <div>
                      <div className="text-[#78716C]">Formulas</div>
                      <div className="font-mono font-semibold text-[#141413] dark:text-[#F5F2EB] mt-0.5">{tier.formulasLimit}</div>
                    </div>
                    <div>
                      <div className="text-[#78716C]">Metals</div>
                      <div className="font-mono font-semibold text-[#141413] dark:text-[#F5F2EB] mt-0.5">{tier.metalsLimit}</div>
                    </div>
                  </div>

                  <ul className="space-y-2.5 text-sm text-[#44403C] dark:text-[#D6D3CE]">
                    {tier.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <Check className="size-4 text-[#9A7214] dark:text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={SITE_LINKS.shopifyAppStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full text-center py-3.5 rounded-full text-sm font-semibold transition-all block ${
                    tier.recommended
                      ? 'cta-primary'
                      : 'bg-[#F3EFE8] hover:bg-[#E7E2D8] text-[#141413] dark:bg-[#1B1A19] dark:hover:bg-[#262422] dark:text-[#F5F2EB] border border-[#E7E2D8] dark:border-[#262422]'
                  }`}
                >
                  {tier.trialDays > 0 ? `Start ${tier.trialDays}-Day Free Trial →` : 'Install Free on Shopify →'}
                </a>
              </div>
            );
          })}
        </div>

        <div
          className={`mt-8 rounded-2xl bg-white dark:bg-[#131315] border border-[#E7E2D8] dark:border-[#262422] p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${ATELIER_SHADOW}`}
        >
          <div className="flex items-start gap-3">
            <Globe className="size-5 text-[#9A7214] dark:text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-sm text-[#57534E] dark:text-[#A8A29E]">
              <strong className="text-[#141413] dark:text-[#F5F2EB]">Full Shopify Basic, Grow, Advanced &amp; Plus compatibility:</strong>{' '}
              Separate Jewelry/Bullion schedules, accumulated $/&percnt; thresholds, 4–5 min Spot Price Lock, and Buyback Forms all work on Shopify Basic.
            </div>
          </div>
          <a
            href="/docs/plans-and-billing"
            className="text-xs font-mono text-[#9A7214] dark:text-[#D4AF37] hover:underline whitespace-nowrap"
          >
            Compare full matrix →
          </a>
        </div>
      </section>

      {/* ═══════════════════ 05. FULL-WIDTH CENTERED FAQ (BLURACCORDION) ═══════════════════ */}
      <section
        id="faq"
        className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#E7E2D8] dark:border-[#262422]"
      >
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="tag-label text-[#9A7214] dark:text-[#D4AF37]">05 / Pre-Sales &amp; Technical FAQ</div>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#141413] dark:text-[#F5F2EB] tracking-tight">
            Straight answers before you install.
          </h2>
          <p className="text-base text-[#57534E] dark:text-[#A8A29E]">
            Need deeper configuration steps? Browse all{' '}
            <a href="/docs" className="text-[#9A7214] dark:text-[#D4AF37] underline underline-offset-4">
              13 merchant guides in Docs
            </a>
            .
          </p>
        </div>

        <div className="w-full mx-auto">
          <BlurAccordion
            items={faqItems}
            defaultOpen={[VERIFIED_FAQS[0].id]}
            blur={5}
            className={`w-full max-w-full mb-atelier-accordion rounded-3xl p-2 sm:p-3 ${ATELIER_SHADOW}`}
          />
        </div>
      </section>

      {/* ═══════════════════ FINAL CTA ═══════════════════ */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div
          className={`rounded-3xl bg-white dark:bg-[#131315] border border-[#E7E2D8] dark:border-[#262422] p-8 sm:p-16 text-center space-y-6 ${ATELIER_SHADOW}`}
        >
          <div className="tag-label text-[#9A7214] dark:text-[#D4AF37]">Set Up In Under 10 Minutes</div>

          <h2 className="text-3xl sm:text-5xl font-bold text-[#141413] dark:text-[#F5F2EB] tracking-tight max-w-3xl mx-auto leading-tight">
            Sell <span className="font-serif-italic font-normal text-[#9A7214] dark:text-[#D4AF37]">live,</span> protect every margin, and buy back on autopilot.
          </h2>

          <p className="text-base sm:text-lg text-[#57534E] dark:text-[#A8A29E] max-w-2xl mx-auto leading-relaxed">
            Install SpotMetal from the Shopify App Store with a 7-day free trial on Professional or Advanced, or start on Free forever.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <MagneticButton
              href={SITE_LINKS.shopifyAppStore}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              strength={0.25}
              className="cta-primary !rounded-full !px-8 !py-4 !text-sm sm:!text-base !font-semibold"
            >
              <span>Install SpotMetal on Shopify</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </MagneticButton>

            <a
              href={SITE_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FAF8F5] dark:bg-[#1B1A19] hover:bg-[#F3EFE8] dark:hover:bg-[#262422] border border-[#E7E2D8] dark:border-[#262422] text-sm font-medium text-[#141413] dark:text-[#F5F2EB] transition-colors"
            >
              <MessageCircle className="size-4 text-[#9A7214] dark:text-[#D4AF37]" aria-hidden="true" />
              <span>Chat on WhatsApp (&lt; 6h response)</span>
            </a>
          </div>

          <div className="text-xs font-mono text-[#78716C] pt-1">
            Shopify Managed Billing · Zero theme code edits · 1-click uninstall
          </div>
        </div>
      </section>
    </div>
  );
}
