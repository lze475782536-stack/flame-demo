import Button from './Button.jsx';
import NodeGrid from './NodeGrid.jsx';

export default function Hero() {
  return (
    <main className="relative my-auto min-h-[720px] px-6 pt-16 pb-20 sm:px-10 lg:min-h-[calc(100vh-168px)] lg:px-0 lg:pt-0 lg:pb-0" aria-labelledby="hero-title">
      <section className="reveal-up flex flex-col justify-center pr-0 lg:absolute lg:left-[clamp(64px,12.5vw,240px)] lg:top-[118px] lg:w-[560px]">
        <h1 id="hero-title" className="flex select-none flex-col font-heading text-[72px] font-bold uppercase leading-[1.08] tracking-[-0.01em] sm:text-[96px] lg:text-[120px]">
          <span className="text-gradient">IT'S TIME TO</span>
          <span className="text-gradient">EARN!</span>
        </h1>

        <p className="reveal-up reveal-delay-1 mt-[48px] max-w-[580px] text-[clamp(0.875rem,1.05vw,1.125rem)] font-semibold uppercase leading-[1.55] tracking-[0.18em] text-neutral-300">
          All you need to do is grow your
          <br />
          wealth with time.
        </p>

        <div className="reveal-up reveal-delay-2 mt-10 flex">
          <Button>Connect Wallet To Earn</Button>
        </div>
      </section>

      <section className="reveal-up reveal-delay-1 relative mt-16 flex flex-col items-start justify-center lg:absolute lg:left-[clamp(560px,45.85vw,880px)] lg:top-[156px] lg:mt-0" aria-label="Flame network overview">
        <NodeGrid />
      </section>
    </main>
  );
}
