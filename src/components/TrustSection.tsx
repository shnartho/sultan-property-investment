import { useLanguage } from '@/contexts/LanguageContext';
import { Award, Users, BarChart3, Lock, Globe, ShieldCheck, Clock } from 'lucide-react';

const TrustSection = () => {
  const { t } = useLanguage();

  const signals = [
    { icon: Award, value: '১৫+', valueEn: '15+', label: t('বছরের অভিজ্ঞতা', 'Years of Experience') },
    { icon: Users, value: '৫০০+', valueEn: '500+', label: t('সন্তুষ্ট ক্লায়েন্ট', 'Satisfied Clients') },
    { icon: BarChart3, value: '২০০+', valueEn: '200+', label: t('সফল প্রকল্প', 'Successful Projects') },
    { icon: Lock, value: '১০০%', valueEn: '100%', label: t('নিরাপদ লেনদেন', 'Secure Transactions') },
    { icon: Clock, value: '২৪', valueEn: '24', label: t('ঘণ্টা উপলব্ধ', 'Hours Available') },
    { icon: Globe, value: '২', valueEn: '2', label: t('গ্লোবাল অফিস', 'Global Offices') },
    { icon: ShieldCheck, value: '১০০%', valueEn: '100%', label: t('মানি রিটার্ন গ্যারান্টি', 'Money Return Guarantee') },
  ];

  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-3">
            {t('কেন আমাদের বিশ্বাস করবেন', 'Why Trust Us')}
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            {t('বিশ্বাসযোগ্যতার প্রমাণ', 'Proof of Trust')}
          </h2>

        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {signals.map((s, i) => (
            <div key={i} className="text-center p-8 rounded-xl bg-card shadow-corporate border border-border">
              <s.icon className="w-10 h-10 text-accent mx-auto mb-4" />
              <p className="text-3xl md:text-4xl font-heading font-bold text-gradient-gold mb-2">
                {t(s.value, s.valueEn)}
              </p>
              <p className="text-muted-foreground text-sm font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
