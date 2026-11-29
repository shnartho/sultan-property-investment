import { useLanguage } from '@/contexts/LanguageContext';
import { MessageCircle, Phone } from 'lucide-react';
import { PHONE_DISPLAY, PHONE_TEL, whatsappUrl } from '@/lib/contact';

const ContactSection = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" className="scroll-mt-16 bg-background py-20 lg:py-24">
      <div className="container">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-navy px-8 py-14 text-center md:px-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">
            {t('বিনিয়োগ শুরু করতে প্রস্তুত?', 'Ready to start investing?')}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/70">
            {t('বিনামূল্যে পরামর্শের জন্য আজই যোগাযোগ করুন।', 'Talk to our team today — the first consultation is free.')}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-7 py-3.5 font-semibold text-accent-foreground hover:brightness-105 transition"
            >
              <MessageCircle className="h-5 w-5" />
              {t('হোয়াটসঅ্যাপে মেসেজ করুন', 'Message us on WhatsApp')}
            </a>
            <a
              href={PHONE_TEL}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 px-7 py-3.5 font-semibold text-white hover:bg-white/10 transition"
            >
              <Phone className="h-5 w-5" />
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
