import { useLanguage } from '@/contexts/LanguageContext';
import property1 from '@/assets/property-1.jpg';
import property2 from '@/assets/property-2.jpg';
import property3 from '@/assets/property-3.jpg';
import { MapPin, BedDouble, Maximize, DollarSign, TrendingUp, Shield } from 'lucide-react';

const PropertiesSection = () => {
  const { t } = useLanguage();

  const properties = [
    {
      img: property1,
      title: t('গুলশান লাক্সারি অ্যাপার্টমেন্ট', 'Gulshan Luxury Apartment'),
      location: t('গুলশান-২, ঢাকা', 'Gulshan-2, Dhaka'),
      marketPrice: t('৳ ৬৫ লাখ', '৳ 65 Lakh'),
      price: t('৳ ৫৫ লাখ', '৳ 55 Lakh'),
      features: [
        { icon: BedDouble, text: '3' },
        { icon: Maximize, text: '2,100 sqft' },
        { icon: TrendingUp, text: t('রিটার্ন: ৮-১০%', 'Return: 8-10%') },
        { icon: Shield, text: t('বৃদ্ধি: ১২-১৫%', 'Growth: 12-15%') },
      ],
    },
    {
      img: property2,
      title: t('বসুন্ধরা মডার্ন অ্যাপার্টমেন্ট', 'Bashundhara Modern Apartment'),
      location: t('বসুন্ধরা আবাসিক এলাকা, ঢাকা', 'Bashundhara R/A, Dhaka'),
      marketPrice: t('৳ ৭৫ লাখ', '৳ 75 Lakh'),
      price: t('৳ ৬৫ লাখ', '৳ 65 Lakh'),
      features: [
        { icon: BedDouble, text: '4' },
        { icon: Maximize, text: '3,200 sqft' },
        { icon: TrendingUp, text: t('রিটার্ন: ৭-৯%', 'Return: 7-9%') },
        { icon: Shield, text: t('বৃদ্ধি: ১০-১৩%', 'Growth: 10-13%') },
      ],
    },
    {
      img: property3,
      title: t('মতিঝিল প্রিমিয়াম অ্যাপার্টমেন্ট', 'Motijheel Premium Apartment'),
      location: t('মতিঝিল, ঢাকা', 'Motijheel, Dhaka'),
      marketPrice: t('৳ ৭৫ লাখ', '৳ 75 Lakh'),
      price: t('৳ ৬৫ লাখ', '৳ 65 Lakh'),
      features: [
        { icon: BedDouble, text: '2' },
        { icon: Maximize, text: '1,800 sqft' },
        { icon: TrendingUp, text: t('রিটার্ন: ৯-১১%', 'Return: 9-11%') },
        { icon: Shield, text: t('বৃদ্ধি: ১৪-১৭%', 'Growth: 14-17%') },
      ],
    },
  ];

  return (
    <section id="properties" className="py-20 lg:py-28 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-3">
            {t('আমাদের প্রপার্টি', 'Our Properties')}
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            {t('প্রিমিয়াম সম্পত্তি সংগ্রহ', 'Premium Property Collection')}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((p, i) => (
            <div key={i} className="bg-card rounded-xl overflow-hidden shadow-corporate border border-border hover:shadow-gold transition-all group">
              <div className="relative h-56 overflow-hidden">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-md text-sm font-bold">
                  {p.price}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-heading font-bold text-foreground mb-2">{p.title}</h3>
                <div className="flex items-center gap-1.5 text-muted-foreground text-sm mb-4">
                  <MapPin className="w-4 h-4" />
                  {p.location}
                </div>
                <div className="space-y-2 mb-4">
                  {p.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-foreground/80">
                      <feature.icon className="w-4 h-4 text-accent" />
                      <span>{feature.text}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between border-t border-border pt-4">
                  <div className="flex flex-col">
                    <span className="text-sm text-muted-foreground line-through">
                      {p.marketPrice}
                    </span>
                    <span className="text-2xl font-bold text-accent">{p.price}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PropertiesSection;
