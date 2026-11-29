import { useLanguage } from '@/contexts/LanguageContext';
import { Facebook, Mail, MessageCircle, Phone } from 'lucide-react';
import { EMAIL, FACEBOOK_URL, OFFICES, PHONE_DISPLAY, PHONE_TEL, whatsappUrl } from '@/lib/contact';
import Flag from '@/components/Flag';

const Footer = () => {
  const { lang, t } = useLanguage();

  const contacts = [
    { icon: MessageCircle, label: 'WhatsApp', href: whatsappUrl(), external: true },
    { icon: Phone, label: PHONE_DISPLAY, href: PHONE_TEL },
    { icon: Mail, label: EMAIL, href: `mailto:${EMAIL}` },
    { icon: Facebook, label: 'Facebook', href: FACEBOOK_URL, external: true },
  ];

  return (
    <footer className="bg-navy-dark text-white/70">
      <div className="container grid gap-10 py-14 md:grid-cols-3">
        <div>
          <p lang="en" className="font-heading text-xl font-bold tracking-wide text-white">SULTAN</p>
          <p lang="en" className="text-[11px] font-medium uppercase tracking-[0.18em] text-gold-light">Property &amp; Investment</p>
          <p className="mt-4 max-w-xs text-sm">
            {t('প্রবাসীদের জন্য প্রপার্টি, বিনিয়োগ ও পেশাদার পরামর্শ।', 'Property, investment and professional advice for expatriates.')}
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white font-body">
            {t('যোগাযোগ', 'Contact')}
          </h3>
          <ul className="space-y-3 text-sm">
            {contacts.map(c => (
              <li key={c.label}>
                <a
                  href={c.href}
                  {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <c.icon className="h-4 w-4 text-gold-light" />
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white font-body">
            {t('অফিস', 'Offices')}
          </h3>
          <ul className="space-y-4 text-sm">
            {OFFICES.map(o => (
              <li key={o.address}>
                <p className="flex items-center gap-2 font-medium text-white">
                  <Flag code={o.country} />
                  {o.city[lang]}
                </p>
                <p>{o.address}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="container py-6 text-xs text-white/50">
          © {new Date().getFullYear()} Sultan Property &amp; Investment. {t('সর্বস্বত্ব সংরক্ষিত।', 'All rights reserved.')}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
