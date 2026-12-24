import type { APIRoute } from 'astro';
import { docCategories, docArticles } from '../data/docs';

export const GET: APIRoute = async () => {
  const siteUrl = 'https://spotmetal.qbytesoft.com';

  let content = `# SpotMetal: Complete Verified Product Knowledge Base
Official public documentation for SpotMetal — Pricing & Buyback on Shopify & Shopify Plus.
Website: ${siteUrl}
Agent View: ${siteUrl}/?view=agent
Shopify App Store: https://apps.shopify.com/spotmetal-pricing-buyback
Support: support@qbytesoft.com (Email & WhatsApp < 6 hrs SLA)

================================================================================
`;

  for (const cat of docCategories) {
    content += `\n# CATEGORY: ${cat.title.toUpperCase()}\n`;
    content += `================================================================================\n\n`;

    for (const item of cat.articles) {
      const article = docArticles[item.slug];
      if (!article) continue;
      content += `## ${article.title}\n`;
      content += `URL: ${siteUrl}/docs/${article.slug}\n`;
      content += `Agent View: ${siteUrl}/docs/${article.slug}?view=agent\n`;
      content += `Summary: ${article.description}\n\n`;
      content += `${article.markdown}\n\n`;
      content += `--------------------------------------------------------------------------------\n\n`;
    }
  }

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
