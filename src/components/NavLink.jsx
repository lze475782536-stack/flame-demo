import { ArrowIcon } from './Icon.jsx';

export default function NavLink({ children, href = '#' }) {
  return (
    <a
      href={href}
      className="group relative flex items-center gap-1 text-xs font-medium uppercase tracking-[0.25em] text-gray-400 transition duration-300 hover:-translate-y-0.5 hover:text-white"
    >
      <span>{children}</span>
      <ArrowIcon className="text-[9px] opacity-60 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
      <span className="absolute -bottom-2 left-0 h-px w-0 bg-brand-orange transition-all duration-300 group-hover:w-full" />
    </a>
  );
}
