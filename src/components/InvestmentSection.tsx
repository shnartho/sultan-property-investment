import { useLanguage } from '@/contexts/LanguageContext';
import { TrendingUp, ShieldCheck, Globe2, BarChart3 } from 'lucide-react';

const InvestmentSection = () => {
  const { t } = useLanguage();

  const benefits = [
    {
      icon: TrendingUp,
      title: t('উচ্চ রিটার্ন', 'High Returns'),
      desc: t('বাংলাদেশের দ্রুত বর্ধনশীল রিয়েল এস্টেট বাজারে আকর্ষণীয় মুনাফা অর্জন করুন। আমাদের বিশেষজ্ঞ দল সর্বোচ্চ ROI নিশ্চিত করে।', 'Earn attractive profits in Bangladesh\'s fast-growing real estate market. Our expert team ensures maximum ROI.'),
    },
    {
      icon: ShieldCheck,
      title: t('আইনি সুরক্ষা', 'Legal Protection'),
      desc: t('প্রতিটি সম্পত্তি লেনদেন সম্পূর্ণ আইনি পরীক্ষা-নিরীক্ষার মধ্য দিয়ে যায়। আমাদের আইন বিশেষজ্ঞরা আপনার বিনিয়োগ সুরক্ষিত রাখেন।', 'Every property transaction undergoes complete legal scrutiny. Our legal experts keep your investment secure.'),
    },
    {
      icon: Globe2,
      title: t('বিশ্বব্যাপী প্রবেশাধিকার', 'Global Access'),
      desc: t('বিশ্বের যেকোনো স্থান থেকে বাংলাদেশে বিনিয়োগ করুন। আমাদের ডিজিটাল প্ল্যাটফর্ম ও ডেডিকেটেড সাপোর্ট টিম সর্বদা আপনার পাশে।', 'Invest in Bangladesh from anywhere in the world. Our digital platform and dedicated support team are always by your side.'),
    },
    {
      icon: BarChart3,
      title: t('পোর্টফোলিও ব্যবস্থাপনা', 'Portfolio Management'),
      desc: t('পেশাদার সম্পত্তি ব্যবস্থাপনা সেবার মাধ্যমে আপনার বিনিয়োগ পোর্টফোলিও সক্রিয়ভাবে পরিচালনা করা হয়।', 'Your investment portfolio is actively managed through professional property management services.'),
    },
  ];

  return (
    <section id="investment" className="py-20 lg:py-28 bg-gradient-navy text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-gold-light font-semibold tracking-wider uppercase text-sm mb-3">
            {t('বিনিয়োগের সুযোগ', 'Investment Opportunities')}
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-6">
            {t('কেন Sultan Property-তে বিনিয়োগ করবেন?', 'Why Invest with Sultan Property?')}
          </h2>
          <p className="text-primary-foreground/70 text-lg leading-relaxed">
            {t(
              'আমাদের সাথে বিনিয়োগ করুন এবং বাংলাদেশের সবচেয়ে দ্রুত বর্ধনশীল রিয়েল এস্টেট সেক্টরে আপনার সম্পদ বৃদ্ধি করুন। আমরা প্রবাসী বাঙালিদের জন্য সহজ, নিরাপদ ও লাভজনক বিনিয়োগ প্রক্রিয়া নিশ্চিত করি।',
              'Invest with us and grow your wealth in Bangladesh\'s fastest-growing real estate sector. We ensure an easy, secure and profitable investment process for the Bengali diaspora.'
            )}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {benefits.map((b, i) => (
            <div key={i} className="flex gap-5 p-6 rounded-xl border border-primary-foreground/10 hover:border-gold/30 bg-primary-foreground/5 transition-all">
              <div className="w-12 h-12 shrink-0 rounded-lg bg-accent/20 flex items-center justify-center">
                <b.icon className="w-6 h-6 text-gold-light" />
              </div>
              <div>
                <h3 className="text-lg font-heading font-bold mb-2">{b.title}</h3>
                <p className="text-primary-foreground/70 text-sm leading-relaxed">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InvestmentSection;
