import { useLanguage } from '@/contexts/LanguageContext';
import { Flame, MapPin, Maximize, Zap, Droplets, Sprout, Route, MessageCircle, Phone } from 'lucide-react';
import { PHONE_DISPLAY, PHONE_TEL, whatsappUrl } from '@/lib/contact';
const LAND_IMAGE = '/land/lease-land.jpg';

const LeaseDealSection = () => {
  const { t } = useLanguage();

  const specs = [
    { icon: Maximize, label: t('আয়তন', 'Area'), value: t('১.২ হেক্টর', '1.2 hectares') },
    { icon: MapPin, label: t('অবস্থান', 'Location'), value: t('লিসবন থেকে ১ ঘণ্টা', '1 hour from Lisbon') },
    { icon: Zap, label: t('বিদ্যুৎ', 'Electricity'), value: t('আছে', 'Available') },
    { icon: Droplets, label: t('পানি', 'Water'), value: t('আছে', 'Available') },
    { icon: Sprout, label: t('মাটি', 'Land'), value: t('উর্বর, সমতল', 'Fertile & flat') },
    { icon: Route, label: t('যাতায়াত', 'Access'), value: t('মেইন রোডের পাশে', 'Next to main road') },
  ];

  return (
    <section id="lease" className="scroll-mt-16 py-20 lg:py-24 bg-background">
      <div className="container">
        <div className="grid overflow-hidden rounded-2xl border border-border bg-card shadow-corporate lg:grid-cols-2">
          <div className="relative min-h-[300px] lg:min-h-full">
            <img
              src={LAND_IMAGE}
              alt={t('পর্তুগালে লিজের জন্য জমি', 'Land for lease in Portugal')}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-red-600 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white shadow">
              <Flame className="h-3.5 w-3.5" />
              {t('হট অফার', 'Hot deal')}
            </span>
            <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-md bg-white/95 px-3 py-1.5 text-sm font-semibold text-navy shadow">
              <MapPin className="h-4 w-4" />
              {t('পর্তুগাল', 'Portugal')}
            </span>
          </div>

          <div className="p-8 md:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
              {t('লিজ / ভাড়ার জন্য উপলব্ধ', 'Available for lease')}
            </p>
            <h2 className="mt-3 text-3xl md:text-4xl font-heading font-bold text-foreground">
              {t('১.২ হেক্টর কৃষি জমি, লিসবনের কাছে', '1.2 ha farmland near Lisbon')}
            </h2>
            <p className="mt-3 inline-flex items-center rounded-md bg-gold/15 px-3 py-1 text-sm font-semibold text-gold-dark">
              {t('দাম আলোচনা সাপেক্ষে, দরকষাকষির সুযোগ', 'Bargain price, negotiable')}
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5">
              {specs.map(s => (
                <div key={s.label} className="flex items-start gap-3">
                  <s.icon className="mt-0.5 h-5 w-5 shrink-0 text-navy" />
                  <div>
                    <dt className="text-xs text-muted-foreground">{s.label}</dt>
                    <dd className="text-sm font-semibold text-foreground">{s.value}</dd>
                  </div>
                </div>
              ))}
            </dl>

            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappUrl("Hi, I'm interested in the 1.2 ha land for lease near Lisbon.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#25D366] px-6 py-3 font-semibold text-white hover:bg-[#20BA5A] transition-colors"
              >
                <MessageCircle className="h-5 w-5" />
                {t('হোয়াটসঅ্যাপে কথা বলুন', 'Chat on WhatsApp')}
              </a>
              <a
                href={PHONE_TEL}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-navy px-6 py-3 font-semibold text-navy hover:bg-navy hover:text-white transition-colors"
              >
                <Phone className="h-5 w-5" />
                {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeaseDealSection;
