import { GlobeIcon } from './Icon.jsx';
import NavLink from './NavLink.jsx';

const navItems = [
  { label: 'Home', href: '#' },
  { label: 'Events', href: '#' },
];

export default function Header() {
  return (
    <header className="relative flex h-[88px] w-full items-center justify-between border-b border-white/[0.075] px-[clamp(24px,18.75vw,240px)]">
      <div className="flex items-center space-x-2">
        <a href="#" aria-label="Flame home" className="font-heading text-[22px] font-black tracking-[0.2em] text-white transition duration-300 hover:text-brand-orange">
          FLAME
        </a>
      </div>

      <nav aria-label="Primary navigation" className="absolute left-1/2 hidden -translate-x-1/2 items-center space-x-14 sm:flex">
        {navItems.map(({ label, href }) => (
          <NavLink key={label} href={href}>
            {label}
          </NavLink>
        ))}
      </nav>

      <button
        type="button"
        aria-label="Change language"
        className="group flex cursor-pointer items-center space-x-2 rounded-full text-xs font-medium tracking-[0.25em] text-gray-400 transition duration-300 hover:-translate-y-0.5 hover:text-white"
      >
        <span className="hidden sm:inline">LANGUAGE</span>
        <GlobeIcon />
      </button>
    </header>
  );
}
