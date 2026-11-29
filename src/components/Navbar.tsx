import { useLanguage } from '@/contexts/LanguageContext';
import logoMark from '@/assets/logo-mark.png';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { whatsappUrl } from '@/lib/contact';

const Navbar = () => {
  const { lang, toggleLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#services', label: t('সেবা', 'Services') },
    { href: '#lease', label: t('লিজ অফার', 'Lease Deal') },
    { href: '#consultation', label: t('পরামর্শ', 'Consultation') },
    { href: '#properties', label: t('প্রপার্টি', 'Properties') },
    { href: '#team', label: t('টিম', 'Team') },
    { href: '#contact', label: t('যোগাযোগ', 'Contact') },
  ];

  const langToggle = (
    <button
      onClick={toggleLang}
      className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
      aria-label={lang === 'bn' ? 'Switch to English' : 'বাংলায় দেখুন'}
    >
      {lang === 'bn' ? 'EN' : 'বাং'}
    </button>
  );

  return (
    <header
      className={cn(
        'sticky top-0 z-40 bg-white/95 backdrop-blur border-b transition-shadow',
        scrolled ? 'border-border shadow-sm' : 'border-transparent'
      )}
    >
      <div className="container flex h-16 items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-2.5 shrink-0">
          <img src={logoMark} alt="" className="h-9 w-auto" />
          <span className="leading-none">
            <span lang="en" className="block font-heading text-lg font-bold tracking-wide text-navy">SULTAN</span>
            <span lang="en" className="block text-[10px] font-medium tracking-[0.18em] uppercase text-muted-foreground">
              Property &amp; Investment
            </span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map(link => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-foreground/70 hover:text-navy transition-colors">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-5">
          {langToggle}
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-md bg-navy px-4 py-2 text-sm font-semibold text-white hover:bg-navy-light transition-colors"
          >
            {t('ফ্রি পরামর্শ নিন', 'Free Consultation')}
          </a>
        </div>

        <div className="flex items-center gap-4 lg:hidden">
          {langToggle}
          <button onClick={() => setOpen(!open)} className="text-navy" aria-label="Menu" aria-expanded={open}>
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-white">
          <nav className="container py-3 flex flex-col">
            {links.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-3 text-foreground/80 font-medium border-b border-border last:border-0"
              >
                {link.label}
              </a>
            ))}
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 mb-2 inline-flex justify-center rounded-md bg-navy px-4 py-3 text-sm font-semibold text-white"
            >
              {t('ফ্রি পরামর্শ নিন', 'Free Consultation')}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
