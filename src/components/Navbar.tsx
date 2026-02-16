import { useLanguage } from '@/contexts/LanguageContext';
import logo from '@/assets/logo.png';
import { Globe, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const { lang, toggleLang, t } = useLanguage();
  const [open, setOpen] = useState(false);

  const links = [
    { href: '#about', label: t('আমাদের সম্পর্কে', 'About Us') },
    { href: '#properties', label: t('প্রপার্টি', 'Properties') },
    { href: '#team', label: t('আমাদের টিম', 'Our Team') },
    { href: '#testimonials', label: t('প্রশংসাপত্র', 'Testimonials') },
    { href: '#contact', label: t('যোগাযোগ', 'Contact') },
  ];

  return (
    <nav className="bg-gradient-navy border-b border-border shadow-corporate">
      <div className="container mx-auto flex items-center justify-between py-1 px-4">
        <a href="#" className="flex items-center gap-3">
          <img src={logo} alt="Sultan Property" className="h-8 w-auto" />
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-6">
          {links.map(link => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-primary-foreground/80 hover:text-gold-light transition-colors">
              {link.label}
            </a>
          ))}
          <button
            onClick={toggleLang}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-gold-light/40 text-gold-light hover:bg-gold-light/10 transition-colors text-sm font-medium"
          >
            <Globe className="w-4 h-4" />
            {lang === 'bn' ? 'English' : 'বাংলা'}
          </button>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="lg:hidden text-primary-foreground">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-gradient-navy border-t border-border px-4 pb-4 animate-fade-in">
          {links.map(link => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="block py-2.5 text-primary-foreground/80 hover:text-gold-light transition-colors font-medium">
              {link.label}
            </a>
          ))}
          <button onClick={() => { toggleLang(); setOpen(false); }} className="mt-2 flex items-center gap-1.5 text-gold-light font-medium">
            <Globe className="w-4 h-4" />
            {lang === 'bn' ? 'English' : 'বাংলা'}
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
