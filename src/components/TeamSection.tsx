import { useLanguage } from '@/contexts/LanguageContext';
import { Linkedin } from 'lucide-react';

const TeamSection = () => {
  const { t } = useLanguage();

  const team = [
    {
      name: t('শাহাদাত নাঈম', 'Shahadat Nayem'),
      role: t('প্রধান প্রযুক্তি কর্মকর্তা (CTO)', 'Chief Technology Officer (CTO)'),
      bio: t('ডিজিটাল ট্রান্সফরমেশন বিশেষজ্ঞ। আধুনিক প্রযুক্তির মাধ্যমে বিনিয়োগকারীদের জন্য সহজ ও নিরাপদ ডিজিটাল অভিজ্ঞতা তৈরি করেন।', 'Digital transformation expert. Creates seamless and secure digital experiences for investors through modern technology.'),
      image: '/team/CTO.jpg',
    },
    {
      name: t('কামরুল হাসান শাকিল', 'Kamrul Hasan Shakil'),
      role: t('প্রধান আইন কর্মকর্তা (CLO)', 'Chief Legal Officer (CLO)'),
      bio: t('সম্পত্তি আইনে বিশেষজ্ঞ। প্রতিটি লেনদেনে আইনি সুরক্ষা ও স্বচ্ছতা নিশ্চিত করেন। গ্রাহকের অধিকার রক্ষায় প্রতিশ্রুতিবদ্ধ।', 'Property law specialist. Ensures legal protection and transparency in every transaction. Committed to protecting client rights.'),
      image: '/team/CLO.jpg',
    },
    {
      name: t('মো. রিয়াজ মাহমুদ', 'Md. Riaz Mahmud'),
      role: t('প্রধান অর্থ কর্মকর্তা (CFO)', 'Chief Financial Officer (CFO)'),
      bio: t('আর্থিক পরিকল্পনা ও বিনিয়োগ ব্যবস্থাপনায় বিশেষজ্ঞ। সর্বোচ্চ রিটার্ন ও ঝুঁকি ব্যবস্থাপনা নিশ্চিত করেন।', 'Expert in financial planning and investment management. Ensures maximum returns and risk management.'),
      image: '/team/CFO.jpg',
    },
    {
      name: t('রক্সি পাটোয়ারী', 'Roxy Patwary'),
      role: t('প্রধান পরিচালনা কর্মকর্তা (COO)', 'Chief Operating Officer (COO)'),
      bio: t('ব্যবসায়িক পরিচালনায় ব্যাপক অভিজ্ঞতা। দক্ষ অপারেশন ম্যানেজমেন্টের মাধ্যমে গ্রাহকদের সর্বোত্তম সেবা নিশ্চিত করেন।', 'Extensive experience in business operations. Ensures the best service for clients through efficient operation management.'),
      image: '/team/COO.jpg',
    },
  ];

  return (
    <section id="team" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-accent font-semibold tracking-wider uppercase text-sm mb-3">
            {t('আমাদের টিম', 'Our Team')}
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
            {t('অভিজ্ঞ পেশাদার দল', 'Experienced Professional Team')}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((m, i) => (
            <div key={i} className="bg-card rounded-xl p-6 text-center shadow-corporate border border-border hover:border-accent/40 transition-all group">
              <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-4 border-2 border-accent/20">
                <img src={m.image} alt={m.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-lg font-heading font-bold text-foreground mb-1">{m.name}</h3>
              <p className="text-accent text-sm font-semibold mb-3">{m.role}</p>
              <p className="text-muted-foreground text-sm leading-relaxed">{m.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
