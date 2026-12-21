import { ArrowLeft, Home, Phone } from 'lucide-react';
import { LocalizedLink, useLang } from '../locale';

const copy = {
  en: {
    badge: 'Error 404',
    title: 'Page Not Found',
    description:
      "The page you are looking for doesn't exist or may have moved. Explore our doors, flooring, wood products or get in touch with our team.",
    home: 'Back to Home',
    products: 'Browse Products',
    contact: 'Contact Us',
    help: 'Need help finding something?',
  },
  ar: {
    badge: 'خطأ 404',
    title: 'الصفحة غير موجودة',
    description: 'الصفحة التي تبحث عنها غير موجودة أو ربما تم نقلها. تصفح الأبواب أو الأرضيات أو منتجات الأخشاب أو تواصل مع فريقنا.',
    home: 'العودة للرئيسية',
    products: 'تصفح المنتجات',
    contact: 'اتصل بنا',
    help: 'تحتاج مساعدة في إيجاد ما تبحث عنه؟',
  },
} as const;

export function NotFoundPage() {
  const lang = useLang();
  const t = copy[lang];

  return (
    <main data-not-found="true" className="min-h-[70vh] flex items-center justify-center px-6 py-28">
      <div className="max-w-2xl mx-auto text-center">
        <span className="text-[#C4A57B] text-sm tracking-widest uppercase font-medium">{t.badge}</span>
        <p
          className="text-[7rem] sm:text-[9rem] leading-none text-[#C4A57B]/20 select-none"
          style={{ fontFamily: 'Cormorant, Cairo, serif', fontWeight: 600 }}
          aria-hidden="true"
        >
          404
        </p>
        <h1
          className="text-4xl sm:text-5xl text-[#D4C5B0] -mt-4 mb-6 leading-tight"
          style={{ fontFamily: 'Cormorant, Cairo, serif', fontWeight: 600 }}
        >
          {t.title}
        </h1>
        <p className="text-[#8B7355] text-lg leading-relaxed mb-10">{t.description}</p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <LocalizedLink
            to="/"
            className="inline-flex items-center gap-2 bg-[#C4A57B] text-[#0A0806] px-7 py-4 rounded-full hover:bg-[#D4C5B0] transition-all font-medium"
          >
            <Home className="size-4" />
            {t.home}
          </LocalizedLink>
          <LocalizedLink
            to="/#services"
            className="inline-flex items-center gap-2 bg-[#2D1F1A] text-[#C4A57B] px-7 py-4 rounded-full hover:bg-[#3E2723] transition-all border border-[#C4A57B]/30"
          >
            {t.products}
            <ArrowLeft className="size-4 rtl:rotate-180" />
          </LocalizedLink>
          <LocalizedLink
            to="/contact"
            className="inline-flex items-center gap-2 text-[#D4C5B0] hover:text-[#C4A57B] px-4 py-4 transition-colors"
          >
            <Phone className="size-4" />
            {t.contact}
          </LocalizedLink>
        </div>
        <p className="text-sm text-[#8B7355] mt-10">{t.help}</p>
      </div>
    </main>
  );
}
