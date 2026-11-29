import { useLanguage } from '@/contexts/LanguageContext';
import { ShieldCheck, Scale, TrendingUp, Globe2, Wrench, BarChart3 } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';

const AboutSection = () => {
  const { t } = useLanguage();

  const values = [
    {
      icon: ShieldCheck,
      title: t('স্বচ্ছতা', 'Full transparency'),
      desc: t('প্রতিটি ধাপে স্পষ্ট তথ্য ও আপডেট।', 'Clear pricing and updates at every step.'),
    },
    {
      icon: Scale,
      title: t('আইনি সুরক্ষা', 'Legal protection'),
      desc: t('প্রতিটি দলিল আইন বিশেষজ্ঞ দ্বারা যাচাইকৃত।', 'Every deed checked by our legal team.'),
    },
    {
      icon: TrendingUp,
      title: t('উচ্চ রিটার্ন', 'Strong returns'),
      desc: t('বছরে ৮–১২% ভাড়া রিটার্ন।', '8–12% annual rental returns.'),
    },
    {
      icon: Globe2,
      title: t('যেকোনো দেশ থেকে', 'Invest from abroad'),
      desc: t('বাংলাদেশ ও বিদেশে, যেকোনো দেশ থেকে।', 'In Bangladesh and abroad, from anywhere.'),
    },
    {
      icon: Wrench,
      title: t('সম্পূর্ণ ব্যবস্থাপনা', 'Fully managed'),
      desc: t('ভাড়াটিয়া ও রক্ষণাবেক্ষণ আমাদের দায়িত্ব।', 'We handle tenants and maintenance.'),
    },
    {
      icon: BarChart3,
      title: t('নিয়মিত রিপোর্ট', 'Regular reporting'),
      desc: t('আপনার পোর্টফোলিওর নিয়মিত আপডেট।', 'Periodic updates on your portfolio.'),
    },
  ];

  return (
    <section id="why-us" className="scroll-mt-16 py-20 lg:py-24 bg-gradient-navy">
      <div className="container">
        <SectionHeader
          dark
          eyebrow={t('কেন আমরা', 'Why Sultan Property')}
          title={t('আপনার বিনিয়োগের বিশ্বস্ত অংশীদার', 'A partner you can trust')}
        />

        <div className="grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {values.map(item => (
            <div key={item.title} className="bg-navy-dark/80 p-8">
              <item.icon className="h-6 w-6 text-gold-light" />
              <h3 className="mt-4 text-lg font-semibold font-body text-white">{item.title}</h3>
              <p className="mt-1 text-sm text-white/60">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
