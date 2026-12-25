interface ShopifyBagIconProps {
  className?: string;
  /** Set true on primary CTA buttons (dark charcoal in light mode, warm gold in dark mode). */
  inverted?: boolean;
}

export function ShopifyBagIcon({ className = 'h-4 w-auto', inverted = false }: ShopifyBagIconProps) {
  const lightSrc = inverted
    ? '/brand/shopify/shopify-bag-monotone-white.svg'
    : '/brand/shopify/shopify-bag-monotone-black.svg';
  const darkSrc = inverted
    ? '/brand/shopify/shopify-bag-monotone-black.svg'
    : '/brand/shopify/shopify-bag-monotone-white.svg';

  return (
    <>
      <img src={lightSrc} alt="" aria-hidden="true" className={`dark:hidden ${className}`} />
      <img src={darkSrc} alt="" aria-hidden="true" className={`hidden dark:inline-block ${className}`} />
    </>
  );
}
