import { useLanguage } from '@/contexts/LanguageContext';
import { MessageCircle, Search, FileCheck2, KeyRound } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';

const HowItWorksSection = () => {
  const { t } = useLanguage();

  const steps = [
    {
      icon: MessageCircle,
      title: t('ফ্রি পরামর্শ', 'Free consultation'),
      desc: t('আপনার বাজেট ও লক্ষ্য নিয়ে কথা বলুন।', 'Tell us your budget and goals.'),
    },
    {
      icon: Search,
      title: t('পরিকল্পনা', 'Get a plan'),
      desc: t('প্রপার্টি, লিজ, স্বর্ণ বা কমোডিটি: সঠিক পথ বেছে নিন।', 'Property, lease, gold or commodities.'),
    },
    {
      icon: FileCheck2,
      title: t('নিরাপদ বিনিয়োগ', 'Invest securely'),
      desc: t('আইনি যাচাই ও কাগজপত্র আমরা সম্পন্ন করি।', 'We handle checks and paperwork.'),
    },
    {
      icon: KeyRound,
      title: t('আয় শুরু', 'Start earning'),
      desc: t('আমরা ব্যবস্থাপনা ও আপডেট দিই।', 'We manage it and keep you updated.'),
    },
  ];

  return (
    <section id="how-it-works" className="scroll-mt-16 py-20 lg:py-24 bg-background">
      <div className="container">
        <SectionHeader
          eyebrow={t('কীভাবে কাজ করে', 'How it works')}
          title={t('৪টি সহজ ধাপে বিনিয়োগ', 'Invest in 4 simple steps')}
        />

        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="relative">
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-6 left-14 right-0 h-px bg-border" aria-hidden />
              )}
              <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white">
                <step.icon className="h-5 w-5" />
              </div>
              <p className="mt-5 text-xs font-semibold tracking-widest text-gold-dark">
                {t('ধাপ', 'STEP')} {t(['০১', '০২', '০৩', '০৪'][i], `0${i + 1}`)}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-foreground font-body">{step.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default HowItWorksSection;
