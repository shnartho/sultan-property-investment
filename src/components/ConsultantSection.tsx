import { useLanguage } from '@/contexts/LanguageContext';
import { ArrowRight, Check } from 'lucide-react';
import { whatsappUrl } from '@/lib/contact';

const ConsultantSection = () => {
  const { t } = useLanguage();

  const expertise = [
    t('ট্রেডিং ও বিনিয়োগ নির্দেশনা', 'Trading & investment guidance'),
    t('প্রপার্টি, স্বর্ণ ও কমোডিটি পরিকল্পনা', 'Property, gold & commodity planning'),
    t('ক্যারিয়ার কোচিং', 'Career coaching'),
    t('সিনিয়র সফটওয়্যার ইঞ্জিনিয়ার', 'Senior software engineer'),
  ];

  return (
    <section id="consultation" className="scroll-mt-16 py-20 lg:py-24 bg-gradient-navy">
      <div className="container grid items-center gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="relative mx-auto w-full max-w-sm">
          <div className="aspect-[4/5] overflow-hidden rounded-xl border border-white/10">
            <img src="/team/CTO.jpg" alt="Shahadat Nayem" className="h-full w-full object-cover object-top" />
          </div>
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-accent px-5 py-3 text-center shadow-lg">
            <p className="text-2xl font-heading font-bold leading-none text-accent-foreground">{t('৬+', '6+')}</p>
            <p className="mt-1 text-xs font-medium text-accent-foreground/80">{t('বছরের অভিজ্ঞতা', 'Years of experience')}</p>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
            {t('পেশাদার পরামর্শ', 'Professional consultation')}
          </p>
          <h2 className="mt-3 text-3xl md:text-4xl font-heading font-bold text-white">
            {t('শাহাদাত নাঈম', 'Shahadat Nayem')}
          </h2>
          <p className="mt-1 text-white/70">{t('প্রধান নির্বাহী কর্মকর্তা ও প্রধান পরামর্শক', 'CEO & Lead Consultant')}</p>

          <p className="mt-6 max-w-xl text-lg text-white/80">
            {t(
              '৬ বছরেরও বেশি সময় ধরে মানুষকে বিনিয়োগ, ট্রেডিং ও ক্যারিয়ার বিষয়ে পরামর্শ দিচ্ছেন।',
              'Advising people on investing, trading and careers for over 6 years.'
            )}
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {expertise.map(e => (
              <li key={e} className="flex items-center gap-2 text-sm text-white/90">
                <Check className="h-4 w-4 shrink-0 text-gold-light" />
                {e}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4">
            <a
              href={whatsappUrl("Hi, I'd like to book my free consultation.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-7 py-3.5 font-semibold text-accent-foreground hover:brightness-105 transition"
            >
              {t('ফ্রি পরামর্শ বুক করুন', 'Book your free consultation')}
              <ArrowRight className="h-4 w-4" />
            </a>
            <span className="text-sm text-white/60">{t('প্রথম পরামর্শ সম্পূর্ণ বিনামূল্যে', 'Your first session is free')}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConsultantSection;
