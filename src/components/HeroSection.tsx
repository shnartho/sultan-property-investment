import { useLanguage } from '@/contexts/LanguageContext';
import heroBg from '@/assets/hero-bg.jpg';
import { ArrowRight, Check } from 'lucide-react';
import { whatsappUrl } from '@/lib/contact';

const HeroSection = () => {
  const { t } = useLanguage();

  const highlights = [
    t('আইনি যাচাইকৃত প্রপার্টি', 'Legally verified properties'),
    t('বছরে ৮–১২% রিটার্ন', '8–12% annual returns'),
    t('সম্পূর্ণ ব্যবস্থাপনা', 'Fully managed for you'),
  ];

  const stats = [
    { value: t('১৫+', '15+'), label: t('বছরের অভিজ্ঞতা', 'Years of experience') },
    { value: t('৫০০+', '500+'), label: t('সন্তুষ্ট ক্লায়েন্ট', 'Satisfied clients') },
    { value: t('২০০+', '200+'), label: t('সফল প্রকল্প', 'Completed projects') },
    { value: t('২', '2'), label: t('আন্তর্জাতিক অফিস', 'International offices') },
  ];

  return (
    <section id="top" className="relative overflow-hidden bg-navy-dark">
      <img src={heroBg} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-dark via-navy-dark/85 to-navy-dark/30" />

      <div className="relative container flex min-h-[calc(100vh-4rem)] flex-col justify-center pt-16 pb-10">
        <div className="max-w-2xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-gold-light animate-fade-in-up">
            {t('প্রবাসীদের জন্য প্রপার্টি বিনিয়োগ', 'Property investment for expatriates')}
          </p>
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold leading-[1.15] text-white animate-fade-in-up"
            style={{ animationDelay: '0.1s' }}
          >
            {t('বিদেশ থেকেই বাংলাদেশে নিরাপদে প্রপার্টি কিনুন', 'Own property in Bangladesh, from anywhere')}
          </h1>
          <p
            className="mt-6 max-w-xl text-lg text-white/75 animate-fade-in-up"
            style={{ animationDelay: '0.2s' }}
          >
            {t(
              'নির্বাচন, আইনি যাচাই, ভাড়া আদায় ও রক্ষণাবেক্ষণ — সব আমরা করি।',
              'We handle selection, legal checks, rent collection and maintenance.'
            )}
          </p>

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            {highlights.map(h => (
              <li key={h} className="flex items-center gap-2 text-sm text-white/90">
                <Check className="h-4 w-4 text-gold-light" />
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col sm:flex-row gap-3 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-7 py-3.5 font-semibold text-accent-foreground hover:brightness-105 transition"
            >
              {t('ফ্রি পরামর্শ বুক করুন', 'Book a free consultation')}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#properties"
              className="inline-flex items-center justify-center rounded-md border border-white/30 px-7 py-3.5 font-semibold text-white hover:bg-white/10 transition"
            >
              {t('প্রপার্টি দেখুন', 'View properties')}
            </a>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 backdrop-blur-sm">
          {stats.map(s => (
            <div key={s.label} className="bg-navy-dark/60 px-4 py-5 md:px-6">
              <p className="text-2xl md:text-3xl font-heading font-bold text-white">{s.value}</p>
              <p className="mt-1 text-sm text-white/60">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
