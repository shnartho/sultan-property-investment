import { useLanguage } from '@/contexts/LanguageContext';
import Flag from '@/components/Flag';
import { COUNTRIES } from '@/lib/countries';

const ClientCountriesStrip = () => {
  const { t, lang } = useLanguage();

  return (
    <section aria-label={t('আমাদের ক্লায়েন্টদের দেশ', 'Countries we serve')} className="border-b border-border bg-background">
      <div className="container flex flex-col items-center gap-5 py-8 lg:flex-row lg:justify-between">
        <p className="text-sm font-semibold text-muted-foreground">
          {t('যেসব দেশের ক্লায়েন্টদের সেবা দিই', 'Trusted by clients in')}
        </p>
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          {COUNTRIES.map(c => (
            <li key={c.code} className="flex items-center gap-2.5 text-sm font-medium text-foreground/80">
              <Flag code={c.code} className="h-5 w-[30px]" />
              {lang === 'bn' ? c.bn : c.en}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ClientCountriesStrip;
