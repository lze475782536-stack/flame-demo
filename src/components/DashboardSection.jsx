const eventItems = Array.from({ length: 6 }, (_, index) => ({
  id: String(index + 1).padStart(2, '0'),
  title: 'FLAME AI PROJECT',
  reward: '3,000,000,000 LOL',
  endedAt: 'Ended 2024/10/02 06:00',
  participants: '32.5K Participants',
}));

const powerTasks = [
  {
    label: '╞ ▣   CONNECT WALLET',
    value: '+ 20 POWER',
    active: true,
  },
  {
    label: '╞ ☼   ASSETS ON BLOCKCHAIN',
    value: '≈ $74,332.94   + 200 POWER',
    active: true,
    highlightValue: true,
  },
  {
    label: '╞ ♨   ASSETS ON MATCHAIN',
    value: '≈ $74,332.94   + 200 POWER',
    active: true,
    highlightValue: true,
  },
  {
    label: '╞ ♙   BE A MATCH ID USER',
    value: 'Completed ✓   + 200 POWER',
    active: true,
    completed: true,
  },
];

function PillButton({ children, variant = 'light', className = '' }) {
  const variants = {
    light: 'bg-gradient-to-r from-white to-white/55 text-black',
    muted: 'bg-white/10 text-white/35',
    orange: 'bg-gradient-to-r from-[#ffb334] to-[#ff7b2c] font-bold text-black',
    icon: 'bg-[#ffad38] text-black',
    dimIcon: 'bg-[#7a4a08] text-[#ffad38]',
  };

  return (
    <button
      type="button"
      className={`rounded-full text-sm uppercase transition duration-300 hover:-translate-y-0.5 hover:brightness-110 ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

function Metric({ label, value, className = '' }) {
  return (
    <div className={className}>
      <div className="mb-2 text-sm text-white">{label}</div>
      <div className="text-[34px] font-black text-[#b7ff63]">{value}</div>
    </div>
  );
}

function ScoreBlock({ title, description, firstValue, firstLabel, secondValue, secondLabel }) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <div className="text-sm text-white">{title}</div>
        <PillButton variant="icon" className="h-8 w-12">
          ↗
        </PillButton>
      </div>
      <p className="mt-2 text-sm text-white/45">{description}</p>
      <div className="mt-4">
        <span className="text-xl font-black text-[#ff7b1a]">{firstValue}</span>
        {firstLabel && <span className="ml-1 text-sm text-white/60">{firstLabel}</span>}
        <span className="ml-8 text-xl font-black text-[#ff7b1a]">{secondValue}</span>
        {secondLabel && <span className="ml-1 text-sm text-white/60">{secondLabel}</span>}
      </div>
    </div>
  );
}

function PowerTask({ task }) {
  if (task.completed) {
    return (
      <div className="flex justify-between font-bold text-[#ff8a1f]">
        <span>{task.label}</span>
        <span>
          <span className="text-cyan-400">Completed ✓</span> &nbsp;&nbsp; + 200 POWER
        </span>
      </div>
    );
  }

  if (task.highlightValue) {
    return (
      <div className="flex justify-between font-bold text-[#ff8a1f]">
        <span>{task.label}</span>
        <span>
          <span className="text-white">≈ $74,332.94</span> &nbsp;&nbsp; + 200 POWER
        </span>
      </div>
    );
  }

  return (
    <div className="flex justify-between font-bold text-[#ff8a1f]">
      <span>{task.label}</span>
      <span>{task.value}</span>
    </div>
  );
}

function LockedTask({ label, variant }) {
  return (
    <div className="flex justify-between font-bold text-white/35">
      <span>{label}</span>
      <PillButton variant={variant} className="h-8 w-16">
        GO ↗
      </PillButton>
    </div>
  );
}

function EventItem({ event }) {
  return (
    <article className="border-l border-white/10 pl-5">
      <div className="mb-8 text-[28px] text-white/70">{event.id}</div>
      <div className="flex gap-5">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-4xl" aria-hidden="true">
          🔥
        </div>
        <div>
          <h4 className="mb-2 text-[20px] font-black">{event.title}</h4>
          <p className="font-bold">{event.reward}</p>
          <p className="mt-2 text-sm text-white/45">{event.endedAt}</p>
          <p className="mt-3 text-sm text-white/55">{event.participants}</p>
        </div>
      </div>
    </article>
  );
}

export default function DashboardSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-black py-24 text-white">
      <div className="relative mx-auto w-full max-w-[1080px] px-6 xl:px-0">
        <div className="pointer-events-none absolute left-[90px] top-[-55px] h-[560px] w-[300px] rounded-t-full bg-gradient-to-b from-white/25 via-white/10 to-transparent opacity-70 blur-[1px]" />
        <div className="pointer-events-none absolute right-[90px] top-[-55px] h-[560px] w-[300px] rounded-t-full bg-gradient-to-b from-white/25 via-white/10 to-transparent opacity-70 blur-[1px]" />
        <div className="pointer-events-none absolute left-1/2 top-[230px] h-[420px] w-[290px] -translate-x-1/2 rounded-full bg-gradient-to-b from-white/18 via-white/10 to-transparent opacity-80 blur-[1px]" />

        <div className="relative z-10 flex min-h-[190px] flex-col gap-8 rounded-2xl border border-white/15 bg-gradient-to-b from-[#12141c]/28 to-black/12 px-6 py-8 shadow-[0_0_40px_rgba(255,255,255,0.04)] backdrop-blur-[1px] lg:flex-row lg:items-center lg:justify-between lg:px-9 lg:py-0">
          <div>
            <h3 className="mb-9 text-[22px] font-black tracking-tight text-white/55">YOUR TOKEN</h3>
            <Metric label="╞ ⌛   TIMING" value="92,002 MP" />
          </div>

          <PillButton variant="light" className="h-[48px] w-[175px]">
            Claim ↗
          </PillButton>

          <div className="hidden h-[70px] w-px bg-white/10 lg:block" />

          <Metric label="╞ 🗓   DAILY MP" value="375,33 MP" />

          <PillButton variant="muted" className="h-[48px] w-[175px]">
            Claimed ↗
          </PillButton>
        </div>

        <div className="relative z-10 mt-20 rounded-2xl border border-white/15 bg-gradient-to-b from-[#0d0f16]/28 to-black/14 px-6 pt-9 pb-10 shadow-[0_0_50px_rgba(255,255,255,0.04)] backdrop-blur-[1px] lg:px-9">
          <h3 className="mb-10 text-[22px] font-black tracking-tight text-white/55">
            YOUR MATCH <span className="text-white/85">POWER</span>
          </h3>

          <div className="flex flex-col gap-8 border-b border-white/10 pb-9 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <div className="mb-3 text-sm text-white">╞ ⚡   TOTAL POWER</div>
              <div className="flex flex-wrap items-end gap-5">
                <span className="text-[64px] font-black leading-none text-[#ff7800]">3750</span>
                <span className="mb-2 text-[18px] font-bold text-[#b7ff63]">
                  +3750 MP <span className="text-white">/ DAY</span>
                </span>
              </div>
            </div>

            <PillButton variant="orange" className="mt-0 h-[48px] w-[178px] lg:mt-8">
              UPDATE ↻
            </PillButton>
          </div>

          <div className="grid grid-cols-1 gap-10 border-b border-white/10 py-8 lg:grid-cols-2 lg:gap-16">
            <ScoreBlock
              title="╞ ❖   DURATION"
              description="The Earlier Register, The Higher Your Score"
              firstValue="15"
              firstLabel="Days"
              secondValue="+350"
              secondLabel="Power"
            />
            <ScoreBlock
              title="╞ ♧   REFERAL"
              description="The More Referrals, The Higher Your Score"
              firstValue="15"
              secondValue="+350"
              secondLabel="Power"
            />
          </div>

          <div className="space-y-5 pt-7 text-sm">
            {powerTasks.map((task) => (
              <PowerTask key={task.label} task={task} />
            ))}
            <LockedTask label="╞ POH   CERTIFIED POH" variant="icon" />
            <LockedTask label="╞ ◫   MID PASSPORT HOLDER" variant="dimIcon" />
          </div>
        </div>

        <div className="relative z-10 mt-20">
          <h3 className="mb-10 text-[22px] font-black tracking-tight text-white/45">
            ON GOING <span className="text-white/80">EVENTS</span>
          </h3>

          <div className="grid grid-cols-1 gap-x-14 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {eventItems.map((event) => (
              <EventItem key={event.id} event={event} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
