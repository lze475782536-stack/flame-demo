function ReferralHeader() {
  return (
    <header className="h-[88px] border-b border-white/10">
      <div className="mx-auto flex h-full w-full max-w-[1440px] items-center justify-between px-6 lg:px-[120px]">
        <div className="font-heading text-[22px] font-bold tracking-[0.18em]">FLAME</div>

        <nav className="hidden items-center gap-16 text-[16px] tracking-[0.22em] text-white/60 md:flex">
          <a href="#">HOME ↗</a>
          <a href="#">EVENTS ↗</a>
          <a href="#">INVITE ↗</a>
        </nav>

        <div className="flex items-center gap-6 text-[16px] tracking-wider">
          <div className="rounded-sm border border-[#ff8a1f] px-3 py-1 text-[#ff8a1f]">▭ 0X1234...5678</div>
          <div className="hidden h-8 w-px bg-white/20 sm:block" />
          <div className="text-xl">◎</div>
        </div>
      </div>
    </header>
  );
}

function LeftVisual() {
  return (
    <div className="relative h-[720px] translate-y-12">
      <img
        src="/assets/graphics.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-[-92px] top-[-2px] h-[690px] w-[690px] max-w-none object-contain"
      />
      <img
        src="/assets/flame-center.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-[44%] top-[342px] h-[170px] w-[170px] -translate-x-1/2 -translate-y-1/2 object-contain"
      />

      <h2 className="absolute left-1/2 top-[190px] w-[430px] -translate-x-1/2 text-center font-heading text-[30px] font-bold leading-[1.18] tracking-tight text-white/65">
        REFER FRIENDS TO GET
        <br />
        MORE MATCH POWER
      </h2>

      <p className="absolute bottom-[120px] left-1/2 w-[520px] -translate-x-1/2 text-center font-redhat text-[20px] font-medium leading-[1.25] text-white/55">
        Flame Project Stands Out In The Rapidly Emerging Meme Sector With Its Unique “Happy Mining” And “LP Mining”
        Mechanisms, Turning Joy Into Real Value And Breaking Traditional Entertainment Experiences To Create A New Way To
        Participate.
      </p>
    </div>
  );
}

function CopyButton() {
  return (
    <button type="button" className="h-[58px] w-[105px] rounded-full bg-gradient-to-r from-white to-white/50 text-2xl text-black">
      ⧉ ↗
    </button>
  );
}

function ReferralField({ title, value }) {
  return (
    <div>
      <h3 className="mb-7 font-heading text-[28px] font-bold tracking-tight text-white/55">
        <span className="text-white">REFERAL</span> {title} ↘
      </h3>
      <div className="flex items-center gap-7">
        <div className="flex h-[58px] flex-1 items-center rounded-full border border-white/20 bg-white/[0.04] px-6 text-[20px] font-black text-white/45">
          {value}
        </div>
        <CopyButton />
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div>
      <div className="mb-4 text-[18px] tracking-[0.08em] text-white">{label}</div>
      <div className="font-heading text-[42px] font-bold text-[#ff7800]">{value}</div>
    </div>
  );
}

export default function ReferralSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-black pb-24 text-white">
      <ReferralHeader />

      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-14 px-6 pt-[70px] lg:grid-cols-[560px_1fr] lg:gap-[90px] lg:px-[120px]">
        <div className="hidden lg:block">
          <LeftVisual />
        </div>

        <div className="pt-0 lg:pt-[45px]">
          <h1 className="mb-8 font-heading text-[28px] font-bold leading-[1.18] tracking-tight text-white/65">
            REFER FRIENDS TO GET MORE
            <br />
            <span className="text-white/80">MATCH POWER</span>
          </h1>

          <div className="mb-12 text-[16px] tracking-[0.04em] text-white/55 xl:text-[18px] xl:tracking-[0.05em]">
            <p className="mb-2 whitespace-nowrap">REFERRING USERS TO REGISTER ON MATCHPOWER WILL EARN</p>
            <p className="whitespace-nowrap">YOU 20 POWER. THE MORE YOU REFERTHE MORE YOU EARN.</p>
          </div>

          <div className="-mt-8">
            <div className="w-full max-w-[640px] rounded-2xl border border-white/15 bg-gradient-to-b from-[#161922] to-black px-6 py-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_0_40px_rgba(255,255,255,0.04)] lg:px-8">
              <div className="mb-10">
                <ReferralField title="CODE" value="ABC123" />
              </div>
              <ReferralField title="LINK" value="HTTPS://MATCHSCAN.IO/TOKENS" />
            </div>

            <div className="mt-12 flex min-h-[180px] w-full max-w-[640px] flex-col gap-8 rounded-2xl border border-white/15 bg-gradient-to-b from-[#161922] to-black px-8 py-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_0_40px_rgba(255,255,255,0.04)] sm:flex-row sm:items-center sm:gap-24 lg:px-12 lg:py-0">
              <Stat label="╞ ◎   REFERRED" value="100" />
              <Stat label="╞ ⚡   POWER EARNED" value="500 MP" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
