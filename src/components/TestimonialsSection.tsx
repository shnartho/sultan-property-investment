import { useLanguage } from '@/contexts/LanguageContext';
import { Quote } from 'lucide-react';

const TestimonialsSection = () => {
  const { t } = useLanguage();

  const testimonials = [
    {
      quote: t(
        'Sultan Property-র মাধ্যমে ঢাকায় একটি অ্যাপার্টমেন্ট কিনেছি। পুরো প্রক্রিয়া অত্যন্ত স্বচ্ছ ও পেশাদার ছিল। প্রবাসে বসে নিশ্চিন্তে বিনিয়োগ করতে পেরেছি।',
        'I purchased an apartment in Dhaka through Sultan Property. The entire process was extremely transparent and professional. I was able to invest confidently from abroad.'
      ),
      name: t('আব্দুল করিম', 'Abdul Karim'),
      location: t('লন্ডন, যুক্তরাজ্য', 'London, UK'),
    },
    {
      quote: t(
        'তাদের আইনি দলের সহায়তায় আমার সম্পত্তি ক্রয় সম্পূর্ণ ঝামেলামুক্ত হয়েছে। প্রতিটি ধাপে তারা আমাকে আপডেট রেখেছে। অত্যন্ত নির্ভরযোগ্য প্রতিষ্ঠান।',
        'With the help of their legal team, my property purchase was completely hassle-free. They kept me updated at every step. An extremely reliable organization.'
      ),
      name: t('রাশেদা বেগম', 'Rasheda Begum'),
      location: t('নিউ ইয়র্ক, যুক্তরাষ্ট্র', 'New York, USA'),
    },
    {
      quote: t(
        'বাংলাদেশে বিনিয়োগ নিয়ে আমার অনেক দুশ্চিন্তা ছিল। Sultan Property সেই দুশ্চিন্তা দূর করেছে। তাদের পেশাদারিত্ব ও সেবামানে আমি সত্যিই মুগ্ধ।',
        'I had many concerns about investing in Bangladesh. Sultan Property eliminated those worries. I am truly impressed by their professionalism and service quality.'
      ),
      name: t('ফয়সাল আহমেদ', 'Foysal Ahmed'),
      location: t('দুবাই, সংযুক্ত আরব আমিরাত', 'Dubai, UAE'),
    },
  ];

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-gradient-navy text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-gold-light font-semibold tracking-wider uppercase text-sm mb-3">
            {t('প্রশংসাপত্র', 'Testimonials')}
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-primary-foreground mb-6">
            {t('আমাদের ক্লায়েন্টরা কী বলেন', 'What Our Clients Say')}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, i) => (
            <div key={i} className="bg-primary-foreground/5 rounded-xl p-8 shadow-corporate border border-primary-foreground/10 relative">
              <Quote className="w-8 h-8 text-gold-light/30 mb-4" />
              <p className="text-primary-foreground/80 leading-relaxed mb-6 italic">&ldquo;{item.quote}&rdquo;</p>
              <div>
                <p className="font-heading font-bold text-primary-foreground">{item.name}</p>
                <p className="text-primary-foreground/60 text-sm">{item.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
