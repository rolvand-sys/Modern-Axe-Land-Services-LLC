import { Axe } from 'lucide-react';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
}

export function BrandMark({ size = 'md', variant = 'dark' }: BrandMarkProps) {
  const dimensions =
    size === 'sm'
      ? 'w-11 h-11 rounded-md'
      : size === 'lg'
        ? 'w-16 h-16 rounded-lg'
        : 'w-12 h-12 sm:w-14 sm:h-14 rounded-lg';

  const bg =
    variant === 'light'
      ? 'bg-[#121212] border-[#F07900] text-white'
      : 'bg-[#1E1E1E] border-[#FF9B38]/65 text-white';

  return (
    <span
      className={`inline-flex flex-col items-center justify-center ${dimensions} ${bg} border-2 shadow-sm shrink-0 select-none relative overflow-hidden`}
      aria-hidden="true"
    >
      <Axe
        className={
          size === 'sm'
            ? 'w-3.5 h-3.5 text-[#F07900]'
            : size === 'lg'
              ? 'w-5 h-5 text-[#F07900]'
              : 'w-4 h-4 text-[#F07900]'
        }
      />
      <span
        className={`font-display font-extrabold leading-none tracking-tight ${
          size === 'sm' ? 'text-[10px]' : size === 'lg' ? 'text-base' : 'text-xs'
        }`}
      >
        MA
      </span>
    </span>
  );
}
