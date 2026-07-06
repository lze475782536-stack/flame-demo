import { ArrowIcon } from './Icon.jsx';

export default function Button({ children, href = '#', className = '' }) {
  return (
    <a
      href={href}
      aria-label={typeof children === 'string' ? children : undefined}
      className={`group relative inline-flex h-16 w-full max-w-[360px] items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-white via-neutral-200 to-neutral-400 px-9 font-sans text-[13px] font-bold uppercase tracking-[0.14em] text-black shadow-[0_4px_20px_rgba(255,255,255,0.15)] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_8px_30px_rgba(255,255,255,0.22)] active:translate-y-0 active:scale-100 sm:w-[360px] ${className}`}
    >
      <span className="absolute inset-0 -translate-x-full bg-white/40 transition-transform duration-700 ease-out group-hover:translate-x-full" />
      <span className="relative flex-1 text-center">{children}</span>
      <ArrowIcon className="relative text-[11px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}
