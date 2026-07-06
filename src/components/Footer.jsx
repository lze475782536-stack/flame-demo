export default function Footer() {
  return (
    <footer className="flex h-20 w-full items-center justify-end px-[clamp(24px,18.75vw,240px)] pb-8">
      <div className="relative select-none rounded-full border border-neutral-800 bg-[#0E0E10] px-5 py-1.5 font-accent text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-600 transition duration-300 hover:border-neutral-700 hover:text-neutral-400">
        INTRODUCTION
        <div aria-hidden="true" className="absolute top-1/2 -left-1 h-1 w-1 -translate-y-1/2 rounded-full bg-brand-orange opacity-75 animate-ping" />
      </div>
    </footer>
  );
}
