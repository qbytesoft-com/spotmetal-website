"use client";

import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Lock,
  RefreshCw,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Tag,
} from 'lucide-react';
import { PillTabs } from '../motion-brew/pill-tabs';
import { RollingStepper } from '../motion-brew/rolling-stepper';
import { VerifyFlow } from '../motion-brew/verify-flow';
import { NumberTicker } from '../affectui/number-ticker';
import { Badge } from '../affectui/badge';
import { LIVE_SAMPLE_RATES } from '../../data/spotmetal-truth';

type MetalKey = 'gold' | 'silver' | 'platinum' | 'palladium';
type TemplateKey =
  | 'luxury_accordion'
  | 'bullion_spec'
  | 'editorial_ledger'
  | 'compact_drawer'
  | 'dark_vault'
  | 'interactive_classic';

const METAL_META: Record<
  MetalKey,
  {
    label: string;
    symbol: string;
    spotPerGram: number;
    bidPerGram: number;
    purities: { label: string; factor: number }[];
  }
> = {
  gold: {
    label: 'Gold',
    symbol: 'XAU',
    spotPerGram: LIVE_SAMPLE_RATES[0].spotPerGram,
    bidPerGram: LIVE_SAMPLE_RATES[0].bidPerGram,
    purities: [
      { label: '24K (999)', factor: 0.999 },
      { label: '22K (916)', factor: 0.916 },
      { label: '18K (750)', factor: 0.75 },
      { label: '14K (585)', factor: 0.585 },
      { label: '10K (417)', factor: 0.417 },
      { label: '9K (375)', factor: 0.375 },
    ],
  },
  silver: {
    label: 'Silver',
    symbol: 'XAG',
    spotPerGram: LIVE_SAMPLE_RATES[1].spotPerGram,
    bidPerGram: LIVE_SAMPLE_RATES[1].bidPerGram,
    purities: [
      { label: '999 Fine', factor: 0.999 },
      { label: '925 Sterling', factor: 0.925 },
      { label: '900 Coin', factor: 0.9 },
    ],
  },
  platinum: {
    label: 'Platinum',
    symbol: 'XPT',
    spotPerGram: LIVE_SAMPLE_RATES[2].spotPerGram,
    bidPerGram: LIVE_SAMPLE_RATES[2].bidPerGram,
    purities: [
      { label: '999 Fine', factor: 0.999 },
      { label: '950 Jewelry', factor: 0.95 },
      { label: '900 Alloy', factor: 0.9 },
    ],
  },
  palladium: {
    label: 'Palladium',
    symbol: 'XPD',
    spotPerGram: LIVE_SAMPLE_RATES[3].spotPerGram,
    bidPerGram: LIVE_SAMPLE_RATES[3].bidPerGram,
    purities: [
      { label: '999 Fine', factor: 0.999 },
      { label: '950 Alloy', factor: 0.95 },
    ],
  },
};

const TEMPLATES: { id: TemplateKey; label: string; note: string }[] = [
  { id: 'luxury_accordion', label: 'Luxury Accordion', note: 'Best for fine jewelry PDPs' },
  { id: 'bullion_spec', label: 'Bullion Spec Card', note: '2×2 specs for bars & coins' },
  { id: 'editorial_ledger', label: 'Editorial Ledger', note: 'Always-open receipt ledger' },
  { id: 'compact_drawer', label: 'Compact Inline', note: 'Single-line expandable strip' },
  { id: 'dark_vault', label: 'Dark Vault', note: 'Obsidian & gold luxury card' },
  { id: 'interactive_classic', label: 'Classic Calculator', note: 'Public melt calculator' },
];

const ATELIER_SHADOW =
  'shadow-[0_1px_2px_rgba(20,20,19,0.04),0_14px_34px_-18px_rgba(20,20,19,0.14)] dark:shadow-[0_1px_2px_rgba(0,0,0,0.35),0_18px_42px_-18px_rgba(0,0,0,0.72)]';

const usd = (n: number) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function InteractiveWorkbench() {
  const [activeTab, setActiveTab] = useState('breakup');

  /* ── Simulator 1: Formula & 6-Template Price Breakup ── */
  const [metal, setMetal] = useState<MetalKey>('gold');
  const [purityIndex, setPurityIndex] = useState(2);
  const [weightGrams, setWeightGrams] = useState(6);
  const [makingCharge, setMakingCharge] = useState(145);
  const [stoneCharge, setStoneCharge] = useState(240);
  const [taxPercent, setTaxPercent] = useState(3);
  const [template, setTemplate] = useState<TemplateKey>('luxury_accordion');
  const [accordionOpen, setAccordionOpen] = useState(true);

  const activeMetal = METAL_META[metal];
  const activePurity = activeMetal.purities[purityIndex] ?? activeMetal.purities[0];

  const breakupMath = useMemo(() => {
    const purityRatePerGram = activeMetal.spotPerGram * activePurity.factor;
    const metalSubtotal = purityRatePerGram * weightGrams;
    const subtotalBeforeTax = metalSubtotal + makingCharge + stoneCharge;
    const taxAmount = subtotalBeforeTax * (taxPercent / 100);
    const total = subtotalBeforeTax + taxAmount;
    return { purityRatePerGram, metalSubtotal, subtotalBeforeTax, taxAmount, total };
  }, [activeMetal, activePurity, weightGrams, makingCharge, stoneCharge, taxPercent]);

  /* ── Simulator 2: Spot Price Lock Cart Timer ── */
  const [lockPresetMins, setLockPresetMins] = useState<4 | 5 | 15>(4);
  const [mixedCart, setMixedCart] = useState(true);
  const [checkoutMode, setCheckoutMode] = useState<'smart_native' | 'draft_order' | 'plus_transform'>('smart_native');
  const [secondsLeft, setSecondsLeft] = useState(4 * 60);

  useEffect(() => {
    setSecondsLeft(lockPresetMins * 60);
  }, [lockPresetMins, mixedCart]);

  useEffect(() => {
    if (activeTab !== 'pricelock') return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 1 ? prev - 1 : lockPresetMins * 60));
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeTab, lockPresetMins]);

  const effectiveLockMins = mixedCart ? Math.min(lockPresetMins, 4) : lockPresetMins;
  const displaySeconds = Math.min(secondsLeft, effectiveLockMins * 60);
  const minsStr = String(Math.floor(displaySeconds / 60)).padStart(2, '0');
  const secsStr = String(displaySeconds % 60).padStart(2, '0');
  const lockProgressPct = Math.max(4, Math.round((displaySeconds / (effectiveLockMins * 60)) * 100));

  /* ── Simulator 3: Buyback Estimator ── */
  const [bbMetal, setBbMetal] = useState<MetalKey>('gold');
  const [bbPurityIdx, setBbPurityIdx] = useState(1);
  const [bbWeight, setBbWeight] = useState(18);
  const [bbUnit, setBbUnit] = useState<'g' | 'oz'>('g');
  const [bbMarginPct, setBbMarginPct] = useState(10);
  const [bbSubmitted, setBbSubmitted] = useState(false);

  const bbMetalData = METAL_META[bbMetal];
  const bbPurityData = bbMetalData.purities[bbPurityIdx] ?? bbMetalData.purities[0];
  const bbGrams = bbUnit === 'oz' ? bbWeight * 31.1035 : bbWeight;
  const bbMeltValue = bbMetalData.bidPerGram * bbPurityData.factor * bbGrams;
  const bbOffer = bbMeltValue * (1 - bbMarginPct / 100);
  const bbSpread = bbMeltValue - bbOffer;

  /* ── Simulator 4: Price-Change Threshold & Stop-Loss Visualizer ── */
  const [spotDeltaOz, setSpotDeltaOz] = useState(14);
  const [thresholdMode, setThresholdMode] = useState<'fixed' | 'percent'>('fixed');
  const [thresholdVal, setThresholdVal] = useState(2);
  const [floorPrice, setFloorPrice] = useState(525);
  const basePublishedPrice = 545.0;
  const braceletGrams = 7.2;
  const braceletPurity = 0.585;

  const thresholdMath = useMemo(() => {
    const newSpotOz = LIVE_SAMPLE_RATES[0].spotPerOz + spotDeltaOz;
    const deltaPerGram = spotDeltaOz / 31.1035;
    const rawCalculated = basePublishedPrice + deltaPerGram * braceletGrams * braceletPurity * 1.15;
    const diff = rawCalculated - basePublishedPrice;
    const absDiff = Math.abs(diff);
    const neededDiff = thresholdMode === 'fixed' ? thresholdVal : basePublishedPrice * (thresholdVal / 100);
    const belowFloor = rawCalculated < floorPrice;
    const shouldPush = !belowFloor && absDiff >= neededDiff;
    const liveShopifyPrice = belowFloor ? basePublishedPrice : shouldPush ? rawCalculated : basePublishedPrice;
    return { newSpotOz, rawCalculated, diff, absDiff, neededDiff, belowFloor, shouldPush, liveShopifyPrice };
  }, [spotDeltaOz, thresholdMode, thresholdVal, floorPrice]);

  return (
    <section id="live-lab" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="max-w-3xl space-y-4 mb-10">
        <div className="tag-label text-[#9A7214] dark:text-[#D4AF37]">01 / Interactive Merchant Workbench</div>
        <h2 className="text-3xl sm:text-5xl font-bold text-[#141413] dark:text-[#F5F2EB] tracking-tight leading-[1.08]">
          Test how SpotMetal prices, locks, and protects your catalog—
          <span className="font-serif-italic font-normal text-[#9A7214] dark:text-[#D4AF37]">live.</span>
        </h2>
        <p className="text-base sm:text-lg text-[#57534E] dark:text-[#A8A29E] leading-relaxed">
          Switch between all four real store workflows below. Adjust purity, weight, timers, or spot swings and inspect the exact math in real time.
        </p>
      </div>

      {/* Motion Brew PillTabs Switcher */}
      <div className="mb-8 overflow-x-auto pb-2">
        <div className="mb-atelier-tabs inline-block min-w-max">
          <PillTabs
            value={activeTab}
            onValueChange={setActiveTab}
            label="Interactive SpotMetal simulators"
            stretch={0.38}
            blur={5}
            tabs={[
              { id: 'breakup', label: '01 · Price Breakup (6 Styles)' },
              { id: 'pricelock', label: '02 · Spot Price Lock Timer' },
              { id: 'buyback', label: '03 · Buyback Estimator' },
              { id: 'stoploss', label: '04 · Threshold & Stop-Loss' },
            ]}
            className="[&_[role=tablist]]:rounded-full [&_[role=tablist]]:p-1.5 [&_[role=tab]]:px-4 [&_[role=tab]]:py-2 [&_[role=tab]]:text-xs sm:[&_[role=tab]]:text-sm"
          />
        </div>
      </div>

      {/* Main Workbench Card */}
      <div
        className={`rounded-3xl bg-white dark:bg-[#131315] border border-[#E7E2D8] dark:border-[#262422] p-6 sm:p-8 lg:p-10 ${ATELIER_SHADOW}`}
      >
        {/* ═══════════════ TAB 1: FORMULA & 6-TEMPLATE PRICE BREAKUP ═══════════════ */}
        {activeTab === 'breakup' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="tag-label text-[#9A7214] dark:text-[#D4AF37] mb-1.5">
                  Configure Sample Product
                </div>
                <h3 className="text-xl font-bold text-[#141413] dark:text-[#F5F2EB]">
                  Metal, purity, weight &amp; craftsmanship charges
                </h3>
              </div>

              {/* Metal Selector */}
              <div className="space-y-2">
                <span className="text-xs font-medium text-[#78716C] block">Metal</span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(Object.keys(METAL_META) as MetalKey[]).map((key) => {
                    const active = metal === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => {
                          setMetal(key);
                          setPurityIndex(0);
                        }}
                        className={`px-3 py-2.5 rounded-xl text-sm font-medium border transition-colors text-left cursor-pointer ${
                          active
                            ? 'bg-[#FAF6EC] dark:bg-[#D4AF37]/15 border-[#9A7214] dark:border-[#D4AF37] text-[#141413] dark:text-[#F5F2EB]'
                            : 'bg-[#FAF8F5] dark:bg-[#0D0D0F] border-[#E7E2D8] dark:border-[#262422] text-[#57534E] dark:text-[#A8A29E] hover:border-[#C5B9A3]'
                        }`}
                      >
                        <div className="font-semibold">{METAL_META[key].label}</div>
                        <div className="text-[11px] font-mono text-[#78716C] tabular-nums">
                          {usd(METAL_META[key].spotPerGram)}/g
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Purity Selector */}
              <div className="space-y-2">
                <span className="text-xs font-medium text-[#78716C] block">Karat / Purity</span>
                <div className="flex flex-wrap gap-2">
                  {activeMetal.purities.map((p, idx) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => setPurityIndex(idx)}
                      className={`px-3 py-1.5 rounded-full text-xs font-mono border transition-colors cursor-pointer ${
                        purityIndex === idx
                          ? 'bg-[#141413] text-[#FAF8F5] border-[#141413] dark:bg-[#D4AF37] dark:text-[#0A0A0B] dark:border-[#D4AF37] font-semibold'
                          : 'bg-[#FAF8F5] dark:bg-[#0D0D0F] border-[#E7E2D8] dark:border-[#262422] text-[#57534E] dark:text-[#A8A29E]'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Weight Stepper + Making/Stone/Tax */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#FAF8F5] dark:bg-[#0D0D0F] border border-[#E7E2D8] dark:border-[#262422] space-y-2.5">
                  <label className="text-xs font-medium text-[#78716C] block">Weight (grams)</label>
                  <div className="flex items-center justify-between gap-3">
                    <RollingStepper
                      value={weightGrams}
                      onValueChange={setWeightGrams}
                      min={1}
                      max={100}
                      step={1}
                      label="Weight in grams"
                    />
                    <span className="text-xs font-mono text-[#78716C] tabular-nums">
                      {(weightGrams / 31.1035).toFixed(2)} oz
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF8F5] dark:bg-[#0D0D0F] border border-[#E7E2D8] dark:border-[#262422] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="making-range" className="text-[#78716C]">
                      Making Charge
                    </label>
                    <span className="font-mono text-[#141413] dark:text-[#F5F2EB] tabular-nums">{usd(makingCharge)}</span>
                  </div>
                  <input
                    id="making-range"
                    type="range"
                    min={0}
                    max={400}
                    step={5}
                    value={makingCharge}
                    onChange={(e) => setMakingCharge(Number(e.target.value))}
                    className="w-full accent-[#9A7214] dark:accent-[#D4AF37] cursor-pointer"
                  />
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF8F5] dark:bg-[#0D0D0F] border border-[#E7E2D8] dark:border-[#262422] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="stone-range" className="text-[#78716C]">
                      Diamonds / Stones
                    </label>
                    <span className="font-mono text-[#141413] dark:text-[#F5F2EB] tabular-nums">{usd(stoneCharge)}</span>
                  </div>
                  <input
                    id="stone-range"
                    type="range"
                    min={0}
                    max={1200}
                    step={20}
                    value={stoneCharge}
                    onChange={(e) => setStoneCharge(Number(e.target.value))}
                    className="w-full accent-[#9A7214] dark:accent-[#D4AF37] cursor-pointer"
                  />
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF8F5] dark:bg-[#0D0D0F] border border-[#E7E2D8] dark:border-[#262422] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="tax-range" className="text-[#78716C]">
                      GST / VAT %
                    </label>
                    <span className="font-mono text-[#141413] dark:text-[#F5F2EB] tabular-nums">{taxPercent}%</span>
                  </div>
                  <input
                    id="tax-range"
                    type="range"
                    min={0}
                    max={20}
                    step={1}
                    value={taxPercent}
                    onChange={(e) => setTaxPercent(Number(e.target.value))}
                    className="w-full accent-[#9A7214] dark:accent-[#D4AF37] cursor-pointer"
                  />
                </div>
              </div>

              {/* 6-Template Switcher */}
              <div className="space-y-2">
                <span className="text-xs font-medium text-[#78716C] block">
                  Preview Storefront Template (6 Included on Every Plan)
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {TEMPLATES.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        setTemplate(t.id);
                        setAccordionOpen(true);
                      }}
                      className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                        template === t.id
                          ? 'bg-[#FAF6EC] dark:bg-[#D4AF37]/15 border-[#9A7214] dark:border-[#D4AF37] text-[#141413] dark:text-[#F5F2EB]'
                          : 'bg-[#FAF8F5] dark:bg-[#0D0D0F] border-[#E7E2D8] dark:border-[#262422] text-[#57534E] dark:text-[#A8A29E]'
                      }`}
                    >
                      <div className="text-xs font-semibold">{t.label}</div>
                      <div className="text-[11px] text-[#78716C] mt-0.5">{t.note}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Live Storefront Preview */}
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#78716C]">LIVE STOREFRONT BLOCK PREVIEW</span>
                <span className="text-xs font-mono text-[#9A7214] dark:text-[#D4AF37] tabular-nums">
                  {usd(breakupMath.purityRatePerGram)}/g today
                </span>
              </div>

              {template === 'luxury_accordion' && (
                <div className={`rounded-2xl bg-[#FAF8F5] dark:bg-[#0D0D0F] border border-[#E7E2D8] dark:border-[#262422] overflow-hidden ${ATELIER_SHADOW}`}>
                  <button
                    type="button"
                    onClick={() => setAccordionOpen((v) => !v)}
                    aria-expanded={accordionOpen}
                    className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-[#F3EFE8] dark:hover:bg-[#171615] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <Tag className="size-4 text-[#9A7214] dark:text-[#D4AF37]" aria-hidden="true" />
                      <span className="text-xs font-mono font-bold tracking-widest text-[#141413] dark:text-[#F5F2EB]">
                        PRICE BREAKUP
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-mono bg-white dark:bg-[#1B1A19] text-[#9A7214] dark:text-[#D4AF37] border border-[#E7E2D8] dark:border-[#262422] tabular-nums">
                        {usd(breakupMath.purityRatePerGram)}/g
                      </span>
                    </div>
                    <ChevronDown
                      className={`size-4 text-[#78716C] transition-transform ${accordionOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {accordionOpen && (
                    <div className="px-5 pb-5 pt-3 border-t border-[#E7E2D8] dark:border-[#262422] space-y-3 text-sm bg-white dark:bg-[#131315]">
                      <div className="flex justify-between text-[#57534E] dark:text-[#A8A29E]">
                        <span>
                          {activePurity.label} {activeMetal.label} ({weightGrams.toFixed(1)} g)
                        </span>
                        <span className="font-mono text-[#141413] dark:text-[#F5F2EB] tabular-nums">{usd(breakupMath.metalSubtotal)}</span>
                      </div>
                      <div className="flex justify-between text-[#57534E] dark:text-[#A8A29E]">
                        <span>Craftsmanship &amp; Making Charges</span>
                        <span className="font-mono text-[#141413] dark:text-[#F5F2EB] tabular-nums">{usd(makingCharge)}</span>
                      </div>
                      {stoneCharge > 0 && (
                        <div className="flex justify-between text-[#57534E] dark:text-[#A8A29E]">
                          <span>Diamonds / Gemstones</span>
                          <span className="font-mono text-[#141413] dark:text-[#F5F2EB] tabular-nums">{usd(stoneCharge)}</span>
                        </div>
                      )}
                      {taxPercent > 0 && (
                        <div className="flex justify-between text-[#57534E] dark:text-[#A8A29E]">
                          <span>GST / Tax ({taxPercent}%)</span>
                          <span className="font-mono text-[#141413] dark:text-[#F5F2EB] tabular-nums">{usd(breakupMath.taxAmount)}</span>
                        </div>
                      )}
                      <div className="pt-3 border-t border-[#E7E2D8] dark:border-[#262422] flex items-baseline justify-between">
                        <span className="font-semibold text-[#141413] dark:text-[#F5F2EB]">Live Storefront Price</span>
                        <span className="text-2xl font-bold font-mono text-[#9A7214] dark:text-[#D4AF37] tabular-nums">
                          $<NumberTicker value={Number(breakupMath.total.toFixed(2))} format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }} />
                        </span>
                      </div>
                      <p className="text-[11px] text-[#78716C]">
                        * Inclusive of {taxPercent}% GST. Updates automatically when shoppers switch variants.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {template === 'bullion_spec' && (
                <div className={`rounded-2xl bg-[#FAF8F5] dark:bg-[#0D0D0F] border border-[#E7E2D8] dark:border-[#262422] p-5 space-y-5 ${ATELIER_SHADOW}`}>
                  <div className="flex items-center justify-between">
                    <span className="tag-label text-[#9A7214] dark:text-[#D4AF37]">Modern Bullion Spec Card</span>
                    <span className="text-xs font-mono text-[#78716C]">{activeMetal.symbol}/USD</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-white dark:bg-[#131315] border border-[#E7E2D8] dark:border-[#262422]">
                      <div className="text-[11px] text-[#78716C]">Metal</div>
                      <div className="text-sm font-semibold text-[#141413] dark:text-[#F5F2EB]">{activeMetal.label}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-white dark:bg-[#131315] border border-[#E7E2D8] dark:border-[#262422]">
                      <div className="text-[11px] text-[#78716C]">Purity</div>
                      <div className="text-sm font-semibold text-[#141413] dark:text-[#F5F2EB]">{activePurity.label}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-white dark:bg-[#131315] border border-[#E7E2D8] dark:border-[#262422]">
                      <div className="text-[11px] text-[#78716C]">Weight</div>
                      <div className="text-sm font-mono font-semibold text-[#141413] dark:text-[#F5F2EB] tabular-nums">{weightGrams.toFixed(2)} g</div>
                    </div>
                    <div className="p-3 rounded-xl bg-white dark:bg-[#131315] border border-[#E7E2D8] dark:border-[#262422]">
                      <div className="text-[11px] text-[#78716C]">Live Rate / g</div>
                      <div className="text-sm font-mono font-semibold text-[#9A7214] dark:text-[#D4AF37] tabular-nums">
                        {usd(breakupMath.purityRatePerGram)}
                      </div>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-[#E7E2D8] dark:border-[#262422] flex items-center justify-between">
                    <span className="text-sm text-[#57534E] dark:text-[#A8A29E]">Calculated Total</span>
                    <span className="text-2xl font-bold font-mono text-[#141413] dark:text-[#F5F2EB] tabular-nums">
                      {usd(breakupMath.total)}
                    </span>
                  </div>
                </div>
              )}

              {template === 'editorial_ledger' && (
                <div className={`rounded-2xl bg-white dark:bg-[#0D0D0F] border border-[#E7E2D8] dark:border-[#262422] p-6 space-y-4 ${ATELIER_SHADOW}`}>
                  <div className="border-b-2 border-[#141413] dark:border-[#D4AF37] pb-3 flex items-center justify-between">
                    <span className="font-title font-bold text-[#141413] dark:text-[#F5F2EB] tracking-tight">Atelier Cost Ledger</span>
                    <span className="text-xs font-mono text-[#9A7214] dark:text-[#D4AF37]">{activePurity.label}</span>
                  </div>
                  <div className="divide-y divide-dashed divide-[#E7E2D8] dark:divide-[#262422] text-sm">
                    <div className="py-2.5 flex justify-between">
                      <span className="text-[#57534E] dark:text-[#A8A29E]">Metal Content ({weightGrams} g)</span>
                      <span className="font-mono text-[#141413] dark:text-[#F5F2EB] tabular-nums">{usd(breakupMath.metalSubtotal)}</span>
                    </div>
                    <div className="py-2.5 flex justify-between">
                      <span className="text-[#57534E] dark:text-[#A8A29E]">Making &amp; Fabrication</span>
                      <span className="font-mono text-[#141413] dark:text-[#F5F2EB] tabular-nums">{usd(makingCharge)}</span>
                    </div>
                    <div className="py-2.5 flex justify-between">
                      <span className="text-[#57534E] dark:text-[#A8A29E]">Stones &amp; Setting</span>
                      <span className="font-mono text-[#141413] dark:text-[#F5F2EB] tabular-nums">{usd(stoneCharge)}</span>
                    </div>
                    <div className="py-2.5 flex justify-between">
                      <span className="text-[#57534E] dark:text-[#A8A29E]">Tax ({taxPercent}%)</span>
                      <span className="font-mono text-[#141413] dark:text-[#F5F2EB] tabular-nums">{usd(breakupMath.taxAmount)}</span>
                    </div>
                  </div>
                  <div className="pt-2 flex justify-between items-baseline">
                    <span className="text-xs font-mono uppercase tracking-wider text-[#78716C]">Total Retail</span>
                    <span className="text-2xl font-bold font-mono text-[#141413] dark:text-[#F5F2EB] tabular-nums">
                      {usd(breakupMath.total)}
                    </span>
                  </div>
                </div>
              )}

              {template === 'compact_drawer' && (
                <div className={`rounded-2xl bg-[#FAF8F5] dark:bg-[#0D0D0F] border border-[#E7E2D8] dark:border-[#262422] p-4 space-y-3 ${ATELIER_SHADOW}`}>
                  <button
                    type="button"
                    onClick={() => setAccordionOpen((v) => !v)}
                    className="w-full flex flex-wrap items-center justify-between gap-2 text-xs font-mono cursor-pointer"
                  >
                    <span className="text-[#141413] dark:text-[#F5F2EB]">
                      {activePurity.label} {activeMetal.label} · {weightGrams} g ·{' '}
                      <span className="text-[#9A7214] dark:text-[#D4AF37]">{usd(breakupMath.purityRatePerGram)}/g</span>
                    </span>
                    <span className="text-[#141413] dark:text-[#F5F2EB] font-semibold">
                      {accordionOpen ? 'Hide Breakup ▴' : 'View Breakup ▾'}
                    </span>
                  </button>
                  {accordionOpen && (
                    <div className="pt-3 border-t border-[#E7E2D8] dark:border-[#262422] grid grid-cols-2 gap-2 text-xs text-[#57534E] dark:text-[#A8A29E]">
                      <div>Metal: <strong className="text-[#141413] dark:text-[#F5F2EB] tabular-nums">{usd(breakupMath.metalSubtotal)}</strong></div>
                      <div>Making: <strong className="text-[#141413] dark:text-[#F5F2EB] tabular-nums">{usd(makingCharge)}</strong></div>
                      <div>Stones: <strong className="text-[#141413] dark:text-[#F5F2EB] tabular-nums">{usd(stoneCharge)}</strong></div>
                      <div>Total: <strong className="text-[#9A7214] dark:text-[#D4AF37] tabular-nums">{usd(breakupMath.total)}</strong></div>
                    </div>
                  )}
                </div>
              )}

              {template === 'dark_vault' && (
                <div className="rounded-2xl bg-[#131315] border border-[#D4AF37]/35 p-6 space-y-4 shadow-xl text-[#F5F2EB]">
                  <div className="flex items-center justify-between">
                    <span className="tag-label text-[#D4AF37]">Dark Luxury Vault</span>
                    <span className="text-xs font-mono text-[#A8A29E] tabular-nums">Spot {usd(activeMetal.spotPerGram)}/g</span>
                  </div>
                  <div className="text-3xl font-bold font-mono text-[#E8CA6A] tabular-nums">
                    {usd(breakupMath.total)}
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#262422] text-xs">
                    <div>
                      <div className="text-[#A8A29E]">Metal</div>
                      <div className="font-mono text-[#F5F2EB] tabular-nums">{usd(breakupMath.metalSubtotal)}</div>
                    </div>
                    <div>
                      <div className="text-[#A8A29E]">Making + Stones</div>
                      <div className="font-mono text-[#F5F2EB] tabular-nums">{usd(makingCharge + stoneCharge)}</div>
                    </div>
                    <div>
                      <div className="text-[#A8A29E]">Tax ({taxPercent}%)</div>
                      <div className="font-mono text-[#F5F2EB] tabular-nums">{usd(breakupMath.taxAmount)}</div>
                    </div>
                  </div>
                </div>
              )}

              {template === 'interactive_classic' && (
                <div className={`rounded-2xl bg-[#FAF8F5] dark:bg-[#0D0D0F] border border-[#E7E2D8] dark:border-[#262422] p-6 space-y-4 ${ATELIER_SHADOW}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#141413] dark:text-[#F5F2EB]">Interactive Spot Melt Calculator</span>
                    <span className="text-xs font-mono text-[#78716C]">{activeMetal.symbol}</span>
                  </div>
                  <div className="p-4 rounded-xl bg-white dark:bg-[#131315] border border-[#E7E2D8] dark:border-[#262422] flex items-center justify-between">
                    <div>
                      <div className="text-xs text-[#78716C]">Live Melt Value ({weightGrams}g × {activePurity.label})</div>
                      <div className="text-2xl font-bold font-mono text-[#9A7214] dark:text-[#D4AF37] tabular-nums mt-1">
                        {usd(breakupMath.metalSubtotal)}
                      </div>
                    </div>
                    <Scale className="size-8 text-[#9A7214]/40 dark:text-[#D4AF37]/40" aria-hidden="true" />
                  </div>
                  <p className="text-xs text-[#78716C]">
                    Embeddable on any Shopify page or used as an automatic fallback for products without metal attributes.
                  </p>
                </div>
              )}

              <div className="p-4 rounded-2xl bg-[#FAF8F5] dark:bg-[#0D0D0F] border border-[#E7E2D8] dark:border-[#262422] text-xs text-[#57534E] dark:text-[#A8A29E] flex items-start gap-2.5">
                <CheckCircle2 className="size-4 text-[#9A7214] dark:text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Assign <strong className="text-[#141413] dark:text-[#F5F2EB]">Luxury Accordion</strong> on jewelry product templates and{' '}
                  <strong className="text-[#141413] dark:text-[#F5F2EB]">Bullion Spec Card</strong> on coin and bar templates per block in Theme Editor.
                </span>
              </div>
            </div>
          </div>
        )}

        {/* ═══════════════ TAB 2: SPOT PRICE LOCK CART TIMER ═══════════════ */}
        {activeTab === 'pricelock' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="tag-label text-[#9A7214] dark:text-[#D4AF37] mb-1.5">
                  Checkout Volatility Protection
                </div>
                <h3 className="text-xl font-bold text-[#141413] dark:text-[#F5F2EB]">
                  Freeze each shopper’s bullion price at add-to-cart—even on Shopify Basic
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#FAF8F5] dark:bg-[#0D0D0F] border border-[#E7E2D8] dark:border-[#262422] space-y-2.5">
                  <span className="text-xs text-[#78716C] block">Lock Window (1–120 min)</span>
                  <div className="flex gap-2">
                    {([4, 5, 15] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setLockPresetMins(m)}
                        className={`flex-1 py-2 rounded-full text-xs font-mono border transition-colors cursor-pointer ${
                          lockPresetMins === m
                            ? 'bg-[#141413] text-[#FAF8F5] border-[#141413] dark:bg-[#D4AF37] dark:text-[#0A0A0B] dark:border-[#D4AF37] font-semibold'
                            : 'bg-white dark:bg-[#131315] border-[#E7E2D8] dark:border-[#262422] text-[#57534E] dark:text-[#A8A29E]'
                        }`}
                      >
                        {m} min
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF8F5] dark:bg-[#0D0D0F] border border-[#E7E2D8] dark:border-[#262422] space-y-2.5">
                  <span className="text-xs text-[#78716C] block">Cart Composition</span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setMixedCart(false)}
                      className={`flex-1 py-2 px-2 rounded-full text-xs border transition-colors cursor-pointer ${
                        !mixedCart
                          ? 'bg-[#FAF6EC] dark:bg-[#D4AF37]/15 border-[#9A7214] dark:border-[#D4AF37] text-[#141413] dark:text-[#F5F2EB] font-semibold'
                          : 'bg-white dark:bg-[#131315] border-[#E7E2D8] dark:border-[#262422] text-[#57534E] dark:text-[#A8A29E]'
                      }`}
                    >
                      Bullion Only
                    </button>
                    <button
                      type="button"
                      onClick={() => setMixedCart(true)}
                      className={`flex-1 py-2 px-2 rounded-full text-xs border transition-colors cursor-pointer ${
                        mixedCart
                          ? 'bg-[#FAF6EC] dark:bg-[#D4AF37]/15 border-[#9A7214] dark:border-[#D4AF37] text-[#141413] dark:text-[#F5F2EB] font-semibold'
                          : 'bg-white dark:bg-[#131315] border-[#E7E2D8] dark:border-[#262422] text-[#57534E] dark:text-[#A8A29E]'
                      }`}
                    >
                      Mixed Cart
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs text-[#78716C] block">Checkout Enforcement Mode</span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    {
                      id: 'smart_native' as const,
                      title: 'Smart Native',
                      plan: 'Shopify Basic+',
                      desc: 'Defers scheduled catalog syncs for locked SKUs. Keeps native Shop Pay & discounts.',
                    },
                    {
                      id: 'draft_order' as const,
                      title: 'Draft Order Lock',
                      plan: 'Shopify Basic+',
                      desc: 'Creates a strict per-shopper frozen invoice so background syncs never pause.',
                    },
                    {
                      id: 'plus_transform' as const,
                      title: 'Cart Transform',
                      plan: 'Shopify Plus',
                      desc: 'Cryptographically enforces each shopper’s locked unit prices in native checkout.',
                    },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setCheckoutMode(m.id)}
                      className={`p-3.5 rounded-2xl border text-left transition-colors space-y-1.5 cursor-pointer ${
                        checkoutMode === m.id
                          ? 'bg-[#FAF6EC] dark:bg-[#D4AF37]/12 border-[#9A7214] dark:border-[#D4AF37]'
                          : 'bg-[#FAF8F5] dark:bg-[#0D0D0F] border-[#E7E2D8] dark:border-[#262422]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#141413] dark:text-[#F5F2EB]">{m.title}</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white dark:bg-[#1B1A19] text-[#9A7214] dark:text-[#D4AF37] border border-[#E7E2D8] dark:border-[#262422]">
                          {m.plan}
                        </span>
                      </div>
                      <p className="text-[11px] leading-relaxed text-[#57534E] dark:text-[#A8A29E]">{m.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className={`rounded-2xl bg-[#FAF8F5] dark:bg-[#0D0D0F] border border-[#E7E2D8] dark:border-[#262422] p-5 space-y-4 ${ATELIER_SHADOW}`}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="size-9 rounded-xl bg-white dark:bg-[#1B1A19] border border-[#E7E2D8] dark:border-[#262422] grid place-items-center text-[#9A7214] dark:text-[#D4AF37]">
                      <Lock className="size-4" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#141413] dark:text-[#F5F2EB]">Live Bullion Price Locked</div>
                      <div className="text-xs text-[#78716C]">
                        Gold snapshot: <span className="font-mono text-[#141413] dark:text-[#F5F2EB]">$2,942.10/oz</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white dark:bg-[#1B1A19] border border-[#9A7214]/40 dark:border-[#D4AF37]/40 font-mono text-base font-bold text-[#9A7214] dark:text-[#D4AF37] tabular-nums">
                    <Clock className="size-4" aria-hidden="true" />
                    <span>
                      {minsStr}:{secsStr}
                    </span>
                  </div>
                </div>

                <div className="h-1.5 w-full rounded-full bg-[#E7E2D8] dark:bg-[#262422] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#9A7214] dark:bg-[#D4AF37] transition-all duration-700"
                    style={{ width: `${lockProgressPct}%` }}
                  />
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-[#131315] border border-[#E7E2D8] dark:border-[#262422]">
                    <span className="text-[#141413] dark:text-[#F5F2EB] font-medium">1 oz 24K Gold Maple Leaf (Bullion)</span>
                    <span className="inline-flex items-center gap-2">
                      <Badge tone="success" size="sm">Locked ({effectiveLockMins}m)</Badge>
                      <span className="font-mono text-[#141413] dark:text-[#F5F2EB] tabular-nums">$3,059.78</span>
                    </span>
                  </div>
                  {mixedCart && (
                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-[#131315] border border-[#E7E2D8] dark:border-[#262422]">
                      <span className="text-[#57534E] dark:text-[#A8A29E]">18K Gold Halo Ring (Fine Jewelry)</span>
                      <span className="inline-flex items-center gap-2">
                        <Badge tone="neutral" size="sm">Strictest 4m Rule</Badge>
                        <span className="font-mono text-[#141413] dark:text-[#F5F2EB] tabular-nums">$835.75</span>
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between text-[11px] text-[#78716C] pt-1">
                  <span>
                    Active mode:{' '}
                    <strong className="text-[#141413] dark:text-[#F5F2EB]">
                      {checkoutMode === 'smart_native'
                        ? 'Smart Native Checkout (Sync Deferral)'
                        : checkoutMode === 'draft_order'
                          ? 'Draft Order Frozen Checkout'
                          : 'Shopify Plus Cart Transform'}
                    </strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setSecondsLeft(effectiveLockMins * 60)}
                    className="inline-flex items-center gap-1 text-[#9A7214] dark:text-[#D4AF37] hover:underline cursor-pointer"
                  >
                    <RefreshCw className="size-3" aria-hidden="true" />
                    Reset timer
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="w-full max-w-sm">
                <div className="text-xs font-mono text-[#78716C] mb-3 text-center">
                  CHECKOUT LOCK LIFECYCLE
                </div>
                <VerifyFlow
                  loop
                  title="Spot Price Lock"
                  provider="Cart Session Verified"
                  destination="Checkout"
                  accent="#9A7214"
                  checks={[
                    'Snapshot live XAU/XAG spot',
                    checkoutMode === 'plus_transform'
                      ? 'Sign HMAC-SHA256 Cart Transform'
                      : checkoutMode === 'draft_order'
                        ? 'Create frozen Draft Order invoice'
                        : 'Defer scheduled SKU sync safely',
                    'Hold locked price through payment',
                  ]}
                  className={ATELIER_SHADOW}
                />
              </div>
            </div>
          </div>
        )}

        {/* ═══════════════ TAB 3: BUYBACK ESTIMATOR ═══════════════ */}
        {activeTab === 'buyback' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-5">
              <div>
                <div className="tag-label text-[#9A7214] dark:text-[#D4AF37] mb-1.5">
                  Turnkey Customer Trade-In Loop
                </div>
                <h3 className="text-xl font-bold text-[#141413] dark:text-[#F5F2EB]">
                  Instant scrap &amp; bullion buyback quotes right on your store
                </h3>
                <p className="text-sm text-[#57534E] dark:text-[#A8A29E] mt-1">
                  Shoppers enter their item’s metal, purity, and weight—SpotMetal prices it from your live Bid rate minus your trade margin.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(Object.keys(METAL_META) as MetalKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setBbMetal(key);
                      setBbPurityIdx(0);
                      setBbSubmitted(false);
                    }}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                      bbMetal === key
                        ? 'bg-[#FAF6EC] dark:bg-[#D4AF37]/15 border-[#9A7214] dark:border-[#D4AF37] text-[#141413] dark:text-[#F5F2EB]'
                        : 'bg-[#FAF8F5] dark:bg-[#0D0D0F] border-[#E7E2D8] dark:border-[#262422] text-[#57534E] dark:text-[#A8A29E]'
                    }`}
                  >
                    {METAL_META[key].label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {bbMetalData.purities.map((p, idx) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => {
                      setBbPurityIdx(idx);
                      setBbSubmitted(false);
                    }}
                    className={`px-3 py-1.5 rounded-full text-xs font-mono border transition-colors cursor-pointer ${
                      bbPurityIdx === idx
                        ? 'bg-[#141413] text-[#FAF8F5] border-[#141413] dark:bg-[#D4AF37] dark:text-[#0A0A0B] dark:border-[#D4AF37] font-semibold'
                        : 'bg-[#FAF8F5] dark:bg-[#0D0D0F] border-[#E7E2D8] dark:border-[#262422] text-[#57534E] dark:text-[#A8A29E]'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#FAF8F5] dark:bg-[#0D0D0F] border border-[#E7E2D8] dark:border-[#262422] space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#78716C]">Item Weight</span>
                    <div className="inline-flex rounded-full bg-white dark:bg-[#1B1A19] border border-[#E7E2D8] dark:border-[#262422] p-0.5 text-[11px] font-mono">
                      {(['g', 'oz'] as const).map((u) => (
                        <button
                          key={u}
                          type="button"
                          onClick={() => setBbUnit(u)}
                          className={`px-2 py-0.5 rounded-full cursor-pointer ${
                            bbUnit === u
                              ? 'bg-[#141413] text-[#FAF8F5] dark:bg-[#D4AF37] dark:text-[#0A0A0B] font-bold'
                              : 'text-[#78716C]'
                          }`}
                        >
                          {u}
                        </button>
                      ))}
                    </div>
                  </div>
                  <RollingStepper
                    value={bbWeight}
                    onValueChange={(v) => {
                      setBbWeight(v);
                      setBbSubmitted(false);
                    }}
                    min={1}
                    max={250}
                    step={1}
                    label="Buyback weight"
                  />
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF8F5] dark:bg-[#0D0D0F] border border-[#E7E2D8] dark:border-[#262422] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="bb-margin" className="text-[#78716C]">
                      Your Buyback Margin
                    </label>
                    <span className="font-mono text-[#9A7214] dark:text-[#D4AF37] tabular-nums">-{bbMarginPct}%</span>
                  </div>
                  <input
                    id="bb-margin"
                    type="range"
                    min={2}
                    max={30}
                    step={1}
                    value={bbMarginPct}
                    onChange={(e) => {
                      setBbMarginPct(Number(e.target.value));
                      setBbSubmitted(false);
                    }}
                    className="w-full accent-[#9A7214] dark:accent-[#D4AF37] cursor-pointer"
                  />
                  <div className="text-[11px] text-[#78716C]">
                    Set globally or override per Buyback Form.
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className={`rounded-2xl bg-[#FAF8F5] dark:bg-[#0D0D0F] border border-[#E7E2D8] dark:border-[#262422] p-6 space-y-5 ${ATELIER_SHADOW}`}>
                <div className="flex items-center justify-between">
                  <span className="tag-label text-[#9A7214] dark:text-[#D4AF37]">Instant Storefront Offer</span>
                  <span className="text-xs font-mono text-[#78716C]">Bid {usd(bbMetalData.bidPerGram)}/g</span>
                </div>

                <div>
                  <div className="text-xs text-[#78716C]">Estimated Customer Payout</div>
                  <div className="text-4xl font-bold font-mono text-[#141413] dark:text-[#F5F2EB] tabular-nums mt-1">
                    $<NumberTicker value={Number(bbOffer.toFixed(2))} format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#E7E2D8] dark:border-[#262422] text-xs">
                  <div className="p-3 rounded-xl bg-white dark:bg-[#131315] border border-[#E7E2D8] dark:border-[#262422]">
                    <div className="text-[#78716C]">Live Melt Value</div>
                    <div className="font-mono text-[#141413] dark:text-[#F5F2EB] font-semibold tabular-nums mt-0.5">
                      {usd(bbMeltValue)}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#FAF6EC] dark:bg-[#D4AF37]/12 border border-[#E6D6AE] dark:border-[#D4AF37]/30">
                    <div className="text-[#9A7214] dark:text-[#D4AF37]">Your Trade Spread</div>
                    <div className="font-mono text-[#141413] dark:text-[#F5F2EB] font-semibold tabular-nums mt-0.5">
                      +{usd(bbSpread)}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setBbSubmitted(true)}
                  className="w-full py-3.5 rounded-full cta-primary font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{bbSubmitted ? 'Quote Logged in Buyback Orders' : 'Simulate Customer Quote Submission'}</span>
                  {!bbSubmitted && <ArrowUpRight className="size-4" aria-hidden="true" />}
                </button>

                {bbSubmitted && (
                  <div className="p-4 rounded-xl bg-white dark:bg-[#131315] border border-[#9A7214]/40 dark:border-[#D4AF37]/40 text-xs text-[#44403C] dark:text-[#D6D3CE] space-y-1">
                    <div className="font-semibold text-[#141413] dark:text-[#F5F2EB] flex items-center gap-1.5">
                      <CheckCircle2 className="size-4 text-[#9A7214] dark:text-[#D4AF37]" aria-hidden="true" />
                      Order #BB-2048 Created in SpotMetal Dashboard
                    </div>
                    <p>
                      Item photos uploaded to Shopify Files, server-side spot rate verified, and confirmation email dispatched via your AWS SES / Custom SMTP / Resend cascade.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ═══════════════ TAB 4: PRICE-CHANGE THRESHOLD & STOP-LOSS ═══════════════ */}
        {activeTab === 'stoploss' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="tag-label text-[#9A7214] dark:text-[#D4AF37] mb-1.5">
                  Zero Noisy Edits · Zero Below-Cost Sales
                </div>
                <h3 className="text-xl font-bold text-[#141413] dark:text-[#F5F2EB]">
                  Slide live gold spot up or down to test thresholds &amp; Stop-Loss
                </h3>
              </div>

              <div className="p-5 rounded-2xl bg-[#FAF8F5] dark:bg-[#0D0D0F] border border-[#E7E2D8] dark:border-[#262422] space-y-3">
                <div className="flex items-center justify-between">
                  <label htmlFor="spot-delta" className="text-sm font-medium text-[#141413] dark:text-[#F5F2EB]">
                    Simulated Gold Spot Move
                  </label>
                  <span
                    className={`font-mono text-sm font-bold tabular-nums ${
                      spotDeltaOz >= 0 ? 'text-[#9A7214] dark:text-[#D4AF37]' : 'text-[#9F2D2D] dark:text-[#D97777]'
                    }`}
                  >
                    {spotDeltaOz >= 0 ? '+' : ''}
                    {usd(spotDeltaOz)}/oz ({usd(thresholdMath.newSpotOz)}/oz)
                  </span>
                </div>
                <input
                  id="spot-delta"
                  type="range"
                  min={-220}
                  max={220}
                  step={2}
                  value={spotDeltaOz}
                  onChange={(e) => setSpotDeltaOz(Number(e.target.value))}
                  className="w-full accent-[#9A7214] dark:accent-[#D4AF37] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-mono text-[#78716C]">
                  <span>Crash (-$220/oz)</span>
                  <span>Flat ($0)</span>
                  <span>Rally (+$220/oz)</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#FAF8F5] dark:bg-[#0D0D0F] border border-[#E7E2D8] dark:border-[#262422] space-y-2.5">
                  <span className="text-xs text-[#78716C] block">Minimum Price-Change Threshold</span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setThresholdMode('fixed');
                        setThresholdVal(2);
                      }}
                      className={`flex-1 py-1.5 rounded-full text-xs font-mono border cursor-pointer ${
                        thresholdMode === 'fixed'
                          ? 'bg-[#141413] text-[#FAF8F5] border-[#141413] dark:bg-[#D4AF37] dark:text-[#0A0A0B] dark:border-[#D4AF37] font-semibold'
                          : 'bg-white dark:bg-[#131315] border-[#E7E2D8] dark:border-[#262422] text-[#57534E] dark:text-[#A8A29E]'
                      }`}
                    >
                      $2.00 Fixed
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setThresholdMode('percent');
                        setThresholdVal(1);
                      }}
                      className={`flex-1 py-1.5 rounded-full text-xs font-mono border cursor-pointer ${
                        thresholdMode === 'percent'
                          ? 'bg-[#141413] text-[#FAF8F5] border-[#141413] dark:bg-[#D4AF37] dark:text-[#0A0A0B] dark:border-[#D4AF37] font-semibold'
                          : 'bg-white dark:bg-[#131315] border-[#E7E2D8] dark:border-[#262422] text-[#57534E] dark:text-[#A8A29E]'
                      }`}
                    >
                      1% Drift
                    </button>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF8F5] dark:bg-[#0D0D0F] border border-[#E7E2D8] dark:border-[#262422] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="floor-slider" className="text-[#78716C]">
                      Stop-Loss Floor
                    </label>
                    <span className="font-mono text-[#141413] dark:text-[#F5F2EB] tabular-nums">{usd(floorPrice)}</span>
                  </div>
                  <input
                    id="floor-slider"
                    type="range"
                    min={490}
                    max={540}
                    step={5}
                    value={floorPrice}
                    onChange={(e) => setFloorPrice(Number(e.target.value))}
                    className="w-full accent-[#9A7214] dark:accent-[#D4AF37] cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div
                className={`rounded-2xl p-6 border space-y-5 transition-colors ${ATELIER_SHADOW} ${
                  thresholdMath.belowFloor
                    ? 'bg-[#FDF4F4] dark:bg-[#231415] border-[#9F2D2D]/35 dark:border-[#D97777]/40'
                    : thresholdMath.shouldPush
                      ? 'bg-[#FAF6EC] dark:bg-[#191610] border-[#9A7214]/45 dark:border-[#D4AF37]/45'
                      : 'bg-[#FAF8F5] dark:bg-[#0D0D0F] border-[#E7E2D8] dark:border-[#262422]'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-mono text-[#78716C]">14K Gold Tennis Bracelet (7.2 g)</div>
                    <div className="text-sm font-semibold text-[#141413] dark:text-[#F5F2EB] mt-0.5">
                      Current Shopify Price: <span className="font-mono">{usd(basePublishedPrice)}</span>
                    </div>
                  </div>
                  {thresholdMath.belowFloor ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#9F2D2D]/10 border border-[#9F2D2D]/30 text-[#9F2D2D] dark:text-[#D97777] text-xs font-mono font-semibold">
                      <ShieldAlert className="size-3.5" aria-hidden="true" />
                      FLOOR DRAFT
                    </span>
                  ) : thresholdMath.shouldPush ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#9A7214]/12 border border-[#9A7214]/35 text-[#9A7214] dark:text-[#D4AF37] text-xs font-mono font-semibold">
                      <ShieldCheck className="size-3.5" aria-hidden="true" />
                      PRICE UPDATED
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-[#1B1A19] border border-[#E7E2D8] dark:border-[#262422] text-[#57534E] dark:text-[#A8A29E] text-xs font-mono font-semibold">
                      HELD STEADY
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl bg-white dark:bg-[#131315] border border-[#E7E2D8] dark:border-[#262422]">
                    <div className="text-[#78716C]">Raw Calculated Price</div>
                    <div className="text-xl font-bold font-mono text-[#141413] dark:text-[#F5F2EB] tabular-nums mt-1">
                      {usd(thresholdMath.rawCalculated)}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white dark:bg-[#131315] border border-[#E7E2D8] dark:border-[#262422]">
                    <div className="text-[#78716C]">Accumulated Drift</div>
                    <div className="text-xl font-bold font-mono text-[#9A7214] dark:text-[#D4AF37] tabular-nums mt-1">
                      {thresholdMath.diff >= 0 ? '+' : ''}
                      {usd(thresholdMath.diff)}
                    </div>
                  </div>
                </div>

                <p className="text-sm text-[#44403C] dark:text-[#D6D3CE] leading-relaxed">
                  {thresholdMath.belowFloor ? (
                    <>
                      <strong className="text-[#9F2D2D] dark:text-[#D97777]">Stop-Loss triggered:</strong> Raw price ({usd(thresholdMath.rawCalculated)}) dropped below your{' '}
                      <strong>{usd(floorPrice)}</strong> floor. SpotMetal switches this product to{' '}
                      <strong>DRAFT</strong> immediately and auto-restores it to <strong>ACTIVE</strong> once spot recovers.
                    </>
                  ) : thresholdMath.shouldPush ? (
                    <>
                      <strong className="text-[#9A7214] dark:text-[#D4AF37]">Threshold reached:</strong> Cumulative drift ({usd(thresholdMath.absDiff)}) met your{' '}
                      <strong>{usd(thresholdMath.neededDiff)}</strong> rule, so Shopify updates cleanly to{' '}
                      <strong className="font-mono">{usd(thresholdMath.liveShopifyPrice)}</strong>.
                    </>
                  ) : (
                    <>
                      <strong className="text-[#141413] dark:text-[#F5F2EB]">Noise suppressed:</strong> Drift ({usd(thresholdMath.absDiff)}) is still under your{' '}
                      <strong>{usd(thresholdMath.neededDiff)}</strong> threshold. Your live Shopify price stays calmly at{' '}
                      <strong className="font-mono">{usd(basePublishedPrice)}</strong>—preventing unnecessary checkout alerts.
                    </>
                  )}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
