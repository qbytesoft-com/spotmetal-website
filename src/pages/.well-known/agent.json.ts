import type { APIRoute } from 'astro';

export const GET: APIRoute = async () => {
  const siteUrl = 'https://spotmetal.qbytesoft.com';

  const agentConfig = {
    agent_id: 'spotmetal-shopify-pricing-buyback',
    name: 'SpotMetal — Pricing, Checkout Lock & Buyback for Shopify',
    protocol_version: '1.1.0',
    description:
      'Automated precious metal pricing, 3-mode sync control, Spot Price Lock (1-120 min), 11 storefront widgets, multi-location stock badges, and circular buyback workflows for Shopify & Shopify Plus.',
    endpoints: {
      agent_view: `${siteUrl}/?view=agent`,
      discovery: `${siteUrl}/.well-known/mcp.json`,
      documentation: `${siteUrl}/llms.txt`,
      full_knowledge: `${siteUrl}/llms-full.txt`,
      sitemap: `${siteUrl}/sitemap.xml`,
    },
    commerce_capabilities: {
      live_pricing: true,
      sync_modes: ['auto_api', 'manual_api', 'manual_custom'],
      sync_floors_minutes: { free: 60, pro: 15, advance: 5 },
      spot_price_lock: {
        min_minutes: 1,
        max_minutes: 120,
        modes: ['smart_native_sync_deferral', 'draft_order_frozen_checkout', 'plus_cart_transform'],
      },
      stop_loss_floor_draft: true,
      price_change_thresholds: ['fixed_currency', 'percentage'],
      storefront_widgets_count: 11,
      price_breakup_templates: 6,
      circular_buyback: true,
      sidekick_ai_tools: [
        'get_live_metal_rates',
        'search_metal_products',
        'list_pricing_formulas',
        'list_buyback_orders',
      ],
      admin_languages: 15,
      supported_currencies: 22,
      platforms: ['shopify_basic', 'shopify_grow', 'shopify_advanced', 'shopify_plus'],
    },
    maintainer: {
      name: 'SpotMetal Technologies / QByteSoft',
      contact: 'support@qbytesoft.com',
      url: siteUrl,
    },
  };

  return new Response(JSON.stringify(agentConfig, null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
