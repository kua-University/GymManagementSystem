import { useEffect, useMemo, useState } from 'react';
import './App.css';

type Status = 'Active' | 'Pending' | 'Expiring' | 'Inactive';

type Member = {
  id: number;
  name: string;
  initials: string;
  plan: string;
  checkins: number;
  expiry: string;
  status: Status;
};

type GymClass = {
  id: number;
  name: string;
  trainer: string;
  capacity: number;
  booked: number;
  time: string;
  room: string;
};

type Attendance = {
  label: string;
  pct: number;
  color: string;
};

type Dashboard = {
  metrics: Array<{ label: string; value: string; delta?: string; deltaUp?: boolean }>;
  attendance: Attendance[];
};

type ApiState = {
  dashboard: Dashboard | null;
  members: Member[];
  classes: GymClass[];
};

const fallbackState: ApiState = {
  dashboard: {
    metrics: [
      { label: 'Active members', value: '1,248', delta: '+34 this month', deltaUp: true },
      { label: "Today's check-ins", value: '87', delta: '+12 vs yesterday', deltaUp: true },
      { label: 'Classes today', value: '9', delta: '3 upcoming' },
      { label: 'Monthly revenue', value: '$18,420', delta: '+8.2%', deltaUp: true },
    ],
    attendance: [
      { label: 'Yoga', pct: 91, color: '#1d9e75' },
      { label: 'HIIT', pct: 84, color: '#185fa5' },
      { label: 'Cycling', pct: 76, color: '#1d9e75' },
      { label: 'Pilates', pct: 63, color: '#534ab7' },
      { label: 'Boxing', pct: 55, color: '#d85a30' },
    ],
  },
  members: [
    { id: 1, name: 'Sara Kim', initials: 'SK', plan: 'Premium', checkins: 22, expiry: 'Jan 2026', status: 'Active' },
    { id: 2, name: 'James Melo', initials: 'JM', plan: 'Basic', checkins: 8, expiry: 'Jun 2025', status: 'Active' },
    { id: 3, name: 'Rita Patel', initials: 'RP', plan: 'Premium', checkins: 0, expiry: 'May 2025', status: 'Pending' },
    { id: 4, name: 'Tom Nguyen', initials: 'TN', plan: 'Basic', checkins: 15, expiry: 'May 2025', status: 'Expiring' },
    { id: 5, name: 'Layla Wong', initials: 'LW', plan: 'Premium', checkins: 31, expiry: 'Mar 2026', status: 'Active' },
    { id: 6, name: 'Alex Chen', initials: 'AC', plan: 'Basic', checkins: 5, expiry: 'Feb 2025', status: 'Inactive' },
  ],
  classes: [
    { id: 1, name: 'Morning Yoga', trainer: 'Emma Reid', capacity: 20, booked: 16, time: '7:00 AM', room: 'Studio A' },
    { id: 2, name: 'Power HIIT', trainer: 'Dan Park', capacity: 15, booked: 13, time: '9:00 AM', room: 'Main Floor' },
    { id: 3, name: 'Indoor Cycling', trainer: 'Zoe Lim', capacity: 25, booked: 25, time: '11:00 AM', room: 'Spin Room' },
    { id: 4, name: 'Pilates Core', trainer: 'Nadia Brooks', capacity: 12, booked: 7, time: '9:00 AM', room: 'Studio B' },
    { id: 5, name: 'Boxing Basics', trainer: 'Marcus Hall', capacity: 10, booked: 5, time: '6:00 PM', room: 'Boxing Bay' },
    { id: 6, name: 'Evening Stretch', trainer: 'Emma Reid', capacity: 20, booked: 11, time: '7:00 PM', room: 'Studio A' },
  ],
};

const statusStyles: Record<Status, { bg: string; color: string }> = {
  Active: { bg: '#e1f5ee', color: '#0f6e56' },
  Pending: { bg: '#faeeda', color: '#854f0b' },
  Expiring: { bg: '#fcebeb', color: '#a32d2d' },
  Inactive: { bg: '#f1efe8', color: '#5f5e5a' },
};

const navItems = [
  { id: 'dashboard', icon: '▣', label: 'Dashboard' },
  { id: 'members', icon: '◉', label: 'Members' },
  { id: 'classes', icon: '◇', label: 'Classes' },
] as const;

const apiBase = import.meta.env.VITE_API_URL ?? '';

async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(`${apiBase}${path}`);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  return response.json() as Promise<T>;
}

function initialsFor(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function Badge({ label }: { label: Status }) {
  const style = statusStyles[label];
  return (
    <span className="badge" style={{ background: style.bg, color: style.color }}>
      {label}
    </span>
  );
}

function Avatar({ member, index }: { member: Member; index: number }) {
  const palette = ['green', 'blue', 'orange', 'violet'];
  return <span className={`avatar avatar-${palette[index % palette.length]}`}>{member.initials}</span>;
}

function Sidebar({ active, onSelect }: { active: string; onSelect: (id: string) => void }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark">F</span>
        <span>FlexCore</span>
      </div>
      <nav className="nav-list">
        {navItems.map((item) => (
          <button
            className={active === item.id ? 'nav-item active' : 'nav-item'}
            key={item.id}
            onClick={() => onSelect(item.id)}
            type="button"
          >
            <span>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
      <div className="sidebar-foot">React + Node API</div>
    </aside>
  );
}

function Topbar({ title, online }: { title: string; online: boolean }) {
  return (
    <header className="topbar">
      <h1>{title}</h1>
      <div className="topbar-actions">
        <span className={online ? 'api-pill online' : 'api-pill'}>{online ? 'API online' : 'Offline demo'}</span>
        <div className="search">Search</div>
        <div className="profile">AM</div>
      </div>
    </header>
  );
}

function MetricCard({ label, value, delta, deltaUp }: Dashboard['metrics'][number]) {
  return (
    <article className="metric-card">
      <span>{label}</span>
      <strong>{value}</strong>
      {delta ? <small className={deltaUp ? 'positive' : 'muted'}>{delta}</small> : null}
    </article>
  );
}

function AttendanceBar({ label, pct, color }: Attendance) {
  return (
    <div className="attendance-row">
      <span>{label}</span>
      <div className="bar-track">
        <div className="bar-fill" style={{ width: `${pct}%`, background: color }} />
      </div>
      <strong>{pct}%</strong>
    </div>
  );
}

function DashboardPanel({ dashboard, members, classes }: { dashboard: Dashboard; members: Member[]; classes: GymClass[] }) {
  return (
    <section className="panel">
      <div className="metrics-grid">
        {dashboard.metrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </div>
      <div className="content-grid">
        <section className="surface">
          <div className="section-title">
            <h2>Recent members</h2>
            <span className="badge badge-green">This week</span>
          </div>
          <DataTable
            headers={['Name', 'Plan', 'Check-ins', 'Status']}
            rows={members.slice(0, 4).map((member, index) => [
              <span className="person" key="name">
                <Avatar member={member} index={index} />
                {member.name}
              </span>,
              member.plan,
              member.checkins,
              <Badge key="status" label={member.status} />,
            ])}
          />
        </section>
        <section className="surface">
          <div className="section-title">
            <h2>Attendance by class</h2>
          </div>
          {dashboard.attendance.map((item) => (
            <AttendanceBar key={item.label} {...item} />
          ))}
          <div className="subsection">
            <h2>Upcoming classes</h2>
            {classes.slice(0, 3).map((gymClass) => (
              <div className="class-line" key={gymClass.id}>
                <div>
                  <strong>{gymClass.name}</strong>
                  <span>
                    {gymClass.time} · {gymClass.room} · {gymClass.trainer}
                  </span>
                </div>
                <b>{gymClass.capacity - gymClass.booked} left</b>
              </div>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}

function DataTable({ headers, rows }: { headers: string[]; rows: Array<Array<React.ReactNode>> }) {
  return (
    <table className="data-table">
      <thead>
        <tr>
          {headers.map((header) => (
            <th key={header}>{header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {row.map((cell, cellIndex) => (
              <td key={cellIndex}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function MembersPanel({ members, onAddMember }: { members: Member[]; onAddMember: (member: Omit<Member, 'id'>) => void }) {
  const [filter, setFilter] = useState<Status | 'All'>('All');
  const [name, setName] = useState('');

  const filtered = filter === 'All' ? members : members.filter((member) => member.status === filter);

  function submitMember(event: React.FormEvent) {
    event.preventDefault();
    if (!name.trim()) return;
    onAddMember({
      name: name.trim(),
      initials: initialsFor(name),
      plan: 'Basic',
      checkins: 0,
      expiry: 'Dec 2026',
      status: 'Pending',
    });
    setName('');
  }

  return (
    <section className="panel">
      <div className="surface">
        <div className="toolbar">
          <div className="segmented">
            {(['All', 'Active', 'Expiring', 'Inactive'] as const).map((item) => (
              <button className={filter === item ? 'selected' : ''} key={item} onClick={() => setFilter(item)} type="button">
                {item}
              </button>
            ))}
          </div>
          <form className="inline-form" onSubmit={submitMember}>
            <input aria-label="New member name" onChange={(event) => setName(event.target.value)} placeholder="New member" value={name} />
            <button type="submit">Add</button>
          </form>
        </div>
        <DataTable
          headers={['Member', 'Plan', 'Check-ins', 'Expiry', 'Status']}
          rows={filtered.map((member, index) => [
            <span className="person" key="member">
              <Avatar member={member} index={index} />
              {member.name}
            </span>,
            member.plan,
            member.checkins,
            member.expiry,
            <Badge key="status" label={member.status} />,
          ])}
        />
        <p className="table-note">
          Showing {filtered.length} of {members.length} members
        </p>
      </div>
    </section>
  );
}

function classStatus(booked: number, capacity: number) {
  const pct = booked / capacity;
  if (pct >= 1) return { label: 'Full', className: 'danger' };
  if (pct >= 0.85) return { label: 'Almost full', className: 'warning' };
  return { label: 'Open', className: 'success' };
}

function ClassesPanel({ classes }: { classes: GymClass[] }) {
  return (
    <section className="panel">
      <div className="surface">
        <div className="section-title">
          <h2>All classes</h2>
          <span className="badge badge-green">{classes.length} sessions</span>
        </div>
        <div className="classes-grid">
          {classes.map((gymClass) => {
            const pct = Math.round((gymClass.booked / gymClass.capacity) * 100);
            const status = classStatus(gymClass.booked, gymClass.capacity);
            return (
              <article className="class-card" key={gymClass.id}>
                <div className="class-head">
                  <h3>{gymClass.name}</h3>
                  <span className={`status-chip ${status.className}`}>{status.label}</span>
                </div>
                <p>{gymClass.trainer}</p>
                <p>
                  {gymClass.time} · {gymClass.room}
                </p>
                <div className="capacity">
                  <span>Capacity</span>
                  <strong>
                    {gymClass.booked}/{gymClass.capacity}
                  </strong>
                </div>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${pct}%` }} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [state, setState] = useState<ApiState>(fallbackState);
  const [online, setOnline] = useState(false);

  useEffect(() => {
    Promise.all([
      getJson<Dashboard>('/api/dashboard'),
      getJson<Member[]>('/api/members'),
      getJson<GymClass[]>('/api/classes'),
    ])
      .then(([dashboard, members, classes]) => {
        setState({ dashboard, members, classes });
        setOnline(true);
      })
      .catch(() => setOnline(false));
  }, []);

  async function addMember(member: Omit<Member, 'id'>) {
    if (!online) {
      setState((current) => ({ ...current, members: [...current.members, { ...member, id: Date.now() }] }));
      return;
    }

    const created = await fetch(`${apiBase}/api/members`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(member),
    }).then((response) => response.json() as Promise<Member>);

    setState((current) => ({ ...current, members: [...current.members, created] }));
  }

  const title = useMemo(() => navItems.find((item) => item.id === activeTab)?.label ?? 'Dashboard', [activeTab]);
  const dashboard = state.dashboard ?? fallbackState.dashboard!;

  return (
    <div className="app-shell">
      <Sidebar active={activeTab} onSelect={setActiveTab} />
      <div className="workspace">
        <Topbar online={online} title={title} />
        <main>
          {activeTab === 'dashboard' ? <DashboardPanel classes={state.classes} dashboard={dashboard} members={state.members} /> : null}
          {activeTab === 'members' ? <MembersPanel members={state.members} onAddMember={addMember} /> : null}
          {activeTab === 'classes' ? <ClassesPanel classes={state.classes} /> : null}
        </main>
      </div>
    </div>
  );
}
