"use client";

import { useEffect, useMemo, useState } from 'react';
import {
  Bot,
  Check,
  Copy,
  Cpu,
  Database,
  FileCode2,
  Play,
  Shield,
  Terminal,
  User,
  Wrench,
} from 'lucide-react';
import { GridBackground } from '../affectui/grid-background';
import { Badge } from '../affectui/badge';
import { ThinkingLoader } from '../affectui/thinking-loader';
import { ToolCallCard, ToolCallGroup, type ToolCallStatus } from '../affectui/tool-call-card';
import { CodeBlock } from '../affectui/code-block';
import { TreeView, type TreeNode } from '../affectui/tree-view';
import { ChangeSummary } from '../affectui/change-summary';
import { DownloadButton } from '../motion-brew/download-button';
import {
  AGENT_LLM_PROMPT,
  APP_PROXY_ROUTES,
  LANDING_AGENT_MARKDOWN,
  LIVE_SAMPLE_RATES,
  PRICING_TIERS,
  SHOPIFY_EXTENSIONS,
  SITE_LINKS,
  STOREFRONT_WIDGETS,
} from '../../data/spotmetal-truth';
import { docCategories } from '../../data/docs';
import { setGlobalViewMode } from '../../lib/viewMode';
import { useThemeMode } from '../../lib/themeMode';

const ATELIER_SHADOW =
  'shadow-[0_1px_2px_rgba(20,20,19,0.04),0_14px_34px_-18px_rgba(20,20,19,0.14)] dark:shadow-[0_1px_2px_rgba(0,0,0,0.35),0_18px_42px_-18px_rgba(0,0,0,0.72)]';

const SPEC_SNIPPETS: Record<string, { filename: string; language: string; code: string }> = {
  'ext-theme': {
    filename: 'extensions/metal-price-ticker/blocks.json',
    language: 'json',
    code: JSON.stringify(
      STOREFRONT_WIDGETS.map((w) => ({
        name: w.name,
        file: w.file,
        type: w.type,
        plan: w.plan,
      })),
      null,
      2,
    ),
  },
  'ext-transform': {
    filename: 'extensions/spotmetal-price-lock-transform/spec.json',
    language: 'json',
    code: JSON.stringify(
      {
        extension: 'spotmetal-price-lock-transform',
        type: 'Shopify Cart Transform Function',
        security: 'HMAC-SHA256 signed cart line lock payload',
        durationRangeMinutes: '1..120 (presets: 4, 5, 10, 15, 30, 60)',
        nonPlusModes: ['smart_native_sync_deferral', 'draft_order_frozen_checkout'],
        plusMode: 'native_cart_transform_override',
        mixedCartPolicy: 'Applies shortest (strictest) timer across matched rules',
      },
      null,
      2,
    ),
  },
  'ext-admin-block': {
    filename: 'extensions/buyback-product-settings/spec.json',
    language: 'json',
    code: JSON.stringify(
      {
        extension: 'buyback-product-settings',
        surface: 'Shopify Admin → Product Details (native inline block)',
        controls: ['buyback.buyback_enabled', 'buyback.trade_margin', 'buyback.linked_product_id'],
        fallbackOrder: 'Product Override → Global Buyback Settings',
      },
      null,
      2,
    ),
  },
  'ext-sidekick': {
    filename: 'extensions/spotmetal-sidekick-data/tools.json',
    language: 'json',
    code: JSON.stringify(
      {
        dataExtension: 'spotmetal-sidekick-data',
        intentLink: 'spotmetal-edit-formula -> /app/metal-pricing',
        tools: [
          'get_live_metal_rates',
          'search_metal_products',
          'list_pricing_formulas',
          'list_buyback_orders',
        ],
      },
      null,
      2,
    ),
  },
  'proxy-routes': {
    filename: 'app-proxy-endpoints.json',
    language: 'json',
    code: JSON.stringify(APP_PROXY_ROUTES, null, 2),
  },
  'plans-matrix': {
    filename: 'plans-and-quotas.json',
    language: 'json',
    code: JSON.stringify(
      PRICING_TIERS.map((t) => ({
        tier: t.id,
        monthlyUSD: t.monthlyPrice,
        annualUSD: t.annualPrice,
        trialDays: t.trialDays,
        syncFloor: t.syncFloor,
        metals: t.metalsLimit,
        variants: t.variantsLimit,
        formulas: t.formulasLimit,
        buybackForms: t.buybackFormsLimit,
      })),
      null,
      2,
    ),
  },
  'gdpr-email': {
    filename: 'compliance-and-email.json',
    language: 'json',
    code: JSON.stringify(
      {
        adminLanguages: ['en', 'de', 'fr', 'es', 'it', 'nl', 'pt', 'pl', 'tr', 'ar', 'zh-CN', 'zh-TW', 'ja', 'ms', 'th'],
        supportedCurrenciesCount: 22,
        emailProviders: ['AWS SES (default managed)', 'Custom SMTP (TLS/SSL, Gmail App Password safe)', 'Resend'],
        emailFallbackCascade: 'Configured Provider -> SpotMetal Default AWS SES',
        gdprWebhooks: ['customers/data_request', 'customers/redact', 'shop/redact'],
        supportSLA: '< 6 hours (Email & WhatsApp)',
      },
      null,
      2,
    ),
  },
};

export function AgentView() {
  const [theme] = useThemeMode();
  const [copiedKey, setCopiedKey] = useState<'md' | 'prompt' | null>(null);
  const [simStep, setSimStep] = useState<number>(4);
  const [selectedNodeId, setSelectedNodeId] = useState<string>('plans-matrix');
  const [activeSpecTab, setActiveSpecTab] = useState<'markdown' | 'json' | 'prompt'>('markdown');

  useEffect(() => {
    if (simStep >= 4) return;
    const t = window.setTimeout(() => setSimStep((s) => s + 1), 650);
    return () => window.clearTimeout(t);
  }, [simStep]);

  const statusFor = (idx: number): ToolCallStatus => (simStep > idx ? 'success' : 'running');

  const copyText = async (text: string, key: 'md' | 'prompt') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const triggerDownload = (url: string, filename: string) =>
    fetch(url)
      .then((r) => r.blob())
      .then((blob) => {
        const href = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = href;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(href);
      });

  const architectureTree: TreeNode[] = useMemo(
    () => [
      {
        id: 'root-plans',
        label: 'plans-and-quotas.json',
        meta: '3 tiers · 60m/15m/5m',
        icon: <Database className="size-3.5 text-[#9A7214] dark:text-[#D4AF37]" />,
      },
      {
        id: 'root-ext',
        label: 'shopify-extensions (5)',
        children: [
          { id: 'ext-theme', label: 'metal-price-ticker', meta: '11 blocks/embeds' },
          { id: 'ext-transform', label: 'spotmetal-price-lock-transform', meta: 'Cart Transform' },
          { id: 'ext-admin-block', label: 'buyback-product-settings', meta: 'Admin Block' },
          { id: 'ext-sidekick', label: 'spotmetal-sidekick-data + edit-formula', meta: '4 AI tools' },
        ],
      },
      {
        id: 'proxy-routes',
        label: 'app-proxy-endpoints (/apps/metal-prices/*)',
        meta: '6 routes',
        icon: <Terminal className="size-3.5 text-[#57534E] dark:text-[#A8A29E]" />,
      },
      {
        id: 'gdpr-email',
        label: 'localization-email-gdpr.json',
        meta: '15 langs · 22 FX',
        icon: <Shield className="size-3.5 text-[#57534E] dark:text-[#A8A29E]" />,
      },
    ],
    [],
  );

  const selectedSpec = SPEC_SNIPPETS[selectedNodeId] ?? SPEC_SNIPPETS['plans-matrix'];

  return (
    <div className="agent-surface relative min-h-screen overflow-hidden bg-[#FAF8F5] dark:bg-[#0A0A0B] transition-colors">
      <GridBackground
        size={48}
        color={theme === 'dark' ? 'rgba(212, 175, 55, 0.08)' : 'rgba(20, 20, 19, 0.055)'}
        direction="diagonal"
        speed={0.18}
        className="w-full"
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
          {/* ═══════════════ 1. AGENT HEADER & CONTEXT BAR ═══════════════ */}
          <section
            className={`rounded-3xl bg-white dark:bg-[#131315] border border-[#E7E2D8] dark:border-[#262422] p-6 sm:p-8 space-y-6 ${ATELIER_SHADOW}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="success" size="md">
                  AGENT SPEC v2.5 · VERIFIED DEC 2026
                </Badge>
                <Badge tone="neutral" size="md">
                  KB-SYNCED · 13 GUIDES
                </Badge>
                <Badge tone="neutral" size="md">
                  affectUI + WebMCP
                </Badge>
              </div>

              <button
                type="button"
                onClick={() => setGlobalViewMode('human')}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF8F5] dark:bg-[#1B1A19] hover:bg-[#F3EFE8] dark:hover:bg-[#262422] border border-[#E7E2D8] dark:border-[#262422] text-xs font-mono text-[#141413] dark:text-[#F5F2EB] transition-colors cursor-pointer"
              >
                <User className="size-3.5 text-[#9A7214] dark:text-[#D4AF37]" aria-hidden="true" />
                <span>Return to Human View</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-8 space-y-3">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-title text-[#141413] dark:text-[#F5F2EB] tracking-tight leading-tight">
                  SpotMetal Machine-Readable Product &amp;{' '}
                  <span className="font-serif-italic font-normal text-[#9A7214] dark:text-[#D4AF37]">
                    Sidekick AI
                  </span>{' '}
                  Spec
                </h1>
                <p className="text-sm sm:text-base text-[#57534E] dark:text-[#A8A29E] leading-relaxed max-w-3xl">
                  Structured ground-truth context for AI agents, LLMs, and technical evaluators. Inspect live Shopify Sidekick tool-call payloads, verified plan limits, all 5 Shopify extensions, 11 storefront blocks, and copy clean Markdown directly into any prompt.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-2.5">
                <ThinkingLoader
                  done={simStep >= 4}
                  doneLabel="13 KB guides verified"
                  phases={['Reading SpotMetal KB…', 'Checking Shopify scopes…', 'Validating plan limits…']}
                />
              </div>
            </div>

            <div className="pt-4 border-t border-[#E7E2D8] dark:border-[#262422] flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => copyText(LANDING_AGENT_MARKDOWN, 'md')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full cta-primary font-semibold text-xs sm:text-sm cursor-pointer"
              >
                {copiedKey === 'md' ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
                <span>{copiedKey === 'md' ? 'Copied Page Markdown' : 'Copy Page Markdown'}</span>
              </button>

              <button
                type="button"
                onClick={() => copyText(AGENT_LLM_PROMPT, 'prompt')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FAF8F5] dark:bg-[#1B1A19] hover:bg-[#F3EFE8] dark:hover:bg-[#262422] border border-[#E7E2D8] dark:border-[#262422] text-[#141413] dark:text-[#F5F2EB] font-medium text-xs sm:text-sm transition-colors cursor-pointer"
              >
                {copiedKey === 'prompt' ? <Check className="size-4 text-[#9A7214] dark:text-[#D4AF37]" aria-hidden="true" /> : <Bot className="size-4 text-[#9A7214] dark:text-[#D4AF37]" aria-hidden="true" />}
                <span>{copiedKey === 'prompt' ? 'Copied System Prompt' : 'Copy LLM Context Prompt'}</span>
              </button>

              <DownloadButton
                label="Download llms.txt"
                size="5.4 KB"
                duration={1.5}
                onDownload={() => triggerDownload(SITE_LINKS.llmsTxt, 'spotmetal-llms.txt')}
                className="!h-10 !text-xs"
              />

              <a
                href={SITE_LINKS.llmsFullTxt}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-[#FAF8F5] dark:bg-[#1B1A19] border border-[#E7E2D8] dark:border-[#262422] text-xs font-mono text-[#9A7214] dark:text-[#D4AF37] hover:underline"
              >
                <FileCode2 className="size-3.5" aria-hidden="true" />
                <span>/llms-full.txt ↗</span>
              </a>

              <a
                href={SITE_LINKS.mcpCard}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-[#FAF8F5] dark:bg-[#1B1A19] border border-[#E7E2D8] dark:border-[#262422] text-xs font-mono text-[#57534E] dark:text-[#A8A29E] hover:text-[#141413] dark:hover:text-[#F5F2EB]"
              >
                <span>/.well-known/mcp.json ↗</span>
              </a>
            </div>
          </section>

          {/* ═══════════════ 2. INTERACTIVE SIDEKICK AI & PIPELINE TRACE ═══════════════ */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="tag-label text-[#9A7214] dark:text-[#D4AF37]">01 / Live affectUI Agent Trace</div>
                  <h2 className="text-2xl font-bold text-[#141413] dark:text-[#F5F2EB] mt-1">
                    Shopify Sidekick AI Data Tools &amp; Automated Sync Pipeline
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSimStep(0)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white dark:bg-[#131315] hover:bg-[#F3EFE8] dark:hover:bg-[#1B1A19] border border-[#E7E2D8] dark:border-[#262422] text-xs font-mono text-[#141413] dark:text-[#F5F2EB] transition-colors cursor-pointer"
                >
                  <Play className="size-3.5 text-[#9A7214] dark:text-[#D4AF37]" aria-hidden="true" />
                  <span>Replay Sidekick Trace</span>
                </button>
              </div>

              <ToolCallGroup
                label="Executed 4 Shopify Sidekick AI read tools (spotmetal-sidekick-data)"
                runningLabel="Running Shopify Sidekick AI diagnostic query…"
                defaultOpen
              >
                <ToolCallCard
                  name="get_live_metal_rates"
                  summary="Fetched live Spot, Bid & Ask across USD/EUR (LBMA benchmark)"
                  icon={<Cpu className="size-3.5 text-[#9A7214] dark:text-[#D4AF37]" />}
                  status={statusFor(0)}
                  duration={184}
                  defaultOpen
                  args={{ currencies: ['USD', 'EUR'], basis: { selling: 'ask', buyback: 'bid' } }}
                  result={{
                    provider: 'Metals.Dev (LBMA)',
                    pricingSyncMode: 'auto_api',
                    ratesUSDPerOz: {
                      XAU: { spot: 2942.1, bid: 2938.4, ask: 2945.8 },
                      XAG: { spot: 32.85, bid: 32.68, ask: 33.02 },
                      XPT: { spot: 985.0, bid: 979.5, ask: 990.5 },
                      XPD: { spot: 1020.5, bid: 1014.0, ask: 1027.0 },
                    },
                  }}
                />
                <ToolCallCard
                  name="search_metal_products"
                  summary="Checked Stop-Loss Floor Drafts (stopLossOnly: true)"
                  icon={<Shield className="size-3.5 text-[#9F2D2D] dark:text-[#D97777]" />}
                  status={statusFor(1)}
                  duration={242}
                  args={{ stopLossOnly: true, metal: 'gold' }}
                  result={{
                    matchedVariants: 1,
                    items: [
                      {
                        title: '14K Gold Heritage Rope Chain 18"',
                        purity: '14K (0.585)',
                        fineWeightGrams: 4.91,
                        calculatedPrice: 518.4,
                        minimumFloor: 525.0,
                        shopifyStatus: 'DRAFT',
                        badge: 'Floor Draft',
                      },
                    ],
                  }}
                />
                <ToolCallCard
                  name="list_pricing_formulas"
                  summary="Loaded 4-tier formula rules & Bullion vs. Jewelry sync schedules"
                  icon={<Wrench className="size-3.5 text-[#57534E] dark:text-[#A8A29E]" />}
                  status={statusFor(2)}
                  duration={156}
                  args={{ includeCategorySchedules: true }}
                  result={{
                    hierarchy: ['Variant Override', 'Product Type Rule', 'Collection Rule', 'Store Default'],
                    categorySyncSchedules: [
                      { scope: 'Collection: Bullion', intervalMins: 5, threshold: '$0.00 (every cent)' },
                      { scope: 'Collection: Fine Jewelry', intervalMins: 60, threshold: '$2.00 accumulated drift' },
                    ],
                    intentAction: 'spotmetal-edit-formula -> /app/metal-pricing',
                  }}
                />
                <ToolCallCard
                  name="list_buyback_orders"
                  summary="Retrieved OPEN customer scrap & bullion buyback leads"
                  icon={<Bot className="size-3.5 text-[#9A7214] dark:text-[#D4AF37]" />}
                  status={statusFor(3)}
                  duration={198}
                  args={{ status: 'OPEN', limit: 20 }}
                  result={{
                    openCount: 3,
                    latest: {
                      orderRef: 'BB-2048',
                      metal: '22K Gold',
                      weightGrams: 18.0,
                      liveOfferUSD: 1401.95,
                      photosAttached: 2,
                      emailStatus: 'Delivered via AWS SES fallback-safe pipeline',
                    },
                  }}
                />
              </ToolCallGroup>

              <ToolCallGroup
                label="Verified 2-stage sync & Spot Price Lock safety pipeline"
                defaultOpen={false}
              >
                <ToolCallCard
                  name="resolveEffectiveVariantSpotPerOz"
                  summary="Resolved per-metal sync source (API vs Custom Base vs Per-Purity)"
                  status="success"
                  duration={42}
                  args={{ variantId: 'gid://shopify/ProductVariant/49102844', metal: 'XAU' }}
                  result={{ source: 'api_auto_sync', effectiveSpotPerOzUSD: 2942.1 }}
                />
                <ToolCallCard
                  name="checkActivePriceLockDeferral"
                  summary="Deferred scheduled update while shopper holds 4-min cart lock"
                  status="success"
                  duration={31}
                  args={{ checkoutMode: 'smart_native_sync_deferral', maxSyncDeferralMins: 15 }}
                  result={{ lockedByActiveCarts: 1, action: 'DEFER_UNTIL_LOCK_EXPIRES' }}
                />
              </ToolCallGroup>
            </div>

            <div className="lg:col-span-4 space-y-5">
              <ChangeSummary
                title="Live Spot Telemetry (Sample)"
                period="USD / troy oz · 24h"
                changes={LIVE_SAMPLE_RATES.map((r) => ({
                  label: `${r.name} (${r.code})`,
                  change: `${r.change24h} · $${r.spotPerOz.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
                  tone: r.positive ? 'good' : 'bad',
                  direction: r.positive ? 'up' : 'down',
                }))}
              />

              <div className={`rounded-2xl bg-white dark:bg-[#131315] border border-[#E7E2D8] dark:border-[#262422] p-5 space-y-3 ${ATELIER_SHADOW}`}>
                <div className="tag-label text-[#9A7214] dark:text-[#D4AF37]">
                  Verified Sync Floors &amp; Plan Limits
                </div>
                <div className="divide-y divide-[#E7E2D8] dark:divide-[#262422] text-xs font-mono">
                  <div className="py-2.5 flex justify-between">
                    <span className="text-[#78716C]">Free ($0)</span>
                    <span className="text-[#141413] dark:text-[#F5F2EB]">60m · 1 metal · 10 var</span>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <span className="text-[#78716C]">Pro ($19/mo · $199/yr)</span>
                    <span className="text-[#9A7214] dark:text-[#D4AF37]">15m · 4 metals · 1k var</span>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <span className="text-[#78716C]">Adv ($49/mo · $499/yr)</span>
                    <span className="text-[#141413] dark:text-[#F5F2EB]">5m · ∞ custom · ∞ var</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ═══════════════ 3. INTERACTIVE ARCHITECTURE TREE + INSPECTOR ═══════════════ */}
          <section className="space-y-5">
            <div>
              <div className="tag-label text-[#9A7214] dark:text-[#D4AF37]">02 / System Architecture Explorer</div>
              <h2 className="text-2xl font-bold text-[#141413] dark:text-[#F5F2EB] mt-1">
                Inspect SpotMetal extensions, App Proxy routes &amp; quotas
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className={`lg:col-span-5 rounded-2xl bg-white dark:bg-[#131315] border border-[#E7E2D8] dark:border-[#262422] p-3 ${ATELIER_SHADOW}`}>
                <TreeView
                  items={architectureTree}
                  selected={selectedNodeId}
                  onSelect={(id) => {
                    if (SPEC_SNIPPETS[id]) {
                      setSelectedNodeId(id);
                    } else if (id === 'root-plans') {
                      setSelectedNodeId('plans-matrix');
                    }
                  }}
                  defaultExpanded={['root-ext']}
                  aria-label="SpotMetal architecture tree"
                />
              </div>

              <div className="lg:col-span-7">
                <CodeBlock
                  filename={selectedSpec.filename}
                  language={selectedSpec.language}
                  code={selectedSpec.code}
                  showLineNumbers
                  maxHeight={360}
                />
              </div>
            </div>
          </section>

          {/* ═══════════════ 4. FULL COPYABLE SPEC DOCUMENT ═══════════════ */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="tag-label text-[#9A7214] dark:text-[#D4AF37]">03 / Raw Context Payload</div>
                <h2 className="text-2xl font-bold text-[#141413] dark:text-[#F5F2EB] mt-1">
                  Paste directly into Claude, Gemini, ChatGPT, or custom agents
                </h2>
              </div>
              <div className="inline-flex rounded-full bg-[#EFEAE1] dark:bg-[#171615] border border-[#E2DACB] dark:border-[#262422] p-1 text-xs font-mono">
                {[
                  { id: 'markdown' as const, label: 'spotmetal-spec.md' },
                  { id: 'json' as const, label: 'extensions.json' },
                  { id: 'prompt' as const, label: 'system-prompt.txt' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveSpecTab(t.id)}
                    className={`px-3.5 py-1.5 rounded-full transition-colors cursor-pointer ${
                      activeSpecTab === t.id
                        ? 'bg-[#141413] text-[#FAF8F5] dark:bg-[#D4AF37] dark:text-[#0A0A0B] font-semibold'
                        : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#141413] dark:hover:text-[#F5F2EB]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {activeSpecTab === 'markdown' && (
              <CodeBlock
                filename="spotmetal-verified-spec.md"
                language="markdown"
                code={LANDING_AGENT_MARKDOWN}
                wrap
                maxHeight={460}
              />
            )}

            {activeSpecTab === 'json' && (
              <CodeBlock
                filename="spotmetal-extensions-and-routes.json"
                language="json"
                code={JSON.stringify(
                  {
                    extensions: SHOPIFY_EXTENSIONS,
                    storefrontWidgetsCount: STOREFRONT_WIDGETS.length,
                    appProxyRoutes: APP_PROXY_ROUTES,
                    docsGuidesCount: docCategories.reduce((sum, c) => sum + c.articles.length, 0),
                  },
                  null,
                  2,
                )}
                showLineNumbers
                maxHeight={460}
              />
            )}

            {activeSpecTab === 'prompt' && (
              <CodeBlock
                filename="spotmetal-agent-system-prompt.txt"
                language="text"
                code={AGENT_LLM_PROMPT}
                wrap
                maxHeight={340}
              />
            )}
          </section>

          {/* ═══════════════ 5. DIRECT LINKS TO ALL 13 KB DOC GUIDES ═══════════════ */}
          <section
            className={`rounded-3xl bg-white dark:bg-[#131315] border border-[#E7E2D8] dark:border-[#262422] p-6 sm:p-8 space-y-6 ${ATELIER_SHADOW}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="tag-label text-[#9A7214] dark:text-[#D4AF37]">04 / Indexed Knowledge Base (13 Guides)</div>
                <h2 className="text-xl font-bold text-[#141413] dark:text-[#F5F2EB] mt-1">
                  Every guide supports ?view=agent raw Markdown inspection
                </h2>
              </div>
              <a
                href="/docs?view=agent"
                className="text-xs font-mono text-[#9A7214] dark:text-[#D4AF37] hover:underline"
              >
                Open Docs in Agent Mode →
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {docCategories.map((cat) => (
                <div
                  key={cat.slug}
                  className="rounded-2xl bg-[#FAF8F5] dark:bg-[#0D0D0F] border border-[#E7E2D8] dark:border-[#262422] p-4 space-y-2.5"
                >
                  <div className="text-xs font-mono uppercase tracking-wider text-[#9A7214] dark:text-[#D4AF37]">
                    {cat.title}
                  </div>
                  <ul className="space-y-1.5 text-xs">
                    {cat.articles.map((art) => (
                      <li key={art.slug}>
                        <a
                          href={`/docs/${art.slug}?view=agent`}
                          className="text-[#44403C] dark:text-[#D6D3CE] hover:text-[#9A7214] dark:hover:text-[#D4AF37] transition-colors flex items-center justify-between gap-2"
                        >
                          <span className="truncate">{art.title}</span>
                          <span className="font-mono text-[#78716C] shrink-0">.md</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </GridBackground>
    </div>
  );
}
