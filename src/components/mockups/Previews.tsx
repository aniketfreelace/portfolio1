/**
 * Coded interface previews for each project (rendered at a fixed design
 * size and scaled by <Scaled/>). All names and numbers are sample data
 * for illustration only. Replace with real screenshots via `media` in
 * src/data/projects.ts.
 */
import {
  BarChart3,
  Bell,
  BookOpen,
  Building2,
  CalendarCheck,
  Check,
  CirclePlay,
  Code2,
  CreditCard,
  Dumbbell,
  FileText,
  GraduationCap,
  Globe,
  Home,
  LayoutDashboard,
  Play,
  QrCode,
  Search,
  Settings,
  UserCheck,
  Users,
  Wallet,
  X,
  type LucideIcon,
} from 'lucide-react'
import type { ReactNode } from 'react'
import type { PreviewKey } from '../../types'

const LIME = '#B6F23A'
const BLUE = '#8AB4FF'
const AMBER = '#FFB86B'

/* ── shared pieces ─────────────────────────────────────── */

function Sidebar({
  brand,
  brandIcon: BrandIcon,
  color,
  items,
  active,
  footer,
}: {
  brand: string
  brandIcon: LucideIcon
  color: string
  items: [LucideIcon, string][]
  active: string
  footer: string
}) {
  return (
    <aside className="flex w-[220px] shrink-0 flex-col border-r border-white/[0.06] bg-[#0B0E10] px-4 py-5">
      <div className="mb-7 flex items-center gap-2.5 px-2">
        <span className="grid size-8 place-items-center rounded-lg" style={{ background: color }}>
          <BrandIcon size={17} color="#0B0D0F" strokeWidth={2.2} />
        </span>
        <span className="text-[16px] font-semibold tracking-tight text-white">{brand}</span>
      </div>
      <nav className="flex flex-col gap-1">
        {items.map(([Icon, label]) => {
          const on = label === active
          return (
            <span
              key={label}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[14px] ${on ? 'bg-white/[0.07] text-white' : 'text-white/60'}`}
            >
              <Icon size={17} style={on ? { color } : undefined} />
              {label}
            </span>
          )
        })}
      </nav>
      <div className="mt-auto rounded-xl border border-white/[0.06] bg-white/[0.03] p-3 text-[12px] text-white/60">
        {footer}
      </div>
    </aside>
  )
}

function Kpi({ label, value, hint, color }: { label: string; value: string; hint: string; color?: string }) {
  return (
    <div className="rounded-xl border border-white/[0.06] bg-[#13171A] p-4">
      <p className="text-[12.5px] text-white/60">{label}</p>
      <p className="mt-2 text-[28px] font-semibold tracking-tight text-white">{value}</p>
      <p className="mt-1 text-[12px]" style={{ color: color ?? 'rgb(255 255 255 / 0.55)' }}>
        {hint}
      </p>
    </div>
  )
}

function Avatar({ name, color }: { name: string; color: string }) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
  return (
    <span
      className="grid size-8 shrink-0 place-items-center rounded-full text-[11px] font-semibold"
      style={{ background: `${color}22`, color }}
    >
      {initials}
    </span>
  )
}

function Card({ title, action, children, className = '' }: { title: string; action?: string; children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl border border-white/[0.06] bg-[#13171A] p-5 ${className}`}>
      <div className="mb-4 flex items-center justify-between">
        <p className="text-[14px] font-medium text-white">{title}</p>
        {action && <p className="text-[12px] text-white/55">{action}</p>}
      </div>
      {children}
    </div>
  )
}

function Pill({ children, color }: { children: ReactNode; color: string }) {
  return (
    <span className="rounded-full px-2.5 py-1 text-[11.5px] font-medium" style={{ background: `${color}1f`, color }}>
      {children}
    </span>
  )
}

/** Deterministic QR-like pattern (decorative). */
export function QrGlyph({ size = 180, color = '#0B0D0F' }: { size?: number; color?: string }) {
  const n = 25
  let seed = 7
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
  const finder = (x: number, y: number) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7)
  let d = ''
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const v = rnd()
      if (!finder(x, y) && v > 0.52) d += `M${x} ${y}h1v1h-1z`
    }
  // finder patterns: outer ring + centre block
  for (const [fx, fy] of [[0, 0], [n - 7, 0], [0, n - 7]])
    d += `M${fx} ${fy}h7v7h-7zM${fx + 1} ${fy + 1}v5h5v-5zM${fx + 2} ${fy + 2}h3v3h-3z`
  return (
    <svg width={size} height={size} viewBox={`0 0 ${n} ${n}`} shapeRendering="crispEdges">
      <path d={d} fill={color} fillRule="evenodd" />
    </svg>
  )
}

function StatusBar() {
  return (
    <div className="flex h-11 items-end justify-between px-7 pb-1 text-[13px] font-semibold text-white">
      <span>9:41</span>
      <span className="flex items-center gap-1.5">
        <span className="flex items-end gap-[2px]">
          {[4, 6, 8, 10].map((h) => (
            <span key={h} className="w-[3px] rounded-sm bg-white" style={{ height: h }} />
          ))}
        </span>
        <span className="ml-1 h-[11px] w-[22px] rounded-[3px] border border-white/60 p-[1.5px]">
          <span className="block h-full w-3/4 rounded-[1px] bg-white" />
        </span>
      </span>
    </div>
  )
}

function TabBar({ items, active, color }: { items: [LucideIcon, string][]; active: string; color: string }) {
  return (
    <div className="absolute inset-x-0 bottom-0 flex h-[78px] items-start justify-around border-t border-white/[0.06] bg-[#0B0E10]/95 pt-3">
      {items.map(([Icon, label]) => (
        <span key={label} className="flex flex-col items-center gap-1 text-[11px]" style={{ color: label === active ? color : 'rgb(255 255 255 / 0.55)' }}>
          <Icon size={21} />
          {label}
        </span>
      ))}
    </div>
  )
}

/* ── GymConnect · owner dashboard ──────────────────────── */

function GymDashboard() {
  const bars = [52, 68, 61, 80, 74, 92, 46]
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  return (
    <div className="flex h-full bg-[#0E1114] font-sans text-white">
      <Sidebar
        brand="GymConnect"
        brandIcon={Dumbbell}
        color={LIME}
        active="Dashboard"
        items={[
          [LayoutDashboard, 'Dashboard'],
          [Users, 'Members'],
          [QrCode, 'Check-ins'],
          [CreditCard, 'Memberships'],
          [UserCheck, 'Trainers'],
          [CalendarCheck, 'PT Credits'],
          [Building2, 'Branches'],
          [Settings, 'Settings'],
        ]}
        footer="Main Branch · 2 locations"
      />
      <main className="flex-1 p-7">
        <header className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-[13px] text-white/60">Overview</p>
            <h3 className="text-[24px] font-semibold tracking-tight">Good evening 👋</h3>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-[240px] items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.03] px-3 text-[13px] text-white/55">
              <Search size={15} /> Search members…
            </span>
            <span className="grid size-10 place-items-center rounded-lg border border-white/[0.07] text-white/60">
              <Bell size={16} />
            </span>
            <span className="flex h-10 items-center rounded-lg px-4 text-[13px] font-semibold text-[#0B0D0F]" style={{ background: LIME }}>
              + Add member
            </span>
          </div>
        </header>

        <div className="grid grid-cols-4 gap-4">
          <Kpi label="Active members" value="248" hint="Across all branches" />
          <Kpi label="Check-ins today" value="86" hint="● Live" color={LIME} />
          <Kpi label="Expiring this week" value="12" hint="Renewal reminders due" color="#FFB86B" />
          <Kpi label="PT sessions today" value="9" hint="4 trainers on shift" />
        </div>

        <div className="mt-4 grid grid-cols-[1.45fr_1fr] gap-4">
          <Card title="Check-ins this week" action="All branches">
            <div className="flex h-[170px] items-end gap-4 px-1">
              {bars.map((h, i) => (
                <div key={i} className="flex flex-1 flex-col items-center gap-2">
                  <div
                    className="w-full rounded-md"
                    style={{ height: h * 1.45, background: i === 5 ? LIME : 'rgb(255 255 255 / 0.09)' }}
                  />
                  <span className="text-[11px] text-white/55">{days[i]}</span>
                </div>
              ))}
            </div>
          </Card>
          <Card title="Live check-ins" action="QR scans">
            <div className="flex flex-col gap-3">
              {[
                ['Rahul Mehta', '6:42 PM', 'Quarterly'],
                ['Sneha Patil', '6:39 PM', 'Annual + PT'],
                ['Arjun Nair', '6:31 PM', 'Monthly'],
                ['Priya Shah', '6:27 PM', 'Annual'],
              ].map(([n, t, p]) => (
                <div key={n} className="flex items-center gap-3">
                  <Avatar name={n} color={LIME} />
                  <div className="flex-1">
                    <p className="text-[13px] text-white">{n}</p>
                    <p className="text-[11.5px] text-white/55">{p}</p>
                  </div>
                  <span className="font-mono text-[11.5px] text-white/60">{t}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <Card title="Memberships expiring soon" action="View all" className="mt-4">
          <div className="grid grid-cols-[1.4fr_1fr_1fr_0.8fr] gap-y-3 text-[13px]">
            {['Member', 'Plan', 'Ends on', 'Status'].map((h) => (
              <span key={h} className="text-[11.5px] uppercase tracking-wider text-white/55">
                {h}
              </span>
            ))}
            {[
              ['Karan Desai', 'Monthly', '23 Dec', 'In 2 days', '#FFB86B'],
              ['Neha Kulkarni', 'Quarterly', '26 Dec', 'In 5 days', '#FFB86B'],
            ].flatMap(([n, p, d, s, c]) => [
              <span key={n} className="text-white">{n}</span>,
              <span key={n + p} className="text-white/60">{p}</span>,
              <span key={n + d} className="text-white/60">{d}</span>,
              <span key={n + s}>
                <Pill color={c}>{s}</Pill>
              </span>,
            ])}
          </div>
        </Card>
      </main>
    </div>
  )
}

/* ── GymConnect · member app ───────────────────────────── */

function GymApp() {
  return (
    <div className="relative h-full bg-[#0E1114] font-sans text-white">
      <StatusBar />
      <div className="px-5 pt-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[13px] text-white/60">Welcome back</p>
            <p className="text-[22px] font-semibold tracking-tight">Rahul</p>
          </div>
          <Avatar name="Rahul Mehta" color={LIME} />
        </div>

        <div className="mt-5 rounded-2xl p-5 text-[#0B0D0F]" style={{ background: LIME }}>
          <div className="flex items-center justify-between text-[12px] font-medium opacity-70">
            <span>Quarterly plan</span>
            <span>Main Branch</span>
          </div>
          <p className="mt-3 text-[30px] font-semibold tracking-tight">42 days left</p>
          <div className="mt-3 h-1.5 rounded-full bg-black/15">
            <div className="h-full w-[54%] rounded-full bg-[#0B0D0F]" />
          </div>
        </div>

        <div className="mt-4 flex flex-col items-center rounded-2xl border border-white/[0.07] bg-[#13171A] px-5 py-6">
          <div className="rounded-xl bg-white p-3">
            <QrGlyph size={168} />
          </div>
          <p className="mt-4 text-[15px] font-medium">Scan to check in</p>
          <p className="mt-1 text-[12.5px] text-white/60">Show this code at the front desk</p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-white/[0.07] bg-[#13171A] p-4">
            <p className="text-[12px] text-white/60">PT credits</p>
            <p className="mt-1 text-[22px] font-semibold">6 left</p>
          </div>
          <div className="rounded-2xl border border-white/[0.07] bg-[#13171A] p-4">
            <p className="text-[12px] text-white/60">This month</p>
            <p className="mt-1 text-[22px] font-semibold">14 visits</p>
          </div>
        </div>
      </div>
      <TabBar
        color={LIME}
        active="Home"
        items={[
          [Home, 'Home'],
          [QrCode, 'Check-in'],
          [Dumbbell, 'Training'],
          [CreditCard, 'Plan'],
        ]}
      />
    </div>
  )
}

/* ── Class Management · admin dashboard ────────────────── */

function ClassDashboard() {
  const students: [string, boolean][] = [
    ['Aarav Joshi', true],
    ['Diya Kapoor', true],
    ['Ishaan Rao', false],
    ['Meera Iyer', true],
    ['Vihaan Gupta', true],
  ]
  return (
    <div className="flex h-full bg-[#0E1114] font-sans text-white">
      <Sidebar
        brand="Class Manager"
        brandIcon={GraduationCap}
        color={BLUE}
        active="Attendance"
        items={[
          [LayoutDashboard, 'Overview'],
          [Users, 'Students'],
          [UserCheck, 'Teachers'],
          [BookOpen, 'Batches'],
          [CalendarCheck, 'Attendance'],
          [Wallet, 'Fees'],
          [Globe, 'Website'],
          [Settings, 'Settings'],
        ]}
        footer="Academic year 2026–27"
      />
      <main className="flex-1 p-7">
        <header className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-[13px] text-white/60">Attendance</p>
            <h3 className="text-[24px] font-semibold tracking-tight">Class 10 · Science</h3>
          </div>
          <div className="flex gap-2 text-[13px]">
            {['Class 10 · Science', 'JEE Foundation', 'Class 12 · Commerce'].map((b, i) => (
              <span
                key={b}
                className={`rounded-lg px-3.5 py-2 ${i === 0 ? 'text-[#0B0D0F]' : 'border border-white/[0.07] text-white/55'}`}
                style={i === 0 ? { background: BLUE } : undefined}
              >
                {b}
              </span>
            ))}
          </div>
        </header>

        <div className="grid grid-cols-4 gap-4">
          <Kpi label="Students" value="312" hint="8 active batches" />
          <Kpi label="Present today" value="44 / 48" hint="Marked by teacher" color={BLUE} />
          <Kpi label="Fees collected" value="₹3.4L" hint="This term" />
          <Kpi label="Fees pending" value="₹62K" hint="17 students" color="#FFB86B" />
        </div>

        <div className="mt-4 grid grid-cols-[1.5fr_1fr] gap-4">
          <Card title="Today's register" action="09:00 AM · Room 2">
            <div className="flex flex-col divide-y divide-white/[0.05]">
              {students.map(([n, p]) => (
                <div key={n} className="flex items-center gap-3 py-2.5">
                  <Avatar name={n} color={BLUE} />
                  <span className="flex-1 text-[13.5px]">{n}</span>
                  <Pill color={p ? BLUE : '#F87171'}>{p ? 'Present' : 'Absent'}</Pill>
                </div>
              ))}
            </div>
          </Card>
          <Card title="Fee status" action="This term">
            <div className="flex items-center gap-5">
              <svg width="118" height="118" viewBox="0 0 42 42">
                <circle cx="21" cy="21" r="15.9" fill="none" stroke="rgb(255 255 255 / 0.08)" strokeWidth="5" />
                <circle
                  cx="21"
                  cy="21"
                  r="15.9"
                  fill="none"
                  stroke={BLUE}
                  strokeWidth="5"
                  strokeDasharray="84 16"
                  strokeDashoffset="25"
                  strokeLinecap="round"
                />
              </svg>
              <div className="flex flex-col gap-2 text-[12.5px]">
                <span className="flex items-center gap-2 text-white/70">
                  <span className="size-2 rounded-full" style={{ background: BLUE }} /> Paid
                </span>
                <span className="flex items-center gap-2 text-white/70">
                  <span className="size-2 rounded-full bg-white/15" /> Pending
                </span>
              </div>
            </div>
            <div className="mt-5 flex flex-col gap-2.5 text-[13px]">
              {[
                ['Ishaan Rao', 'Due 28 Dec'],
                ['Kabir Shetty', 'Due 02 Jan'],
              ].map(([n, d]) => (
                <div key={n} className="flex justify-between">
                  <span className="text-white/80">{n}</span>
                  <span className="text-white/55">{d}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}

/* ── Class Management · teacher app ────────────────────── */

function ClassApp() {
  const rows: [string, boolean][] = [
    ['Aarav Joshi', true],
    ['Diya Kapoor', true],
    ['Ishaan Rao', false],
    ['Meera Iyer', true],
    ['Vihaan Gupta', true],
    ['Kabir Shetty', true],
  ]
  return (
    <div className="relative h-full bg-[#0E1114] font-sans text-white">
      <StatusBar />
      <div className="px-5 pt-4">
        <p className="text-[13px] text-white/60">Mark attendance</p>
        <p className="text-[22px] font-semibold tracking-tight">Class 10 · Science</p>
        <div className="mt-3 flex gap-2 text-[12px]">
          <span className="rounded-full border border-white/[0.08] px-3 py-1.5 text-white/60">Mon, 21 Dec</span>
          <span className="rounded-full border border-white/[0.08] px-3 py-1.5 text-white/60">09:00 AM</span>
        </div>

        <div className="mt-5 flex flex-col gap-2.5">
          {rows.map(([n, p]) => (
            <div key={n} className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-[#13171A] p-3">
              <Avatar name={n} color={BLUE} />
              <span className="flex-1 text-[14px]">{n}</span>
              <span
                className="grid size-9 place-items-center rounded-full"
                style={p ? { background: BLUE, color: '#0B0D0F' } : { background: 'rgb(248 113 113 / 0.15)', color: '#F87171' }}
              >
                {p ? <Check size={17} strokeWidth={2.6} /> : <X size={17} strokeWidth={2.6} />}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-5 flex h-[52px] items-center justify-center rounded-2xl text-[15px] font-semibold text-[#0B0D0F]" style={{ background: BLUE }}>
          Submit · 5 of 6 present
        </div>
      </div>
      <TabBar
        color={BLUE}
        active="Attendance"
        items={[
          [Home, 'Home'],
          [CalendarCheck, 'Attendance'],
          [BookOpen, 'Batches'],
          [Bell, 'Updates'],
        ]}
      />
    </div>
  )
}

/* ── Roadma(L) · coding practice ───────────────────────── */

function RoadmalEditor() {
  const k = 'text-[#C792EA]'
  const f = 'text-[#82AAFF]'
  const s = 'text-[#C3E88D]'
  const c = 'text-white/60'
  const code: ReactNode[] = [
    <><span className={k}>def</span> <span className={f}>two_sum</span>(nums, target):</>,
    <>    seen = {'{}'}</>,
    <>    <span className={k}>for</span> i, n <span className={k}>in</span> <span className={f}>enumerate</span>(nums):</>,
    <>        need = target - n</>,
    <>        <span className={k}>if</span> need <span className={k}>in</span> seen:</>,
    <>            <span className={k}>return</span> [seen[need], i]</>,
    <>        seen[n] = i</>,
    <>    <span className={k}>return</span> []</>,
    <></>,
    <><span className={c}># Try it</span></>,
    <><span className={f}>print</span>(two_sum([<span className={s}>2</span>, <span className={s}>7</span>, <span className={s}>11</span>, <span className={s}>15</span>], <span className={s}>9</span>))</>,
  ]
  return (
    <div className="flex h-full flex-col bg-[#0E1114] font-sans text-white">
      <header className="flex h-14 items-center gap-8 border-b border-white/[0.06] bg-[#0B0E10] px-6">
        <span className="flex items-center gap-2.5 text-[16px] font-semibold">
          <span className="grid size-8 place-items-center rounded-lg" style={{ background: AMBER }}>
            <Code2 size={17} color="#0B0D0F" strokeWidth={2.2} />
          </span>
          Roadma(L)
        </span>
        <nav className="flex gap-6 text-[14px] text-white/60">
          <span className="text-white">Practice</span>
          <span>Notes</span>
          <span>Resources</span>
          <span>Lectures</span>
          <span>Resume</span>
        </nav>
        <span className="ml-auto flex h-9 items-center gap-2 rounded-lg px-4 text-[13px] font-semibold text-[#0B0D0F]" style={{ background: AMBER }}>
          <Play size={14} fill="currentColor" /> Run code
        </span>
      </header>
      <div className="grid flex-1 grid-cols-[380px_1fr]">
        <section className="border-r border-white/[0.06] p-6">
          <div className="flex items-center gap-2">
            <Pill color="#4ADE80">Easy</Pill>
            <span className="text-[12px] text-white/55">Arrays · Hashing</span>
          </div>
          <h3 className="mt-4 text-[22px] font-semibold tracking-tight">Two Sum</h3>
          <p className="mt-3 text-[14px] leading-relaxed text-white/60">
            Given an array of integers <code className="text-white/85">nums</code> and an integer{' '}
            <code className="text-white/85">target</code>, return the indices of the two numbers that add up to the
            target.
          </p>
          <div className="mt-5 rounded-xl border border-white/[0.06] bg-[#13171A] p-4 font-mono text-[12.5px] leading-6 text-white/70">
            <p className="text-white/55">Example</p>
            <p>Input: nums = [2,7,11,15], target = 9</p>
            <p>Output: [0,1]</p>
          </div>
          <div className="mt-5 flex flex-col gap-2 text-[13px] text-white/55">
            <span className="flex items-center gap-2">
              <FileText size={15} /> Related notes: Hash maps
            </span>
            <span className="flex items-center gap-2">
              <CirclePlay size={15} /> Lecture: Arrays & hashing
            </span>
          </div>
        </section>
        <section className="flex flex-col">
          <div className="flex h-11 items-center gap-1 border-b border-white/[0.06] px-3 text-[12.5px]">
            <span className="rounded-md bg-white/[0.06] px-3 py-1.5 text-white">solution.py</span>
            <span className="px-3 py-1.5 text-white/55">Python 3</span>
          </div>
          <div className="flex-1 p-5 font-mono text-[14px] leading-[1.9]">
            {code.map((line, i) => (
              <div key={i} className="flex whitespace-pre">
                <span className="mr-6 w-5 text-right text-white/55">{i + 1}</span>
                <span className="text-white/85">{line}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-white/[0.06] bg-[#0B0E10] p-5 font-mono text-[13px]">
            <p className="text-white/55">Console</p>
            <p className="mt-2 text-white/85">[0, 1]</p>
            <p className="mt-1" style={{ color: '#4ADE80' }}>
              ✓ All sample test cases passed
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}

/* ── Roadma(L) · mobile learning view ─────────────────── */

function RoadmalApp() {
  return (
    <div className="relative h-full bg-[#0E1114] font-sans text-white">
      <StatusBar />
      <div className="px-5 pt-4">
        <p className="text-[13px] text-white/60">Continue learning</p>
        <p className="text-[22px] font-semibold tracking-tight">Database Systems</p>

        <div className="mt-5 overflow-hidden rounded-2xl border border-white/[0.07] bg-[#13171A]">
          <div className="relative grid h-[150px] place-items-center" style={{ background: 'linear-gradient(135deg,#2A2116,#14171A)' }}>
            <span className="grid size-14 place-items-center rounded-full" style={{ background: AMBER }}>
              <Play size={22} color="#0B0D0F" fill="#0B0D0F" />
            </span>
            <span className="absolute bottom-3 right-3 rounded-md bg-black/60 px-2 py-0.5 font-mono text-[11px]">18:24</span>
          </div>
          <div className="p-4">
            <p className="text-[12px]" style={{ color: AMBER }}>
              Lecture 6
            </p>
            <p className="mt-1 text-[15px] font-medium">Normalization: 1NF to BCNF</p>
            <div className="mt-3 h-1.5 rounded-full bg-white/[0.08]">
              <div className="h-full w-[38%] rounded-full" style={{ background: AMBER }} />
            </div>
          </div>
        </div>

        <p className="mb-3 mt-6 text-[13px] text-white/60">Notes</p>
        <div className="flex flex-col gap-2.5">
          {[
            ['Functional dependencies', '8 min read'],
            ['Transactions & ACID', '12 min read'],
            ['Indexing basics', '10 min read'],
          ].map(([t, m]) => (
            <div key={t} className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-[#13171A] p-3.5">
              <span className="grid size-9 place-items-center rounded-xl bg-white/[0.06]">
                <FileText size={17} className="text-white/70" />
              </span>
              <div className="flex-1">
                <p className="text-[14px]">{t}</p>
                <p className="text-[12px] text-white/55">{m}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <TabBar
        color={AMBER}
        active="Learn"
        items={[
          [BookOpen, 'Learn'],
          [Code2, 'Practice'],
          [BarChart3, 'Progress'],
          [FileText, 'Resume'],
        ]}
      />
    </div>
  )
}

export const previews: Record<PreviewKey, () => ReactNode> = {
  'gym-dashboard': GymDashboard,
  'gym-app': GymApp,
  'class-dashboard': ClassDashboard,
  'class-app': ClassApp,
  'roadmal-editor': RoadmalEditor,
  'roadmal-app': RoadmalApp,
}

export const projectUrls: Record<string, string> = {
  gymconnect: 'gymconnect · owner dashboard',
  'class-management-system': 'class manager · attendance',
  roadmal: 'roadmal · practice',
}
