import { useLanguage } from '@/contexts/LanguageContext';
import SectionHeader from '@/components/SectionHeader';

const TeamSection = () => {
  const { t } = useLanguage();

  const team = [
    { name: t('রক্সি পাটোয়ারী', 'Roxy Patwary'), role: t('প্রধান পরিচালনা কর্মকর্তা', 'Chief Operating Officer'), image: '/team/COO.jpg' },
    { name: t('মো. রিয়াজ মাহমুদ', 'Md. Riaz Mahmud'), role: t('প্রধান অর্থ কর্মকর্তা', 'Chief Financial Officer'), image: '/team/CFO.jpg' },
    { name: t('কামরুল হাসান শাকিল', 'Kamrul Hasan Shakil'), role: t('প্রধান আইন কর্মকর্তা', 'Chief Legal Officer'), image: '/team/CLO.jpg' },
    { name: t('শাহাদাত নাঈম', 'Shahadat Nayem'), role: t('প্রধান প্রযুক্তি কর্মকর্তা', 'Chief Technology Officer'), image: '/team/CTO.jpg' },
  ];

  return (
    <section id="team" className="scroll-mt-16 py-20 lg:py-24 bg-background">
      <div className="container">
        <SectionHeader
          eyebrow={t('আমাদের টিম', 'Leadership')}
          title={t('অভিজ্ঞ পেশাদার দল', 'Meet our team')}
        />

        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
          {team.map(m => (
            <div key={m.image} className="text-center">
              <div className="aspect-square overflow-hidden rounded-lg bg-muted">
                <img src={m.image} alt={m.name} loading="lazy" className="h-full w-full object-cover object-top" />
              </div>
              <h3 className="mt-4 text-base md:text-lg font-semibold font-body text-foreground">{m.name}</h3>
              <p className="text-sm text-muted-foreground">{m.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
