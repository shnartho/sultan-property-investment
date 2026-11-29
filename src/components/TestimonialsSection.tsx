import { useLanguage } from '@/contexts/LanguageContext';
import SectionHeader from '@/components/SectionHeader';

const TestimonialsSection = () => {
  const { t } = useLanguage();

  const testimonials = [
    {
      quote: t(
        'প্রবাসে বসেই ঢাকায় অ্যাপার্টমেন্ট কিনেছি। পুরো প্রক্রিয়া ছিল স্বচ্ছ ও পেশাদার।',
        'I bought an apartment in Dhaka without leaving London. Transparent and professional throughout.'
      ),
      name: t('আব্দুল করিম', 'Abdul Karim'),
      location: t('লন্ডন, যুক্তরাজ্য', 'London, UK'),
    },
    {
      quote: t(
        'আইনি দলের সহায়তায় ক্রয় ছিল ঝামেলামুক্ত। প্রতিটি ধাপে আপডেট পেয়েছি।',
        'Their legal team made the purchase hassle-free. I was updated at every step.'
      ),
      name: t('রাশেদা বেগম', 'Rasheda Begum'),
      location: t('নিউ ইয়র্ক, যুক্তরাষ্ট্র', 'New York, USA'),
    },
    {
      quote: t(
        'বাংলাদেশে বিনিয়োগ নিয়ে যে দুশ্চিন্তা ছিল, Sultan Property তা দূর করেছে।',
        'Sultan Property removed every worry I had about investing back home.'
      ),
      name: t('ফয়সাল আহমেদ', 'Foysal Ahmed'),
      location: t('দুবাই, সংযুক্ত আরব আমিরাত', 'Dubai, UAE'),
    },
  ];

  return (
    <section id="testimonials" className="scroll-mt-16 py-20 lg:py-24 bg-muted">
      <div className="container">
        <SectionHeader
          eyebrow={t('ক্লায়েন্টদের মতামত', 'Testimonials')}
          title={t('আমাদের ক্লায়েন্টরা কী বলেন', 'What our clients say')}
        />

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map(item => (
            <figure key={item.name} className="flex flex-col rounded-lg border border-border bg-card p-8 shadow-sm">
              <span className="font-heading text-5xl leading-none text-gold" aria-hidden>
                &ldquo;
              </span>
              <blockquote className="mt-2 flex-1 text-foreground/80">{item.quote}</blockquote>
              <figcaption className="mt-6 border-t border-border pt-4">
                <p className="font-semibold text-foreground">{item.name}</p>
                <p className="text-sm text-muted-foreground">{item.location}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
