// Illustrative UI mock-ups for client projects whose real screens are under NDA.
// Pure JSX/Tailwind, so they stay crisp at any size and animate with the card.

export type MockKind = "agent" | "emr" | "ops" | "bank" | "assets";

const Bar = ({ w, c = "bg-white/15" }: { w: string; c?: string }) => <div className={`h-1.5 rounded-full ${c}`} style={{ width: w }} />;

function Agent() {
  return (
    <div className="flex h-full gap-3 p-3 text-[10px]">
      <div className="flex flex-1 flex-col gap-2">
        <div className="ml-auto max-w-[75%] rounded-xl rounded-br-sm bg-violet-500/80 px-3 py-2 text-white">Plan 4 days in Kyoto in April, mid budget, love food 🍜</div>
        <div className="flex flex-wrap gap-1.5">
          {["search_flights", "find_hotels", "local_events", "build_itinerary"].map((t, i) => (
            <span key={t} className="rounded-md border border-cyan-300/30 bg-cyan-400/10 px-2 py-1 font-mono text-[9px] text-cyan-200">
              {i < 3 ? "✓" : "⟳"} {t}()
            </span>
          ))}
        </div>
        <div className="max-w-[85%] rounded-xl rounded-bl-sm bg-white/10 px-3 py-2 text-white/90">
          Here&apos;s your plan: 3 hotels shortlisted near Gion, cherry-blossom walks and a Nishiki market food crawl.
        </div>
        <div className="mt-auto flex items-center gap-2 rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-white/40">
          Ask the trip agent… <span className="ml-auto rounded bg-white/90 px-1.5 text-black">↵</span>
        </div>
      </div>
      <div className="hidden w-[38%] flex-col gap-1.5 sm:flex">
        {["Day 1 · Higashiyama", "Day 2 · Arashiyama", "Day 3 · Fushimi Inari", "Day 4 · Nishiki"].map((d, i) => (
          <div key={d} className="rounded-lg border border-white/10 bg-white/5 p-2">
            <p className="font-semibold text-white">{d}</p>
            <div className="mt-1.5 space-y-1"><Bar w={`${80 - i * 8}%`} /><Bar w={`${55 + i * 6}%`} c="bg-white/10" /></div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Emr() {
  return (
    <div className="flex h-full flex-col p-3 text-[10px]">
      <div className="flex items-center gap-2">
        <div className="h-7 w-7 rounded-full bg-gradient-to-br from-sky-300 to-emerald-300" />
        <div><p className="font-semibold text-white">Patient · J. Doe, 42</p><p className="text-white/50">Visit #1182 · Comprehensive exam</p></div>
        <span className="ml-auto rounded-full bg-emerald-400/20 px-2 py-0.5 text-emerald-200">● Autosaved</span>
      </div>
      <div className="mt-2 flex gap-3 border-b border-white/10 pb-1 text-white/50">
        {["History", "Refraction", "Exam", "Plan"].map((t, i) => <span key={t} className={i === 1 ? "border-b border-sky-300 text-white" : ""}>{t}</span>)}
      </div>
      <div className="mt-2 grid flex-1 grid-cols-3 gap-1.5 sm:grid-cols-4">
        {["Sphere OD", "Cyl OD", "Axis OD", "Add OD", "Sphere OS", "Cyl OS", "Axis OS", "Add OS", "PD", "VA dist", "VA near", "IOP"].map((f, i) => (
          <div key={f} className={`rounded-md border px-1.5 py-1 ${i === 5 ? "border-sky-300/70 bg-sky-300/10" : "border-white/10 bg-white/5"}`}>
            <p className="text-[8px] uppercase text-white/45">{f}</p>
            <p className="font-mono text-white">{["-1.25", "-0.50", "180", "+1.00", "-1.50", "-0.75", "175", "+1.00", "63", "20/20", "J1", "15"][i]}</p>
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center gap-2 text-white/50"><Bar w="60%" c="bg-sky-300/60" /> 912 / 1,500 fields</div>
    </div>
  );
}

function Ops() {
  const bars = [40, 65, 52, 80, 58, 35, 72, 48];
  return (
    <div className="flex h-full gap-3 p-3 text-[10px]">
      <div className="flex w-[45%] flex-col gap-1.5">
        <p className="font-semibold text-white">Waiting room</p>
        {["Check-in", "Pre-test", "Exam room 2", "Optical", "Checkout"].map((s, i) => (
          <div key={s} className="flex items-center gap-2 rounded-md bg-white/5 px-2 py-1.5">
            <span className={`h-1.5 w-1.5 rounded-full ${["bg-amber-300", "bg-sky-300", "bg-emerald-300", "bg-pink-300", "bg-violet-300"][i]}`} />
            <span className="text-white/80">{s}</span>
            <span className="ml-auto font-mono text-white/50">{[3, 2, 1, 4, 2][i]} pts</span>
          </div>
        ))}
      </div>
      <div className="flex flex-1 flex-col rounded-lg border border-white/10 bg-black/20 p-2">
        <div className="flex justify-between"><p className="font-semibold text-white">Avg. wait (min)</p><span className="text-emerald-300">▼ 25%</span></div>
        <div className="mt-2 flex flex-1 items-end gap-1.5">
          {bars.map((h, i) => <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-orange-400/50 to-amber-200/90" style={{ height: `${h}%` }} />)}
        </div>
        <div className="mt-1 flex justify-between font-mono text-[8px] text-white/40"><span>9am</span><span>1pm</span><span>5pm</span></div>
      </div>
    </div>
  );
}

function Bank() {
  return (
    <div className="flex h-full gap-3 p-3 text-[10px]">
      <div className="flex w-[48%] flex-col gap-2">
        <div className="rounded-xl bg-gradient-to-br from-violet-600 to-indigo-900 p-3 text-white shadow-lg">
          <p className="text-white/70">Current account</p>
          <p className="mt-1 font-mono text-lg font-bold">£4,218.56</p>
          <p className="mt-2 font-mono text-[9px] text-white/60">•••• 3045</p>
        </div>
        <div className="grid grid-cols-3 gap-1.5 text-center text-white/80">
          {["Pay", "Transfer", "Cards"].map((a) => <div key={a} className="rounded-lg bg-white/10 py-1.5">{a}</div>)}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-1.5">
        <p className="font-semibold text-white">Recent</p>
        {[["Coffee House", "-£3.40"], ["Salary", "+£2,850.00"], ["Rail Ticket", "-£24.10"], ["Grocer", "-£41.75"]].map(([n, a]) => (
          <div key={n} className="flex items-center gap-2 rounded-md bg-white/5 px-2 py-1.5">
            <span className="h-4 w-4 rounded-full bg-white/15" />
            <span className="text-white/85">{n}</span>
            <span className={`ml-auto font-mono ${a.startsWith("+") ? "text-emerald-300" : "text-white/70"}`}>{a}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Assets() {
  const rows: [number, string, string][] = [
    [0, "▾ Site · Munich Tower", "128"], [1, "▾ Floor 12", "34"], [2, "▸ Drills", "12"], [2, "▾ Anchoring tools", "9"],
    [3, "TE 70-ATC/AVR", "SN 0042"], [3, "DX 5 Fastener", "SN 1187"], [1, "▸ Floor 13", "41"], [0, "▸ Warehouse · Plant B", "302"],
  ];
  return (
    <div className="flex h-full flex-col p-3 text-[10px]">
      <div className="flex flex-wrap gap-1.5">
        {["Status: Active", "Type: Power tools", "Owner: Team A"].map((c) => <span key={c} className="rounded-full border border-white/15 bg-white/10 px-2 py-0.5 text-white/80">{c} ✕</span>)}
        <span className="ml-auto rounded-md bg-white/90 px-2 py-0.5 font-semibold text-black">+ Add asset</span>
      </div>
      <div className="mt-2 flex-1 space-y-1 overflow-hidden">
        {rows.map(([lvl, n, v], i) => (
          <div key={i} className={`flex items-center rounded-md px-2 py-1 ${i === 4 ? "bg-orange-400/25 ring-1 ring-orange-300/60" : "bg-white/5"}`} style={{ marginLeft: lvl * 14 }}>
            <span className="text-white/85">{n}</span>
            <span className="ml-auto font-mono text-white/50">{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const MOCKS: Record<MockKind, () => React.JSX.Element> = { agent: Agent, emr: Emr, ops: Ops, bank: Bank, assets: Assets };

export function ProjectMock({ kind, url }: { kind: MockKind; url: string }) {
  const Mock = MOCKS[kind];
  return (
    <div className="absolute inset-x-5 bottom-0 top-8 overflow-hidden rounded-t-xl border border-white/15 bg-[#0d0b14]/85 shadow-2xl backdrop-blur sm:inset-x-8">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-red-400/80" /><span className="h-2 w-2 rounded-full bg-amber-300/80" /><span className="h-2 w-2 rounded-full bg-emerald-400/80" />
        <span className="mx-auto rounded bg-white/5 px-3 py-0.5 font-mono text-[9px] text-white/40">{url}</span>
      </div>
      <div className="h-[calc(100%-29px)]"><Mock /></div>
    </div>
  );
}
