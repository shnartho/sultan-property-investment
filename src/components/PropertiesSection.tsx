import { useLanguage } from '@/contexts/LanguageContext';
import property1 from '@/assets/property-1-card.jpg';
import property2 from '@/assets/property-2-card.jpg';
import property3 from '@/assets/property-3-card.jpg';
import { MapPin, BedDouble, Maximize } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import { whatsappUrl } from '@/lib/contact';

const PropertiesSection = () => {
  const { t } = useLanguage();

  const properties = [
    {
      img: property1,
      name: 'Gulshan Luxury Apartment',
      title: t('গুলশান লাক্সারি অ্যাপার্টমেন্ট', 'Gulshan Luxury Apartment'),
      location: t('গুলশান-২, ঢাকা', 'Gulshan-2, Dhaka'),
      marketPrice: t('৳ ৬৫ লাখ', '৳ 65 Lakh'),
      price: t('৳ ৫৫ লাখ', '৳ 55 Lakh'),
      beds: t('৩', '3'),
      area: t('২,১০০', '2,100'),
      yield: t('৮–১০%', '8–10%'),
      growth: t('১২–১৫%', '12–15%'),
    },
    {
      img: property2,
      name: 'Bashundhara Modern Apartment',
      title: t('বসুন্ধরা মডার্ন অ্যাপার্টমেন্ট', 'Bashundhara Modern Apartment'),
      location: t('বসুন্ধরা আবাসিক এলাকা, ঢাকা', 'Bashundhara R/A, Dhaka'),
      marketPrice: t('৳ ৭৫ লাখ', '৳ 75 Lakh'),
      price: t('৳ ৬৫ লাখ', '৳ 65 Lakh'),
      beds: t('৪', '4'),
      area: t('৩,২০০', '3,200'),
      yield: t('৭–৯%', '7–9%'),
      growth: t('১০–১৩%', '10–13%'),
    },
    {
      img: property3,
      name: 'Motijheel Premium Apartment',
      title: t('মতিঝিল প্রিমিয়াম অ্যাপার্টমেন্ট', 'Motijheel Premium Apartment'),
      location: t('মতিঝিল, ঢাকা', 'Motijheel, Dhaka'),
      marketPrice: t('৳ ৭৫ লাখ', '৳ 75 Lakh'),
      price: t('৳ ৬৫ লাখ', '৳ 65 Lakh'),
      beds: t('২', '2'),
      area: t('১,৮০০', '1,800'),
      yield: t('৯–১১%', '9–11%'),
      growth: t('১৪–১৭%', '14–17%'),
    },
  ];

  return (
    <section id="properties" className="scroll-mt-16 py-20 lg:py-24 bg-muted">
      <div className="container">
        <SectionHeader
          eyebrow={t('প্রপার্টি', 'Properties')}
          title={t('বর্তমানে উপলব্ধ প্রপার্টি', 'Available properties')}
          subtitle={t('বাজারমূল্যের চেয়ে কম দামে যাচাইকৃত প্রপার্টি।', 'Verified properties, priced below market value.')}
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {properties.map(p => (
            <article
              key={p.name}
              className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-sm hover:shadow-corporate transition-shadow"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded bg-white/95 px-2.5 py-1 text-xs font-semibold text-navy">
                  {t('বাজারমূল্যের নিচে', 'Below market')}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold font-body text-foreground">{p.title}</h3>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  {p.location}
                </p>

                <div className="mt-4 flex items-center gap-5 text-sm text-foreground/80">
                  <span className="flex items-center gap-1.5">
                    <BedDouble className="h-4 w-4 text-muted-foreground" />
                    {p.beds} {t('বেড', 'beds')}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Maximize className="h-4 w-4 text-muted-foreground" />
                    {p.area} {t('বর্গফুট', 'sqft')}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 rounded-md bg-muted p-3 text-center">
                  <div>
                    <p className="text-xs text-muted-foreground">{t('ভাড়া রিটার্ন', 'Rental yield')}</p>
                    <p className="font-semibold text-foreground">{p.yield}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{t('মূল্য বৃদ্ধি', 'Value growth')}</p>
                    <p className="font-semibold text-foreground">{p.growth}</p>
                  </div>
                </div>

                <div className="mt-auto flex items-end justify-between gap-4 pt-6">
                  <div>
                    <p className="text-xs text-muted-foreground line-through">{p.marketPrice}</p>
                    <p className="text-2xl font-bold text-navy">{p.price}</p>
                  </div>
                  <a
                    href={whatsappUrl(`Hi, I'm interested in the ${p.name}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md border border-navy px-4 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-white transition-colors"
                  >
                    {t('জানতে চাই', 'Enquire')}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PropertiesSection;
