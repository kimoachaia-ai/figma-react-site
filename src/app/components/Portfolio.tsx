import { SmartImage } from "./SmartImage";
import type { ImageId } from "../../assets/images";
import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { LocalizedLink } from "../locale";

function CardOverlay({ category, title }: { category: string; title: string }) {
  const { t } = useTranslation();
  return (
    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0806]/95 via-[#0A0806]/40 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />
  );
}

export function Portfolio() {
  const { t } = useTranslation();

  const items: { title: string; category: string; to: string; image: ImageId }[] = [
    {
      title: t('portfolio.item1_title'),
      category: t('portfolio.item1_category'),
      to: "/products/doors",
      image: "home/hero-doors",
    },
    {
      title: t('portfolio.item2_title'),
      category: t('portfolio.item2_category'),
      to: "/products/flooring",
      image: "home/hero-flooring",
    },
    {
      title: t('portfolio.item3_title'),
      category: t('portfolio.item3_category'),
      to: "/products/furniture",
      image: "home/hero-kitchen",
    },
    {
      title: t('portfolio.item4_title'),
      category: t('portfolio.item4_category'),
      to: "/products/lumber-veneer",
      image: "home/veneer-sheets",
    },
    {
      title: t('portfolio.item5_title'),
      category: t('portfolio.item5_category'),
      to: "/products/skin",
      image: "home/hero-kitchen",
    },
  ];

  return (
    <section
      id="portfolio"
      className="py-32 px-6 lg:px-12 bg-gradient-to-b from-[#0A0806] to-[#1A120F] relative"
    >
      <div className="max-w-7xl mx-auto relative">
        {/* 5-image grid layout */}
        <div className="grid md:grid-cols-5 gap-4">
          {items.map((item) => (
            <LocalizedLink
              key={item.to}
              to={item.to}
              className="group relative rounded-xl overflow-hidden hover:shadow-[#C4A57B]/20 transition-all duration-500 border border-[#C4A57B]/10"
            >
              <SmartImage
                id={item.image}
                alt={item.title}
                wrapperClassName="w-full h-[280px] object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(min-width: 1400px) 1200px, (min-width: 1024px) 800px, 100vw"
              />
              <CardOverlay category={item.category} title={item.title} />
              <div className="absolute top-6 right-6 bg-[#1A120F]/90 backdrop-blur-sm text-[#C4A57B] text-xs px-4 py-2 rounded-full shadow-lg border border-[#C4A57B]/20 opacity-100 group-hover:opacity-0 transition-opacity duration-300">
                {item.category}
              </div>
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