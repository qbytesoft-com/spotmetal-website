"use client";

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight, Layers } from 'lucide-react';

interface ShowcaseChapter {
  id: string;
  num: string;
  eyebrow: string;
  plan: string;
  title: string;
  summary: string;
  businessImpact: string;
  image: string;
  imageAlt: string;
  caption: string;
  blocks: { name: string; type: string }[];
}

const CHAPTERS: ShowcaseChapter[] = [
  {
    id: 'live-spot',
    num: '01',
    eyebrow: 'Live Market Transparency',
    plan: 'Free & Paid',
    title: 'Show live metal rates the second shoppers land.',
    summary:
      'Replace static banners with calm, real-time Gold, Silver, Platinum, and Palladium rates that blend cleanly into your theme—scrolling or static, in any of 22 currencies.',
    businessImpact:
      'Builds immediate bullion-desk credibility and removes “is this price current?” doubt before shoppers even click a product.',
    image: '/showcase/01-live-spot-transparency.jpg',
    imageAlt: 'Luxury Shopify jewelry and bullion storefront displaying SpotMetal live spot header ticker and 4-metal price grid',
    caption: 'Live Header Ticker + 4-Metal Price Grid',
    blocks: [
      { name: 'Metal Price Ticker', type: 'Section Block' },
      { name: 'Top Header Ticker Embed', type: 'App Embed' },
      { name: 'Metal Price Grid', type: 'Section Block' },
    ],
  },
  {
    id: 'price-breakup',
    num: '02',
    eyebrow: 'High-Trust Product Pricing',
    plan: 'Free & Paid',
    title: 'Explain every gram, making charge, diamond, and tax.',
    summary:
      'Display an itemized Product Price Breakup right below your product price. Switch between 5 jewelry and bullion templates—or a classic melt calculator—with automatic updates when shoppers switch karats or weights.',
    businessImpact:
      'Turns high-ticket jewelry and bullion hesitation into confident add-to-carts with total pricing clarity.',
    image: '/showcase/02-price-breakup.jpg',
    imageAlt: 'Shopify product page for an 18K gold diamond ring showing SpotMetal collapsible Luxury Accordion Price Breakup',
    caption: '6-Template Metal Calculator & Price Breakup',
    blocks: [
      { name: '6-Template Metal Calculator & Price Breakup', type: 'Product / Section Block' },
    ],
  },
  {
    id: 'checkout-stock',
    num: '03',
    eyebrow: 'Checkout Lock & Branch Stock',
    plan: 'Pro & Advanced',
    title: 'Freeze cart prices for 4 minutes—and show live pickup stock.',
    summary:
      'Give every shopper a personal Spot Price Lock countdown timer in the Cart Drawer and Cart Page (working on Shopify Basic through Plus), paired with real-time Warehouse Shipping and Boutique Pickup badges.',
    businessImpact:
      'Eliminates mid-checkout price-jump drop-offs during volatile market swings while converting local pickup buyers faster.',
    image: '/showcase/03-price-lock-stock.jpg',
    imageAlt: 'Shopify Cart Drawer showing SpotMetal 03:58 Bullion Price Lock timer alongside Multi-Location Warehouse and Boutique Pickup badges',
    caption: 'Spot Price Lock Cart Timer + Multi-Location Availability',
    blocks: [
      { name: 'Spot Price Lock (Cart Embed)', type: 'App Embed' },
      { name: 'Cart Page Price Locker', type: 'Cart Block' },
      { name: 'Multi-Location Availability', type: 'Product Block' },
    ],
  },
  {
    id: 'buyback-desk',
    num: '04',
    eyebrow: 'Circular Buyback Desk',
    plan: 'Pro & Advanced',
    title: 'Turn customer gold & jewelry into daily store inventory.',
    summary:
      'Embed live Bid-priced Buyback Calculators, one-click “Sell Your Metal” product buttons, multi-step Buyback Form Studio wizards with photo uploads, and floating corner triggers anywhere on your store.',
    businessImpact:
      'Opens a high-margin second revenue loop by capturing scrap and bullion trade-in leads automatically into your Buyback Orders console.',
    image: '/showcase/04-buyback-desk.jpg',
    imageAlt: 'SpotMetal Classic Warm Gold Buyback Price Calculator showing live 24K gold offer and Sell Your Metal storefront button',
    caption: 'Buyback Calculator, PDP Button, Form Studio & Popup',
    blocks: [
      { name: 'Product Buyback Calculator', type: 'Product Block' },
      { name: 'Buyback Button (PDP)', type: 'Product Block' },
      { name: 'Buyback Form Studio', type: 'Section Block' },
      { name: 'Floating Buyback Popup', type: 'App Embed' },
    ],
  },
];

const ATELIER_SHADOW =
  'shadow-[0_1px_2px_rgba(20,20,19,0.04),0_18px_44px_-18px_rgba(20,20,19,0.16)] dark:shadow-[0_1px_2px_rgba(0,0,0,0.35),0_22px_52px_-18px_rgba(0,0,0,0.75)]';

export function WidgetScrollShowcase() {
  const reduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const railRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ['start 65%', 'end 65%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.4,
  });

  useEffect(() => {
    const nodes = stepRefs.current.filter(Boolean) as HTMLDivElement[];
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-chapter-index'));
            if (!Number.isNaN(idx)) setActiveIndex(idx);
          }
        });
      },
      { rootMargin: '-32% 0px -46% 0px', threshold: 0.1 },
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  const jumpToChapter = (idx: number) => {
    setActiveIndex(idx);
    const target = stepRefs.current[idx];
    if (target) {
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    }
  };

  const activeChapter = CHAPTERS[activeIndex] ?? CHAPTERS[0];

  return (
    <div className="space-y-12">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 tag-label text-[#9A7214] dark:text-[#D4AF37]">
            <Layers className="size-3.5" aria-hidden="true" />
            <span>03 / 11 Storefront Blocks &amp; Embeds</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#141413] dark:text-[#F5F2EB] tracking-tight leading-[1.08]">
            Drop live metal tools straight into your{' '}
            <span className="font-serif-italic font-normal text-[#9A7214] dark:text-[#D4AF37]">
              Shopify Theme Editor.
            </span>
          </h2>
          <p className="text-base text-[#57534E] dark:text-[#A8A29E] leading-relaxed">
            Every block is native Online Store 2.0—zero theme code edits. Scroll through the four shopper journeys powered by SpotMetal’s 11 storefront widgets.
          </p>
        </div>

        <a
          href="/docs/storefront-widgets"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#9A7214] dark:text-[#D4AF37] hover:underline self-start md:self-end"
        >
          <span>Read full 11-widget guide</span>
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* ═══════════════════ DESKTOP: STICKY EDITORIAL SPLIT-SCROLL ═══════════════════ */}
      <div ref={railRef} className="hidden lg:grid lg:grid-cols-12 gap-12 xl:gap-16 items-start">
        {/* Left Scrolling Narrative Rail (5 cols) */}
        <div className="lg:col-span-5 relative pl-7 space-y-8">
          {/* Continuous Vertical Scroll Progress Track */}
          <div
            aria-hidden="true"
            className="absolute left-0 top-3 bottom-3 w-[2px] rounded-full bg-[#E7E2D8] dark:bg-[#262422] overflow-hidden"
          >
            <motion.div
              className="w-full h-full origin-top bg-[#9A7214] dark:bg-[#D4AF37]"
              style={{ scaleY: reduced ? 1 : smoothProgress }}
            />
          </div>

          {CHAPTERS.map((ch, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={ch.id}
                ref={(el) => {
                  stepRefs.current[idx] = el;
                }}
                data-chapter-index={idx}
                onClick={() => setActiveIndex(idx)}
                className={`min-h-[340px] flex flex-col justify-center rounded-3xl p-7 border transition-all duration-300 cursor-pointer ${
                  isActive
                    ? `bg-white dark:bg-[#131315] border-[#9A7214]/45 dark:border-[#D4AF37]/45 opacity-100 ${ATELIER_SHADOW}`
                    : 'bg-white/55 dark:bg-[#131315]/50 border-[#E7E2D8] dark:border-[#262422] opacity-65 hover:opacity-90'
                }`}
              >
                <div className="space-y-4">
                  {/* Chapter Index + Plan */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#9A7214] dark:text-[#D4AF37]">
                      <span>{ch.num}</span>
                      <span className="text-[#D6CEBE] dark:text-[#3A3631]">/</span>
                      <span>{ch.eyebrow}</span>
                    </span>
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#FAF8F5] dark:bg-[#1B1A19] text-[#57534E] dark:text-[#A8A29E] border border-[#E7E2D8] dark:border-[#262422]">
                      {ch.plan}
                    </span>
                  </div>

                  {/* Outcome Headline */}
                  <h3 className="text-2xl font-bold font-title text-[#141413] dark:text-[#F5F2EB] leading-snug">
                    {ch.title}
                  </h3>

                  {/* Plain-English Summary */}
                  <p className="text-sm text-[#57534E] dark:text-[#A8A29E] leading-relaxed">
                    {ch.summary}
                  </p>

                  {/* Business Impact Line */}
                  <div className="pl-3.5 border-l-2 border-[#9A7214]/60 dark:border-[#D4AF37]/60 text-xs sm:text-[13px] text-[#141413] dark:text-[#E7E2D8] leading-relaxed">
                    {ch.businessImpact}
                  </div>

                  {/* Included Shopify Blocks */}
                  <div className="pt-2 flex flex-wrap gap-1.5">
                    {ch.blocks.map((b) => (
                      <span
                        key={b.name}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FAF8F5] dark:bg-[#0D0D0F] border border-[#E7E2D8] dark:border-[#262422] text-[11px] text-[#44403C] dark:text-[#D6D3CE]"
                      >
                        <span className="font-medium">{b.name}</span>
                        <span className="font-mono text-[10px] text-[#78716C]">· {b.type}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Sticky Elevated Atelier Vitrine Frame (7 cols) */}
        <div className="lg:col-span-7 sticky top-24">
          <div
            className={`rounded-3xl bg-white dark:bg-[#131315] border border-[#E7E2D8] dark:border-[#262422] p-3.5 sm:p-4 space-y-3.5 ${ATELIER_SHADOW}`}
          >
            {/* Visual Stage */}
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#FAF8F5] dark:bg-[#0D0D0F] border border-[#E7E2D8]/80 dark:border-[#262422]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={activeChapter.id}
                  src={activeChapter.image}
                  alt={activeChapter.imageAlt}
                  initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduced ? { opacity: 1 } : { opacity: 0, y: -10, scale: 0.99 }}
                  transition={{ duration: reduced ? 0 : 0.36, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>

            {/* Bottom Caption Bar + Interactive 01–04 Pills */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-1">
              <div className="min-w-0">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#9A7214] dark:text-[#D4AF37]">
                  {activeChapter.num} · {activeChapter.plan}
                </div>
                <div className="text-sm font-semibold text-[#141413] dark:text-[#F5F2EB] truncate">
                  {activeChapter.caption}
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5" role="group" aria-label="Jump to storefront chapter">
                {CHAPTERS.map((ch, idx) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => jumpToChapter(idx)}
                    aria-label={`View chapter ${ch.num}: ${ch.eyebrow}`}
                    aria-pressed={idx === activeIndex}
                    className={`h-8 px-3 rounded-full text-xs font-mono transition-colors cursor-pointer ${
                      idx === activeIndex
                        ? 'bg-[#141413] text-[#FAF8F5] dark:bg-[#D4AF37] dark:text-[#0A0A0B] font-semibold'
                        : 'bg-[#FAF8F5] dark:bg-[#1B1A19] text-[#57534E] dark:text-[#A8A29E] border border-[#E7E2D8] dark:border-[#262422] hover:border-[#C5B9A3]'
                    }`}
                  >
                    {ch.num}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ═══════════════════ MOBILE & TABLET: STACKED CHAPTER CARDS ═══════════════════ */}
      <div className="grid grid-cols-1 gap-6 lg:hidden">
        {CHAPTERS.map((ch) => (
          <motion.article
            key={ch.id}
            initial={reduced ? undefined : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduced ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
            className={`rounded-3xl bg-white dark:bg-[#131315] border border-[#E7E2D8] dark:border-[#262422] overflow-hidden ${ATELIER_SHADOW}`}
          >
            <div className="p-3 bg-[#FAF8F5] dark:bg-[#0D0D0F] border-b border-[#E7E2D8] dark:border-[#262422]">
              <img
                src={ch.image}
                alt={ch.imageAlt}
                loading="lazy"
                className="w-full aspect-[4/3] object-cover rounded-2xl border border-[#E7E2D8]/80 dark:border-[#262422]"
              />
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#9A7214] dark:text-[#D4AF37]">
                  {ch.num} / {ch.eyebrow}
                </span>
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#FAF8F5] dark:bg-[#1B1A19] text-[#57534E] dark:text-[#A8A29E] border border-[#E7E2D8] dark:border-[#262422]">
                  {ch.plan}
                </span>
              </div>

              <h3 className="text-xl font-bold font-title text-[#141413] dark:text-[#F5F2EB] leading-snug">
                {ch.title}
              </h3>

              <p className="text-sm text-[#57534E] dark:text-[#A8A29E] leading-relaxed">
                {ch.summary}
              </p>

              <div className="pl-3 border-l-2 border-[#9A7214]/60 dark:border-[#D4AF37]/60 text-xs text-[#141413] dark:text-[#E7E2D8] leading-relaxed">
                {ch.businessImpact}
              </div>

              <div className="pt-1 flex flex-wrap gap-1.5">
                {ch.blocks.map((b) => (
                  <span
                    key={b.name}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FAF8F5] dark:bg-[#0D0D0F] border border-[#E7E2D8] dark:border-[#262422] text-[11px] text-[#44403C] dark:text-[#D6D3CE]"
                  >
                    <span className="font-medium">{b.name}</span>
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
