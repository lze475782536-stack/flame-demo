import { CubeIcon, FlameIcon } from './Icon.jsx';

function NodeTile({ children, active = false, cube = false }) {
  const baseClasses =
    'node-tile flex items-center justify-center rounded-[28px] transition-all duration-300 ease-out';

  if (active) {
    return (
      <div
        className={`${baseClasses} glow-pulse relative border border-brand-orange bg-[#130B04] shadow-[0_0_42px_rgba(223,102,0,0.42)] hover:-translate-y-1 hover:scale-[1.03]`}
        aria-label="Active Flame node"
        role="img"
      >
        {children}
      </div>
    );
  }

  return (
    <div
      className={`${baseClasses} group hover:-translate-y-1 hover:scale-[1.03] hover:border-white/[0.12] hover:bg-brand-darkBg/70 ${
        cube ? 'border border-white/[0.18] bg-brand-darkBg/65' : 'border border-white/[0.18] bg-brand-darkBg/45'
      }`}
      aria-hidden="true"
    >
      {children}
    </div>
  );
}

export default function NodeGrid() {
  return (
    <div className="node-cluster relative">
      <svg aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-0 hidden h-[620px] w-full lg:block" viewBox="0 0 704 620" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <path className="connector-glow" d="M 208 128 V 316" fill="none" stroke="#DF6600" strokeWidth="1.25" opacity="0.72" />
        <circle cx="208" cy="128" r="3.4" fill="#DF6600" opacity="0.95" />
        <circle cx="208" cy="316" r="3.4" fill="#DF6600" opacity="0.8" />
        <path className="connector-glow" d="M 340 468 V 596" fill="none" stroke="#DF6600" strokeWidth="1.15" opacity="0.55" />
        <circle cx="340" cy="468" r="3" fill="#DF6600" opacity="0.75" />
      </svg>

      <div className="relative z-10 grid grid-cols-2 gap-[var(--node-gap)] min-[520px]:grid-cols-5">
        <NodeTile cube>
          <CubeIcon />
        </NodeTile>
        <NodeTile active>
          <FlameIcon className="soft-float h-9 w-9 text-brand-orange drop-shadow-[0_2px_10px_rgba(255,138,0,0.5)]" inner opacity="1" />
        </NodeTile>
        {Array.from({ length: 6 }).map((_, index) => (
          <NodeTile key={index}>
            <FlameIcon />
          </NodeTile>
        ))}
        <NodeTile>
          <FlameIcon />
        </NodeTile>
        <NodeTile>
          <FlameIcon />
        </NodeTile>
      </div>

      <article className="flame-card relative z-10 mt-[60px] rounded-[28px] border border-brand-orange/70 bg-[#070708]/88 p-8 shadow-[0_0_36px_rgba(223,102,0,0.16)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-orange hover:shadow-[0_0_52px_rgba(223,102,0,0.22)]">
        <div className="flex items-center space-x-3">
          <FlameIcon className="h-7 w-7 text-brand-orange drop-shadow-[0_0_12px_rgba(255,138,0,0.55)]" opacity="1" />
          <span className="font-heading text-[22px] font-bold uppercase tracking-[0.15em] text-white">FLAME</span>
        </div>

        <p className="mt-6 max-w-[560px] text-[14px] font-medium uppercase leading-relaxed tracking-[0.14em] text-neutral-400">
          Decentralizing AI On-Chain With Data & Identity Sovereignty
        </p>
      </article>
    </div>
  );
}
