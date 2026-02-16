import { useLanguage } from '@/contexts/LanguageContext';
import { Shield, Target, Handshake, TrendingUp, ShieldCheck, Globe2, BarChart3 } from 'lucide-react';

const AboutSection = () => {
  const { t } = useLanguage();

  const values = [
    {
      icon: Shield,
      title: t('বিশ্বস্ততা', 'Trust'),
      desc: t('আমরা প্রতিটি বিনিয়োগে সর্বোচ্চ স্বচ্ছতা ও সততা বজায় রাখি।', 'We maintain the highest transparency and integrity in every investment.'),
    },
    {
      icon: Target,
      title: t('লক্ষ্য', 'Vision'),
      desc: t('বাঙালি বিনিয়োগকারীদের জন্য বিশ্বমানের সম্পত্তি বিনিয়োগ সুযোগ তৈরি করা।', 'Creating world-class property investment opportunities for Bengali investors.'),
    },
    {
      icon: Handshake,
      title: t('অংশীদারিত্ব', 'Partnership'),
      desc: t('আমরা বিনিয়োগকারীদের সাথে দীর্ঘমেয়াদী সম্পর্ক গড়ে তুলি।', 'We build long-term relationships with our investors.'),
    },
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
    <section id="about" className="py-20 lg:py-28 bg-gradient-navy text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-gold-light font-semibold tracking-wider uppercase text-sm mb-3">
            {t('আমাদের সম্পর্কে', 'About Us')}
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-primary-foreground mb-6">
            {t('আপনার বিনিয়োগের বিশ্বস্ত অংশীদার', 'Your Trusted Investment Partner')}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {values.map((item, i) => (
            <div key={i} className="bg-primary-foreground/5 rounded-xl p-6 shadow-corporate border border-primary-foreground/10 hover:border-gold-light/30 transition-all group">
              <div className="w-12 h-12 rounded-lg bg-gold-light/20 flex items-center justify-center mb-4 group-hover:bg-gold-light/30 transition-colors">
                <item.icon className="w-6 h-6 text-gold-light" />
              </div>
              <h3 className="text-lg font-heading font-bold text-primary-foreground mb-2">{item.title}</h3>
              <p className="text-primary-foreground/60 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
