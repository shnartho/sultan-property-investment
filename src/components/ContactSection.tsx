import { useLanguage } from '@/contexts/LanguageContext';
import { MessageCircle, Facebook, Mail, Phone, MapPin } from 'lucide-react';

const ContactSection = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-20 lg:py-28 bg-gradient-navy text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-gold-light font-semibold tracking-wider uppercase text-sm mb-3">
            {t('যোগাযোগ', 'Contact Us')}
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-6">
            {t('আমাদের সাথে যোগাযোগ করুন', 'Get in Touch With Us')}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <a
            href="https://wa.me/351910481951"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 p-6 rounded-xl border border-primary-foreground/10 hover:border-gold/30 bg-primary-foreground/5 transition-all text-center"
          >
            <MessageCircle className="w-8 h-8 text-gold-light" />
            <span className="font-semibold">{t('হোয়াটসঅ্যাপ', 'WhatsApp')}</span>
            <span className="text-primary-foreground/60 text-sm">+351 910 481 951</span>
          </a>

          <a
            href="https://www.facebook.com/profile.php?id=61588001652612"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 p-6 rounded-xl border border-primary-foreground/10 hover:border-gold/30 bg-primary-foreground/5 transition-all text-center"
          >
            <Facebook className="w-8 h-8 text-gold-light" />
            <span className="font-semibold">{t('ফেসবুক', 'Facebook')}</span>
            <span className="text-primary-foreground/60 text-sm">Sultan Property & Investment</span>
          </a>

          <a
            href="mailto:shnartho@gmail.com"
            className="flex flex-col items-center gap-3 p-6 rounded-xl border border-primary-foreground/10 hover:border-gold/30 bg-primary-foreground/5 transition-all text-center"
          >
            <Mail className="w-8 h-8 text-gold-light" />
            <span className="font-semibold">{t('ইমেইল', 'Email')}</span>
            <span className="text-primary-foreground/60 text-sm">shnartho@gmail.com</span>
          </a>

          <a
            href="tel:+351910481951"
            className="flex flex-col items-center gap-3 p-6 rounded-xl border border-primary-foreground/10 hover:border-gold/30 bg-primary-foreground/5 transition-all text-center"
          >
            <Phone className="w-8 h-8 text-gold-light" />
            <span className="font-semibold">{t('ফোন', 'Phone')}</span>
            <span className="text-primary-foreground/60 text-sm">+351 910 481 951</span>
          </a>

          <div className="flex flex-col items-center gap-3 p-6 rounded-xl border border-primary-foreground/10 hover:border-gold/30 bg-primary-foreground/5 transition-all text-center">
            <MapPin className="w-8 h-8 text-gold-light" />
            <span className="font-semibold">{t('ঢাকা অফিস', 'Dhaka Office')}</span>
            <span className="text-primary-foreground/60 text-sm">18/A Baburpara, Uttarkhan, Dhaka-1230, Bangladesh</span>
          </div>

          <div className="flex flex-col items-center gap-3 p-6 rounded-xl border border-primary-foreground/10 hover:border-gold/30 bg-primary-foreground/5 transition-all text-center">
            <MapPin className="w-8 h-8 text-gold-light" />
            <span className="font-semibold">{t('লিসবন অফিস', 'Lisbon Office')}</span>
            <span className="text-primary-foreground/60 text-sm">Rua Velas Torres 22, Lisbon, Portugal</span>
          </div>
        </div>

        <div className="text-center mt-12 text-primary-foreground/50 text-sm">
          <p>© 2025 Sultan Property & Investment. {t('সর্বস্বত্ব সংরক্ষিত।', 'All rights reserved.')}</p>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
