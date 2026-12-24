import type { APIRoute } from 'astro';

export const GET: APIRoute = async () => {
  const siteUrl = 'https://spotmetal.qbytesoft.com';

  const mcpServerCard = {
    $schema: 'https://modelcontextprotocol.io/schema/server-card.json',
    name: 'spotmetal-mcp-server',
    version: '2.5.0',
    description:
      'Verified product & Shopify Sidekick tool catalog for SpotMetal — live precious metal pricing, 4-tier formula rules, Spot Price Lock, and Buyback appraisals on Shopify.',
    homepage: siteUrl,
    vendor: {
      name: 'SpotMetal Technologies / QByteSoft',
      url: 'https://qbytesoft.com',
      support: 'mailto:support@qbytesoft.com',
    },
    capabilities: {
      tools: true,
      resources: true,
      prompts: false,
    },
    resources: [
      { uri: `${siteUrl}/llms.txt`, name: 'SpotMetal Concise Index (llms.txt)' },
      { uri: `${siteUrl}/llms-full.txt`, name: 'SpotMetal Complete Knowledge Base (llms-full.txt)' },
    ],
    tools: [
      {
        name: 'get_live_metal_rates',
        description:
          'Returns live Gold (XAU), Silver (XAG), Platinum (XPT), and Palladium (XPD) Spot, Bid, and Ask rates across configured currencies, plus active provider, benchmark (LBMA/MCX/IBJA), and pricing basis.',
        parameters: {
          type: 'object',
          properties: {
            currency: {
              type: 'string',
              default: 'USD',
              description: 'ISO currency code (22 supported currencies including USD, EUR, GBP, CHF, CAD, AUD, INR, AED, JPY)',
            },
          },
        },
      },
      {
        name: 'search_metal_products',
        description:
          'Searches SpotMetal-configured Shopify products and variants by title query, metal type, or Stop-Loss Draft status, returning purity, fine weight, calculated price, and floor status.',
        parameters: {
          type: 'object',
          properties: {
            query: { type: 'string', description: 'Product or variant search term' },
            metal: { type: 'string', enum: ['gold', 'silver', 'platinum', 'palladium'] },
            stopLossOnly: { type: 'boolean', description: 'Return only variants currently in Floor Draft status' },
          },
        },
      },
      {
        name: 'list_pricing_formulas',
        description:
          'Lists configured PricingFormulas (base premium %, fixed costs, Compare At margin %, sync interval, price-change threshold), Collection/Product Type FormulaRules, and CategorySyncSchedules.',
        parameters: {
          type: 'object',
          properties: {},
        },
      },
      {
        name: 'list_buyback_orders',
        description:
          'Retrieves recent customer buyback submissions and trade-in quotes filtered by status (OPEN, PROCESSED, COMPLETED, CANCELLED).',
        parameters: {
          type: 'object',
          properties: {
            status: { type: 'string', enum: ['OPEN', 'PROCESSED', 'COMPLETED', 'CANCELLED'] },
          },
        },
      },
    ],
  };

  return new Response(JSON.stringify(mcpServerCard, null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};

