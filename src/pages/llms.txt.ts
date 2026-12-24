import type { APIRoute } from 'astro';
import { docCategories } from '../data/docs';

export const GET: APIRoute = async () => {
  const siteUrl = 'https://spotmetal.qbytesoft.com';

  let content = `# SpotMetal — Live Precious Metals Pricing, Checkout Lock & Buyback for Shopify
> Verified product knowledge base for merchants, developers, and AI agents evaluating or operating SpotMetal on Shopify & Shopify Plus.

SpotMetal connects Shopify stores to live Gold (XAU), Silver (XAG), Platinum (XPT), Palladium (XPD), and custom commodity rates (Diamonds, Gemstones, Bronze, etc.) to automate dynamic catalog pricing, freeze checkout prices with Spot Price Lock, showcase 11 Online Store 2.0 storefront widgets, track multi-location branch availability, and power a full precious metal Buyback program.

## Core Capabilities (Verified December 2026)

- **3-Mode Pricing & Sync Control (All Plans):** Switch store-wide between Automated API Sync, Manual Trigger (API), and Manual Custom Pricing—plus per-metal sync source overrides (API Auto-Sync, Custom Base Rate, or Custom Per-Purity Rates).
- **Plan Sync Intervals & Quotas:**
  - **Free To Install ($0/mo):** 1 active core metal (switchable), 1 pricing formula, up to 10 auto-priced variants, 60-minute automated sync floor, Live Ticker, Price Grid, and 6-Template Metal Calculator / Price Breakup (with Powered by SpotMetal badge).
  - **Professional ($19/mo or $199/yr, 7-day free trial):** All 4 core metals, up to 20 formulas, up to 1,000 variants, 15-minute sync floor, Category/Formula Sync Schedules, Minimum Price-Change Thresholds ($ or %), Spot Price Lock, Buyback Program (up to 3 custom forms), Multi-Location Stock, Compare At Price, Bottom Selling Price (Stop-Loss Draft & Auto-Restore), Advanced Gold Purities (8K–24K), watermark removed.
  - **Advanced ($49/mo or $499/yr, 7-day free trial):** Unlimited custom commodities & gemstones, unlimited formulas & variants, 5-minute sync floor, unlimited Buyback Forms, Manual FX Rate Overrides, Differential Taxation (§25a UStG) metadata, priority Email & WhatsApp support.
- **Pricing Formulas & 4-Tier Assignment Hierarchy:** Variant Override → Product Type Rule → Collection Rule → Store Default Formula, plus Global Pricing Fields (making charges, stones, wastage, GST/VAT) and Stop-Loss auto-Draft & auto-Restore.
- **Jewelry vs. Bullion Dual Control:** Independent sync frequencies (e.g., 5–15 min for bullion, hourly/daily for jewelry) and accumulated $ or % minimum price-change thresholds per Collection, Product Type, or Formula.
- **Spot Price Lock (1–120 min, Basic & Plus Compatible):** Individual per-shopper cart countdown timers (including 4-min and 5-min presets), Collection/Type/Formula scoping, Smart Native Checkout (Sync Deferral, works on Basic+), Draft Order Frozen Checkout (strict per-customer lock on Basic+), and HMAC-SHA256 Cart Transform Function (Shopify Plus).
- **11 Storefront Theme App Extension Blocks & App Embeds:** Metal Price Ticker, Top Header Ticker Embed, Metal Price Grid, 6-Template Metal Price Calculator & Product Price Breakup (Luxury Accordion, Bullion Spec Card, Editorial Ledger, Compact Inline Drawer, Dark Luxury Vault, Interactive Classic), Buyback Calculator, Buyback Button (PDP), Buyback Form Builder, Floating Buyback Popup Embed, Location Availability, Cart Price Locker, and Spot Price Lock Embed.
- **Precious Metal Buyback Program:** Visual Form Studio (Single-Page & Multi-Step Wizard, Live Metal Estimator, Shopify Files photo uploads), Shopify Admin Product Buyback block, Buyback Orders Console, and AWS SES / Custom SMTP / Resend email cascade with anti-phishing sanitization.
- **Native Shopify Sidekick AI Extensions:** 4 read-only live data tools (\`get_live_metal_rates\`, \`search_metal_products\`, \`list_pricing_formulas\`, \`list_buyback_orders\`) and App Intent deep-link (\`spotmetal-edit-formula\`).
- **Global Localization & Compliance:** 15 Admin languages, 22 supported currencies, g/oz/kg units, App Proxy routing (\`/apps/metal-prices/*\`), and full Shopify GDPR webhooks.

## Machine-Readable Discovery & Agent Views

- **Interactive Agent View:** ${siteUrl}/?view=agent
- **Complete Markdown Knowledge Base:** ${siteUrl}/llms-full.txt
- **MCP Server Card:** ${siteUrl}/.well-known/mcp.json
- **AI Plugin Manifest:** ${siteUrl}/.well-known/ai-plugin.json
- **OpenAgent Manifest:** ${siteUrl}/.well-known/agent.json
- **Shopify App Store:** https://apps.shopify.com/spotmetal-pricing-buyback
- **Support (< 6 hrs SLA):** support@qbytesoft.com | WhatsApp +880 1611-032464

## Documentation Guides (13 Verified Guides)

`;

  for (const cat of docCategories) {
    content += `### ${cat.title}\n`;
    for (const article of cat.articles) {
      content += `- [${article.title}](${siteUrl}/docs/${article.slug}): ${article.description}\n`;
    }
    content += '\n';
  }

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
