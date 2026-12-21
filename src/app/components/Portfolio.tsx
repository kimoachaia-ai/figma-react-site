import { SmartImage } from "./SmartImage";
import type { ImageId } from "../../assets/images";
import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { LocalizedLink } from "../locale";

function CardOverlay({ category, title }: { category: string; title: string }) {
  const { t } = useTranslation();
  return (
    <>
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0806]/95 via-[#0A0806]/40 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />
      <div className="absolute inset-0 flex flex-col justify-end p-8">
        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
          <span className="text-sm tracking-wider uppercase text-[#C4A57B] mb-2 block opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            {category}
          </span>
          <h3
            className="text-3xl mb-3 text-[#D4C5B0]"
            style={{ fontFamily: "Cormorant, Cairo, serif", fontWeight: 600 }}
          >
            {title}
          </h3>
          <div className="flex items-center gap-2 text-[#C4A57B] opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <span className="text-sm">{t('portfolio.view_products')}</span>
            <ArrowUpRight className="size-5" />
          </div>
        </div>
      </div>
      <div className="absolute top-6 right-6 bg-[#1A120F]/90 backdrop-blur-sm text-[#C4A57B] text-xs px-4 py-2 rounded-full shadow-lg border border-[#C4A57B]/20 opacity-100 group-hover:opacity-0 transition-opacity duration-500">
        {category}
      </div>
    </>
  );
}

export function Portfolio() {
  const { t } = useTranslation();

  const featuredItem: { title: string; category: string; to: string; image: ImageId } = {
    title: t('portfolio.featured_title'),
    category: t('portfolio.featured_category'),
    to: "/products/doors",
    image: "home/hero-doors",
  };

  const gridItems: { title: string; category: string; to: string; image: ImageId }[] = [
    {
      title: t('portfolio.item1_title'),
      category: t('portfolio.item1_category'),
      to: "/products/doors",
      image: "home/portfolio-doors",
    },
    {
      title: t('portfolio.item2_title'),
      category: t('portfolio.item2_category'),
      to: "/products/furniture",
      image: "home/hero-kitchen",
    },
    {
      title: t('portfolio.item3_title'),
      category: t('portfolio.item3_category'),
      to: "/products/lumber-veneer",
      image: "home/veneer-sheets",
    },
  ];

  return (
    <section
      id="portfolio"
      className="py-32 px-6 lg:px-12 bg-gradient-to-b from-[#0A0806] to-[#1A120F] relative"
    >
      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <span className="text-[#C4A57B] text-sm tracking-widest uppercase font-medium">
            {t('portfolio.badge')}
          </span>
          <h2
            className="text-5xl leading-tight text-[#D4C5B0] mt-4 mb-6"
            style={{ fontFamily: "Cormorant, Cairo, serif", fontWeight: 600 }}
          >
            {t('portfolio.title')}
          </h2>
          <p className="text-[#8B7355] text-lg leading-relaxed">
            {t('portfolio.subtitle')}
          </p>
        </div>

        {/* Featured card — full width */}
        <LocalizedLink
          to={featuredItem.to}
          className="group relative rounded-3xl overflow-hidden shadow-2xl hover:shadow-[#C4A57B]/20 transition-all duration-500 border border-[#C4A57B]/10 block mb-8"
        >
          <SmartImage
            id={featuredItem.image}
            alt={featuredItem.title}
            wrapperClassName="w-full h-[400px]"
            className="transition-transform duration-700 group-hover:scale-105"
            sizes="(min-width: 1400px) 1200px, (min-width: 1024px) 800px, 100vw"
          />
          <CardOverlay category={featuredItem.category} title={featuredItem.title} />
        </LocalizedLink>

        {/* 3-column grid below */}
        <div className="grid md:grid-cols-3 gap-8">
          {gridItems.map((item) => (
            <LocalizedLink
              key={item.to}
              to={item.to}
              className="group relative rounded-3xl overflow-hidden shadow-2xl hover:shadow-[#C4A57B]/20 transition-all duration-500 border border-[#C4A57B]/10"
            >
              <SmartImage
                id={item.image}
                alt={item.title}
                wrapperClassName="w-full h-[300px]"
                className="transition-transform duration-700 group-hover:scale-110"
                sizes="(min-width: 640px) 260px, 100vw"
              />
              <CardOverlay category={item.category} title={item.title} />
            </LocalizedLink>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-[#8B7355] mb-6 text-lg">
            {t('portfolio.cta_text')}
          </p>
          <LocalizedLink
            to="/#contact"
            className="inline-flex items-center gap-3 bg-[#C4A57B] text-[#0A0806] px-9 py-5 rounded-full hover:bg-[#D4C5B0] transition-all shadow-2xl shadow-[#C4A57B]/10 hover:shadow-[#C4A57B]/20 hover:-translate-y-1 duration-300"
          >
            <span className="text-lg font-medium">{t('portfolio.cta_btn')}</span>
            <ArrowUpRight className="size-5" />
          </LocalizedLink>
        </div>
      </div>
    </section>
  );
}
