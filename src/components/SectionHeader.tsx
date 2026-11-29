import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
  className?: string;
}

const SectionHeader = ({ eyebrow, title, subtitle, dark, className }: SectionHeaderProps) => (
  <div className={cn('max-w-2xl mx-auto text-center mb-12 lg:mb-16', className)}>
    <p className={cn('text-xs font-semibold tracking-[0.2em] uppercase mb-3', dark ? 'text-gold-light' : 'text-gold-dark')}>
      {eyebrow}
    </p>
    <h2 className={cn('text-3xl md:text-4xl font-heading font-bold leading-tight', dark ? 'text-white' : 'text-foreground')}>
      {title}
    </h2>
    {subtitle && (
      <p className={cn('mt-4 text-base md:text-lg', dark ? 'text-white/70' : 'text-muted-foreground')}>{subtitle}</p>
    )}
  </div>
);

export default SectionHeader;
