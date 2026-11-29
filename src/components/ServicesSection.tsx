import { useLanguage } from '@/contexts/LanguageContext';
import { Building2, LandPlot, Coins, LineChart, Briefcase, GraduationCap } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';

const ServicesSection = () => {
  const { t } = useLanguage();

  const services = [
    {
      icon: Building2,
      title: t('প্রপার্টি ক্রয়', 'Property purchase'),
      desc: t('বাংলাদেশ ও বিদেশে যাচাইকৃত প্রপার্টি।', 'Verified property in Bangladesh and abroad.'),
    },
    {
      icon: LandPlot,
      title: t('জমি ও প্রপার্টি লিজ', 'Land & property leasing'),
      desc: t('লিজে নিন বা লিজ দিয়ে নিয়মিত আয় করুন।', 'Lease land or property for steady income.'),
    },
    {
      icon: Coins,
      title: t('স্বর্ণ বিনিয়োগ', 'Gold'),
      desc: t('মূল্য সংরক্ষণে স্বর্ণে বিনিয়োগ।', 'Protect your wealth with gold.'),
    },
    {
      icon: LineChart,
      title: t('কমোডিটি ও ইনডেক্স', 'Commodities & indices'),
      desc: t('বৈচিত্র্যময় পোর্টফোলিও গড়ুন।', 'Build a diversified portfolio.'),
    },
    {
      icon: Briefcase,
      title: t('ট্রেডিং ও বিনিয়োগ পরামর্শ', 'Trading & investment advice'),
      desc: t('পেশাদার, ব্যক্তিগত পরামর্শ।', 'Professional, one-to-one guidance.'),
    },
    {
      icon: GraduationCap,
      title: t('ক্যারিয়ার কোচিং', 'Career coaching'),
      desc: t('আপনার ক্যারিয়ার ও আর্থিক পরিকল্পনা।', 'Plan your career and finances.'),
    },
  ];

  return (
    <section id="services" className="scroll-mt-16 py-20 lg:py-24 bg-muted">
      <div className="container">
        <SectionHeader
          eyebrow={t('আমাদের সেবা', 'What we do')}
          title={t('প্রপার্টি, বিনিয়োগ ও পরামর্শ, এক জায়গায়', 'Property, investment and advice in one place')}
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(s => (
            <div key={s.title} className="rounded-lg border border-border bg-card p-6 shadow-sm hover:shadow-corporate transition-shadow">
              <div className="flex h-11 w-11 items-center justify-center rounded-md bg-navy/5">
                <s.icon className="h-5 w-5 text-navy" />
              </div>
              <h3 className="mt-4 text-lg font-semibold font-body text-foreground">{s.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
