import { BD, PT, GB, PL, US, AE } from 'country-flag-icons/react/3x2';
import { cn } from '@/lib/utils';
import type { CountryCode } from '@/lib/countries';

const FLAGS: Record<CountryCode, typeof BD> = { BD, PT, GB, PL, US, AE };

const Flag = ({ code, className }: { code: CountryCode; className?: string }) => {
  const Svg = FLAGS[code];
  return <Svg aria-hidden className={cn('h-4 w-6 shrink-0 rounded-[2px] shadow-sm ring-1 ring-black/10', className)} />;
};

export default Flag;
