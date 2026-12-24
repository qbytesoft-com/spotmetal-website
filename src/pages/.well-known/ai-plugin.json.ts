import type { APIRoute } from 'astro';

export const GET: APIRoute = async () => {
  const siteUrl = 'https://spotmetal.qbytesoft.com';

  const manifest = {
    schema_version: 'v1',
    name_for_human: 'SpotMetal — Pricing & Buyback for Shopify',
    name_for_model: 'spotmetal_pricing_buyback',
    description_for_human:
      'Live precious metal pricing, 6-template product price breakups, 1-120 min Spot Price Lock, Stop-Loss floor protection, and turnkey buyback forms for Shopify.',
    description_for_model:
      'Shopify app connecting Gold, Silver, Platinum, Palladium, and custom commodities to live or manual rates with 60m/15m/5m sync floors, per-category sync schedules, accumulated $/% price-change thresholds, Spot Price Lock (Basic & Plus), 11 storefront widgets, multi-location stock badges, buyback forms, and 4 native Shopify Sidekick AI tools.',
    auth: {
      type: 'none',
    },
    api: {
      type: 'openapi',
      url: `${siteUrl}/.well-known/openapi.yaml`,
      is_user_authenticated: false,
    },
    logo_url: `${siteUrl}/spotmetal-3d-icon.jpg`,
    contact_email: 'support@qbytesoft.com',
    legal_info_url: `${siteUrl}/terms`,
  };

  return new Response(JSON.stringify(manifest, null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
