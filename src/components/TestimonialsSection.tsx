import { useLanguage } from '@/contexts/LanguageContext';
import SectionHeader from '@/components/SectionHeader';
import Flag from '@/components/Flag';
import type { CountryCode } from '@/lib/countries';

const TestimonialsSection = () => {
  const { t } = useLanguage();

  const testimonials: { quote: string; name: string; location: string; service: string; country: CountryCode }[] = [
    {
      quote: t(
        'লিসবনের কাছে জমি লিজ নিয়েছি। কাগজপত্র থেকে চুক্তি পর্যন্ত সব কিছু খুব সহজ ছিল।',
        'I leased land near Lisbon. From paperwork to the final agreement, everything was simple.'
      ),
      name: t('মাহমুদুল হাসান', 'Mahmudul Hasan'),
      location: t('লিসবন, পর্তুগাল', 'Lisbon, Portugal'),
      service: t('জমি লিজ', 'Land lease'),
      country: 'PT',
    },
    {
      quote: t(
        'বিটকয়েন ও স্বর্ণে বিনিয়োগ নিয়ে পরামর্শ নিয়েছি। স্পষ্ট, বাস্তবসম্মত ও ঝুঁকি বুঝিয়ে দেওয়া পরিকল্পনা পেয়েছি।',
        'I booked a consultation on Bitcoin and gold. I got a clear, realistic plan with the risks explained.'
      ),
      name: t('তানভীর আহমেদ', 'Tanvir Ahmed'),
      location: t('ওয়ারশ, পোল্যান্ড', 'Warsaw, Poland'),
      service: t('বিনিয়োগ পরামর্শ', 'Investment consultation'),
      country: 'PL',
    },
    {
      quote: t(
        'যুক্তরাষ্ট্রে বসেই ঢাকায় অ্যাপার্টমেন্ট কিনেছি। প্রতিটি ধাপে আপডেট পেয়েছি।',
        'I bought an apartment in Dhaka without leaving the US. I was updated at every step.'
      ),
      name: t('রাশেদা বেগম', 'Rasheda Begum'),
      location: t('নিউ ইয়র্ক, যুক্তরাষ্ট্র', 'New York, USA'),
      service: t('প্রপার্টি ক্রয়', 'Property purchase'),
      country: 'US',
    },
  ];

  return (
    <section id="testimonials" className="scroll-mt-16 py-20 lg:py-24 bg-muted">
      <div className="container">
        <SectionHeader
          eyebrow={t('ক্লায়েন্টদের মতামত', 'Testimonials')}
          title={t('বিশ্বজুড়ে আমাদের ক্লায়েন্টরা', 'Clients around the world')}
        />

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map(item => (
            <figure key={item.country} className="flex flex-col rounded-lg border border-border bg-card p-8 shadow-sm">
              <span className="self-start rounded-full bg-navy/5 px-3 py-1 text-xs font-semibold text-navy">
                {item.service}
              </span>
              <blockquote className="mt-5 flex-1 text-foreground/80">&ldquo;{item.quote}&rdquo;</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                <Flag code={item.country} className="h-6 w-9" />
                <div>
                  <p className="font-semibold text-foreground">{item.name}</p>
                  <p className="text-sm text-muted-foreground">{item.location}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
