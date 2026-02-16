import { useLanguage } from '@/contexts/LanguageContext';
import property1 from '@/assets/property-1.jpg';
import property2 from '@/assets/property-2.jpg';
import property3 from '@/assets/property-3.jpg';
import { MessageCircle, Facebook, Clock, Globe, ShieldCheck } from 'lucide-react';
import { useState, useEffect } from 'react';

const HeroSection = () => {
  const { t } = useLanguage();

  const slides = [
    {
      image: property1,
      whyInvest: [
        t('উচ্চ রিটার্ন এবং স্বচ্ছতা', 'High returns and transparency'),
        t('বিশ্বস্ত ব্যবস্থাপনা', 'Trusted management'),
        t('আইনি সুরক্ষা', 'Legal protection'),
      ],
    },
    {
      image: property2,
      whyInvest: [
        t('মোবাইল অ্যাপের মাধ্যমে সহজ ক্রয়', 'Easy purchase via mobile app'),
        t('আইনি সহায়তা', 'Legal support'),
        t('পূর্ণ সেবা', 'Full service'),
      ],
    },
    {
      image: property3,
      whyInvest: [
        t('বছরে ৮-১২% রিটার্ন', '8-12% annual returns'),
        t('লিকুইডিটি', 'Liquidity'),
        t('বিশ্বস্ত ব্যবস্থাপনা', 'Trusted management'),
      ],
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section className="relative min-h-[95vh] overflow-hidden md:flex md:flex-row">
      {/* Background Images - Full screen on mobile, half screen on desktop */}
      <img src={slides[currentSlide].image} alt="" className="absolute inset-0 w-full h-full object-cover md:hidden" />
      
      {/* Blue overlay on mobile only */}
      <div className="absolute inset-0 bg-[#0A2540]/85 md:hidden"></div>

      {/* Text Content - Over image on mobile, left side on desktop */}
      <div className="relative md:flex-1 flex items-center justify-center p-8 bg-transparent md:bg-gradient-navy z-10 min-h-[95vh]">
        <div className="max-w-2xl text-left">
          <p className="text-gold-light text-sm md:text-base tracking-[0.3em] uppercase mb-6 animate-fade-in-up font-medium">
            {t('বিশ্বস্ত সম্পত্তি বিনিয়োগ অংশীদার', 'Trusted Property Investment Partner')}
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-primary-foreground mb-6 animate-fade-in-up leading-tight" style={{ animationDelay: '0.15s' }}>
            {t('প্রবাসীদের স্বপ্নের বিনিয়োগ, সুলতান প্রপার্টিতে শতভাগ নিরাপদ', 'Expatriates\' Dream Investment, 100% Safe at Sultan Property')}
          </h1>
          <p className="text-lg md:text-xl mb-10 animate-fade-in-up text-primary-foreground/80" style={{ animationDelay: '0.3s' }}>
            {t('দেশে না ফিরেই এখন নিশ্চিন্তে কিনুন আপনার পছন্দের প্রপার্টি। সুলতান প্রপার্টি আপনার হয়ে প্রপার্টিট নির্বাচন, আইনি যাচাই, ভাড়া আদায় এবং রক্ষণাবেক্ষণ, সব দায়িত্ব পালন করবে। প্রবাসে থেকেও দেশে বিনিয়োগ হোক সহজ এবং ঝামেলামুক্ত।', 'Now buy your preferred property with peace of mind without returning to the country. Sultan Property will handle property selection, legal verification, rent collection, and maintenance on your behalf. Let investing in the country from abroad be easy and hassle-free.')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '0.45s' }}>
            <a
              href="https://wa.me/351910481951"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-accent text-accent-foreground font-semibold text-lg hover:brightness-110 transition-all shadow-gold"
            >
              <MessageCircle className="w-5 h-5" />
              {t('হোয়াটসঅ্যাপে যোগাযোগ করুন', 'Contact on WhatsApp')}
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61588001652612"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border-2 border-primary-foreground/30 text-primary-foreground font-semibold text-lg hover:bg-primary-foreground/10 transition-all"
            >
              <Facebook className="w-5 h-5" />
              {t('ফেসবুকে ফলো করুন', 'Follow on Facebook')}
            </a>
          </div>
        </div>
      </div>

      {/* Image on right side - Desktop only */}
      <div className="hidden md:block md:flex-1 relative">
        <img src={slides[currentSlide].image} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-l from-black/50 to-transparent" />
      </div>
    </section>
  );
};

export default HeroSection;
