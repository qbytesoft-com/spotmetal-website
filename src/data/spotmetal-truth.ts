/* ─────────────────────────────────────────────────────────────────────────
 * SpotMetal Verified Knowledge Base Truth (December 2026)
 * Single source of truth powering Human View, Interactive Lab, and Agent View
 * ───────────────────────────────────────────────────────────────────────── */

export const SITE_LINKS = {
  siteUrl: 'https://spotmetal.qbytesoft.com',
  shopifyAppStore: 'https://apps.shopify.com/spotmetal-pricing-buyback',
  whatsapp:
    'https://api.whatsapp.com/send/?phone=8801611032464&text=Hello+Spotmetal+Support%2C+I+need+help+to+setup.&type=phone_number&app_absent=0',
  supportEmail: 'support@qbytesoft.com',
  supportPhoneDisplay: '+880 1611-032464',
  llmsTxt: '/llms.txt',
  llmsFullTxt: '/llms-full.txt',
  mcpCard: '/.well-known/mcp.json',
} as const;

export const LIVE_SAMPLE_RATES = [
  {
    code: 'XAU',
    name: 'Gold',
    spotPerOz: 2942.1,
    bidPerOz: 2938.4,
    askPerOz: 2945.8,
    spotPerGram: 94.59,
    bidPerGram: 94.47,
    change24h: '+0.82%',
    positive: true,
  },
  {
    code: 'XAG',
    name: 'Silver',
    spotPerOz: 32.85,
    bidPerOz: 32.68,
    askPerOz: 33.02,
    spotPerGram: 1.06,
    bidPerGram: 1.05,
    change24h: '+1.41%',
    positive: true,
  },
  {
    code: 'XPT',
    name: 'Platinum',
    spotPerOz: 985.0,
    bidPerOz: 979.5,
    askPerOz: 990.5,
    spotPerGram: 31.67,
    bidPerGram: 31.49,
    change24h: '-0.24%',
    positive: false,
  },
  {
    code: 'XPD',
    name: 'Palladium',
    spotPerOz: 1020.5,
    bidPerOz: 1014.0,
    askPerOz: 1027.0,
    spotPerGram: 32.81,
    bidPerGram: 32.6,
    change24h: '+0.54%',
    positive: true,
  },
] as const;

export interface PricingTier {
  id: 'free' | 'pro' | 'advance';
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualPrice: number;
  trialDays: number;
  recommended?: boolean;
  syncFloor: string;
  metalsLimit: string;
  variantsLimit: string;
  formulasLimit: string;
  buybackFormsLimit: string;
  highlights: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'free',
    name: 'Free To Install',
    tagline: 'Test live tickers, price grids, and 6-template calculators on one metal.',
    monthlyPrice: 0,
    annualPrice: 0,
    trialDays: 0,
    syncFloor: 'Every 60 min',
    metalsLimit: '1 active metal (switchable)',
    variantsLimit: 'Up to 10 variants',
    formulasLimit: '1 formula',
    buybackFormsLimit: 'Not included',
    highlights: [
      '1 active core metal at a time (Gold, Silver, Platinum, or Palladium)',
      'Live Spot Price Ticker, Header Embed, Price Grid & 6-Template Calculator',
      'All 3 Sync Modes: Auto API, Manual Trigger, or Manual Custom Pricing',
      '60-minute automated sync interval floor',
      'Shopify Sidekick AI tools & Email/WhatsApp support (< 6 hrs)',
    ],
  },
  {
    id: 'pro',
    name: 'Professional',
    tagline: 'Complete automation for fine jewelers & bullion shops up to 1,000 variants.',
    monthlyPrice: 19,
    annualPrice: 199,
    trialDays: 7,
    recommended: true,
    syncFloor: 'Every 15 min',
    metalsLimit: 'All 4 core metals',
    variantsLimit: 'Up to 1,000 variants',
    formulasLimit: 'Up to 20 formulas',
    buybackFormsLimit: 'Up to 3 Buyback Forms',
    highlights: [
      'All 4 core metals + advanced purities (24K, 22K, 21K, 18K, 14K, 10K, 9K, 8K)',
      'Separate Jewelry vs. Bullion sync schedules & $ / % price-change thresholds',
      'Spot Price Lock (1–120 min cart timer, Shopify Basic through Plus)',
      'Stop-Loss Bottom Selling Price (auto-Draft & auto-Restore) + Compare At Price',
      'Buyback Program (Calculator, PDP Button, up to 3 custom Form Studio forms)',
      'Multi-Location warehouse & branch pickup badges + no SpotMetal watermark',
    ],
  },
  {
    id: 'advance',
    name: 'Advanced',
    tagline: 'Built for high-volume dealers, multi-commodity jewelers, and unlimited catalogs.',
    monthlyPrice: 49,
    annualPrice: 499,
    trialDays: 7,
    syncFloor: 'Every 5 min',
    metalsLimit: '4 core + Unlimited custom',
    variantsLimit: 'Unlimited variants',
    formulasLimit: 'Unlimited formulas',
    buybackFormsLimit: 'Unlimited Buyback Forms',
    highlights: [
      'Everything in Professional, with 5-minute automated sync floor',
      'Unlimited variants, unlimited pricing formulas & unlimited Buyback Forms',
      'Custom commodities (Diamonds, Gemstones, Bronze, Copper, custom alloys)',
      'Manual FX exchange rate overrides across 22 supported currencies',
      'European Differential Taxation (§25a UStG) metadata support',
      'Priority Email & WhatsApp engineering support',
    ],
  },
];

export const STOREFRONT_WIDGETS = [
  {
    id: 'ticker',
    name: 'Metal Price Ticker',
    file: 'ticker.liquid',
    type: 'Section Block',
    plan: 'Free & Paid',
    humanDesc: 'Scrolling or static live price ribbon with transparent background blending for any theme section.',
  },
  {
    id: 'ticker-embed',
    name: 'Top Header Ticker Embed',
    file: 'ticker_embed.liquid',
    type: 'App Embed',
    plan: 'Free & Paid',
    humanDesc: 'Site-wide top announcement bar showing live gold, silver, platinum, and palladium rates.',
  },
  {
    id: 'ticker-grid',
    name: 'Metal Price Grid',
    file: 'ticker-grid.liquid',
    type: 'Section Block',
    plan: 'Free & Paid',
    humanDesc: 'Responsive 1–4 column bullion spot cards with icons, currency pairs, and live timestamps.',
  },
  {
    id: 'metal-calculator',
    name: '6-Template Metal Calculator & Price Breakup',
    file: 'metal_calculator.liquid',
    type: 'Section Block',
    plan: 'Free & Paid',
    humanDesc: 'Shows itemized gold weight, live rate/g, making charges, stones & GST—or a classic interactive melt calculator.',
  },
  {
    id: 'buyback-calculator',
    name: 'Product Buyback Calculator',
    file: 'buyback_calculator.liquid',
    type: 'Product Block',
    plan: 'Pro & Advanced',
    humanDesc: 'Live product-specific buyback quote card with 5 visual presets and instant g/oz/kg switching.',
  },
  {
    id: 'buyback-button',
    name: 'Buyback Button (PDP)',
    file: 'buyback_button.liquid',
    type: 'Product Block',
    plan: 'Pro & Advanced',
    humanDesc: 'One-click "Sell Your Metal" product button displaying the live offer and opening a quote modal.',
  },
  {
    id: 'buyback-form',
    name: 'Buyback Form Studio',
    file: 'buyback_form.liquid',
    type: 'Section Block',
    plan: 'Pro & Advanced',
    humanDesc: 'Single-page or multi-step trade-in wizard with Live Metal Estimator and customer photo uploads.',
  },
  {
    id: 'buyback-popup',
    name: 'Floating Buyback Popup',
    file: 'buyback_form_embed.liquid',
    type: 'App Embed',
    plan: 'Pro & Advanced',
    humanDesc: 'Site-wide floating corner trigger that launches your custom scrap or bullion buyback form anywhere.',
  },
  {
    id: 'location-availability',
    name: 'Multi-Location Availability',
    file: 'location_availability.liquid',
    type: 'Product Block',
    plan: 'Pro & Advanced',
    humanDesc: 'Live warehouse shipping and retail branch pickup availability badges synced via Shopify inventory webhooks.',
  },
  {
    id: 'cart-price-locker',
    name: 'Cart Page Price Locker',
    file: 'cart_price_locker.liquid',
    type: 'Cart Block',
    plan: 'Pro & Advanced',
    humanDesc: 'Inline Cart Page countdown banner showing locked spot rates and frozen per-item totals.',
  },
  {
    id: 'price-lock-embed',
    name: 'Spot Price Lock (Cart Embed)',
    file: 'price_lock_embed.liquid',
    type: 'App Embed',
    plan: 'Pro & Advanced',
    humanDesc: 'Site-wide cart locking engine powering Cart Drawer timers, floating timer pills, and checkout lock enforcement.',
  },
] as const;

export const SHOPIFY_EXTENSIONS = [
  {
    id: 'metal-price-ticker',
    name: 'Theme App Extension',
    handle: 'metal-price-ticker',
    summary: '11 Online Store 2.0 storefront blocks & App Embeds with zero Liquid theme edits.',
  },
  {
    id: 'spotmetal-price-lock-transform',
    name: 'Cart Transform Function',
    handle: 'spotmetal-price-lock-transform',
    summary: 'HMAC-SHA256 verified per-customer frozen unit prices inside native Shopify Plus checkout.',
  },
  {
    id: 'buyback-product-settings',
    name: 'Admin Product Block',
    handle: 'buyback-product-settings',
    summary: 'Inline per-product buyback margin, enablement & linked product settings inside Shopify Admin.',
  },
  {
    id: 'spotmetal-sidekick-data',
    name: 'Sidekick AI Data Extension',
    handle: 'spotmetal-sidekick-data',
    summary: '4 real-time read-only tools exposing live rates, metal products, formulas & buyback orders to Sidekick.',
  },
  {
    id: 'spotmetal-edit-formula',
    name: 'Sidekick App Intent Link',
    handle: 'spotmetal-edit-formula',
    summary: 'Deep-links Sidekick pricing, markup & stop-loss edit intents straight to /app/metal-pricing.',
  },
] as const;

export const VERIFIED_FAQS = [
  {
    id: 'diff-freq',
    title: 'Can we update bullion prices faster than fine jewelry?',
    content:
      'Yes. You can assign independent update schedules by Shopify Collection, Product Type, or Pricing Formula—for example updating bullion every 5 to 15 minutes while refreshing fine jewelry every 60 minutes, 6 hours, or daily, even when both share the same metal.',
  },
  {
    id: 'change-threshold',
    title: 'Can we wait for a minimum dollar or percentage move before changing prices?',
    content:
      'Yes. Set a Minimum Price-Change Threshold as a fixed amount (like $2.00) or percentage (like 1%) store-wide or per category. SpotMetal measures the accumulated difference against your live Shopify selling price, so tiny penny swings never trigger noisy catalog edits—while Stop-Loss floors and manual Sync Now always take priority.',
  },
  {
    id: 'manual-custom-rates',
    title: 'Can we set our own daily gold board rates instead of syncing from an API?',
    content:
      'Yes—available on every plan including Free. Switch store-wide between Automated API Sync, Manual Trigger (API), and Manual Custom Pricing, or mix modes per metal (for instance keeping Gold on live API sync while typing custom 22K and 18K board rates for local pricing).',
  },
  {
    id: 'price-breakup',
    title: 'Can shoppers see an itemized Price Breakup (Gold weight, rate/g, making charges, diamonds & GST)?',
    content:
      'Yes. The Metal Price Calculator block ships with 5 product-aware Price Breakup templates (Luxury Accordion, Bullion Spec Card, Minimal Editorial Ledger, Compact Inline Drawer, and Dark Luxury Vault) plus the Classic Spot Calculator. They update automatically when shoppers switch variants or grams/ounces.',
  },
  {
    id: 'price-lock-4-min',
    title: 'Does Spot Price Lock support a 4- or 5-minute checkout timer, and work on Shopify Basic?',
    content:
      'Yes. Choose 4 min, 5 min, or any custom duration from 1 to 120 minutes, scoped to specific collections (such as Bullion only). Every feature works on Shopify Basic, Grow, Advanced, and Plus: Basic–Advanced stores choose Smart Native Checkout (sync deferral keeping native Shop Pay & discounts) or Draft Order Frozen Checkout (strict per-customer locked invoice), while Shopify Plus uses our native Cart Transform Function.',
  },
  {
    id: 'mixed-cart',
    title: 'What happens if a shopper adds both bullion and jewelry to the same cart?',
    content:
      'If Price Lock is scoped to Bullion only, only the bullion item locks and jewelry stays unaffected. If you configure different timers per category (for example 4 minutes for Bullion and 15 minutes for Jewelry), a mixed cart automatically enforces the shortest (strictest) timer so volatile bullion is never held past your risk window.',
  },
  {
    id: 'stop-loss',
    title: 'How does SpotMetal protect my store if gold suddenly drops below cost?',
    content:
      'Set a Bottom Selling Price floor on any variant. If live spot rates push a product below your floor, SpotMetal automatically switches that product to DRAFT in Shopify ("Floor Draft") so it never sells at a loss—and restores it to ACTIVE automatically as soon as the market recovers.',
  },
  {
    id: 'theme-impact',
    title: 'Will installing SpotMetal edit my theme files or slow down my store?',
    content:
      'Never. All 11 storefront widgets are native Shopify Online Store 2.0 Theme App Extension blocks and App Embeds. SpotMetal never modifies your Liquid theme code, and uninstalling removes everything cleanly in one click.',
  },
] as const;

export const APP_PROXY_ROUTES = [
  { method: 'GET', path: '/apps/metal-prices', purpose: 'Live spot, bid, ask & multi-currency rates for tickers, grids, and calculators' },
  { method: 'GET/POST', path: '/apps/metal-prices/price-lock', purpose: 'Creates, queries, refreshes, or releases a per-shopper Spot Price Lock session' },
  { method: 'POST', path: '/apps/metal-prices/price-lock/checkout', purpose: 'Generates a Draft Order frozen checkout invoiceUrl for non-Plus strict lock mode' },
  { method: 'GET', path: '/apps/metal-prices/buyback-forms', purpose: 'Returns published Buyback Form Studio definitions by handle' },
  { method: 'POST', path: '/apps/metal-prices/buyback-request', purpose: 'Validates & submits PDP or Form Builder buyback leads with Shopify Files photo uploads' },
  { method: 'GET', path: '/apps/metal-prices/inventory?variantId=...', purpose: 'Returns live multi-location warehouse & branch pickup availability for a variant' },
] as const;

export const LANDING_AGENT_MARKDOWN = `# SpotMetal — Verified Shopify App Specification (Dec 2026)

- **App Name:** SpotMetal — Pricing & Buyback (Official Shopify Public App by QByteSoft, Shopify Partner)
- **Trusted By:** 50+ Shopify jewelry houses, bullion dealers, and buyback stores
- **Platform:** Shopify Basic, Grow, Advanced & Shopify Plus (Online Store 2.0)
- **Install URL:** https://apps.shopify.com/spotmetal-pricing-buyback
- **Full Documentation Index:** https://spotmetal.qbytesoft.com/llms.txt
- **Complete Knowledge Base:** https://spotmetal.qbytesoft.com/llms-full.txt
- **Support (< 6 hrs SLA):** support@qbytesoft.com | WhatsApp +880 1611-032464

## 1. Plans, Pricing & Verified Quotas (Shopify Managed Billing)

| Tier | Monthly | Annual | Trial | Sync Floor | Metals | Variants | Formulas | Buyback Forms |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Free To Install | $0 | $0 | — | 60 min | 1 active (switchable) | 10 | 1 | 0 |
| Professional | $19 | $199 | 7 days | 15 min | All 4 core | 1,000 | 20 | 3 |
| Advanced | $49 | $499 | 7 days | 5 min | 4 core + Unlimited custom | Unlimited | Unlimited | Unlimited |

## 2. Pricing, Sync & Margin Controls
- **3 Store-Wide Sync Modes (All Plans):** \`auto_api\`, \`manual_api\`, \`manual_custom\` (with optional \`pushManualRatesToWidgets\`).
- **Per-Metal Sync Source:** \`API Sync Automation\`, \`Custom Base Rate\`, or \`Custom Per-Purity Rates\` (e.g., custom 22K / 18K daily board rates).
- **4-Tier Formula Assignment Hierarchy:** Variant Override → Product Type Rule → Collection Rule → Store Default Formula.
- **Category Schedules & Accumulated Drift Thresholds (Pro+):** Separate sync intervals & fixed \`$\` or \`%\` minimum price-change thresholds for Jewelry vs. Bullion.
- **Stop-Loss Bottom Selling Price (Pro+):** Auto-switches variants below minimum floor to \`DRAFT\` (\`Floor Draft\`) and auto-restores to \`ACTIVE\` on recovery.
- **Benchmarks & FX:** LBMA, MCX, IBJA benchmarks; Spot / Bid / Ask basis; 22 supported currencies; Manual FX overrides (Advanced); §25a UStG metadata (Advanced).

## 3. Spot Price Lock (1–120 min, Pro+)
- Per-shopper countdown timer (quick presets: 4m, 5m, 10m, 15m, 30m, 60m) scoped by Collection, Product Type, or Formula.
- Mixed carts automatically enforce the shortest (strictest) timer.
- **3 Checkout Enforcement Modes:**
  1. \`Smart Native Checkout\` (Sync Deferral — works on Shopify Basic+, preserves Shop Pay & automatic discounts)
  2. \`Draft Order Frozen Checkout\` (Strict per-customer locked \`invoiceUrl\` — works on Shopify Basic+)
  3. \`Cart Transform Function\` (HMAC-SHA256 verified native checkout override — Shopify Plus)

## 4. Five Shopify Extensions & 11 Storefront Blocks
1. \`metal-price-ticker\` (Theme App Extension): 11 blocks/embeds incl. 6-template Metal Price Calculator & Product Price Breakup, Tickers, Price Grid, Buyback Calculator/Button/Form/Floating Popup, Location Availability, Cart Price Locker, Spot Price Lock Embed.
2. \`spotmetal-price-lock-transform\` (Cart Transform Function)
3. \`buyback-product-settings\` (Shopify Admin Product Block)
4. \`spotmetal-sidekick-data\` (4 read-only Sidekick AI tools: \`get_live_metal_rates\`, \`search_metal_products\`, \`list_pricing_formulas\`, \`list_buyback_orders\`)
5. \`spotmetal-edit-formula\` (Sidekick App Intent deep-link)

## 5. Localization, Email & Compliance
- **Admin UI:** 15 languages (en, de, fr, es, it, nl, pt, pl, tr, ar, zh-CN, zh-TW, ja, ms, th).
- **Email Delivery:** Managed AWS SES default + Custom SMTP + Resend with automatic fallback cascade and anti-phishing sanitization.
- **GDPR:** Full \`customers/data_request\`, \`customers/redact\`, \`shop/redact\` webhook compliance.
`;

export const AGENT_LLM_PROMPT = `You are advising a Shopify precious metals merchant evaluating SpotMetal (https://spotmetal.qbytesoft.com).
Use these verified facts (Dec 2026):
- Plans: Free ($0, 1 metal, 10 variants, 60m sync), Professional ($19/mo or $199/yr, 7-day trial, 4 metals, 1,000 variants, 20 formulas, 15m sync, Spot Price Lock, Buyback up to 3 forms, Category Schedules & $/% thresholds, Stop-Loss Draft/Restore), Advanced ($49/mo or $499/yr, 7-day trial, unlimited custom commodities/variants/formulas/forms, 5m sync, manual FX overrides, §25a UStG).
- Works on Shopify Basic, Grow, Advanced & Plus. Spot Price Lock supports 1–120 min (incl. 4–5 min) with Smart Native Sync Deferral and Draft Order Frozen Checkout on Basic+, plus Cart Transform on Plus.
- Includes 11 Theme App Extension blocks (incl. 6-template Product Price Breakup), Buyback Form Studio, Multi-Location Stock, 3-Mode Sync Control (Auto API / Manual Trigger / Manual Custom Pricing), and 4 native Shopify Sidekick AI tools.
Full documentation: https://spotmetal.qbytesoft.com/llms-full.txt`;
