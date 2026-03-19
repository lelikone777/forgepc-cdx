type BrandMarqueeProps = {
  brands: string[];
};

export function BrandMarquee({ brands }: BrandMarqueeProps) {
  const items = [...brands, ...brands];

  return (
    <div className="brand-marquee" aria-label="Бренды комплектующих">
      <div className="brand-marquee__track">
        {items.map((brand, index) => (
          <span key={`${brand}-${index}`} className="brand-pill">
            {brand}
          </span>
        ))}
      </div>
    </div>
  );
}
