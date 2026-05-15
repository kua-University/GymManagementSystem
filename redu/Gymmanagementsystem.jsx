import { useState } from "react";

// ─── Data ───────────────────────────────────────────────────────────────────

const MEMBERS = [
  { id: 1, name: "Sara Kim",    initials: "SK", plan: "Premium", checkins: 22, expiry: "Jan 2026", status: "Active" },
  { id: 2, name: "James Melo",  initials: "JM", plan: "Basic",   checkins: 8,  expiry: "Jun 2025", status: "Active" },
  { id: 3, name: "Rita Patel",  initials: "RP", plan: "Premium", checkins: 0,  expiry: "May 2025", status: "Pending" },
  { id: 4, name: "Tom Nguyen",  initials: "TN", plan: "Basic",   checkins: 15, expiry: "May 2025", status: "Expiring" },
  { id: 5, name: "Layla Wong",  initials: "LW", plan: "Premium", checkins: 31, expiry: "Mar 2026", status: "Active" },
  { id: 6, name: "Alex Chen",   initials: "AC", plan: "Basic",   checkins: 5,  expiry: "Feb 2025", status: "Inactive" },
];

const CLASSES = [
  { id: 1, name: "Morning Yoga",   trainer: "Emma Reid",    capacity: 20, booked: 16, time: "7:00 AM", room: "Studio A" },
  { id: 2, name: "Power HIIT",     trainer: "Dan Park",     capacity: 15, booked: 13, time: "9:00 AM", room: "Main Floor" },
  { id: 3, name: "Indoor Cycling", trainer: "Zoe Lim",      capacity: 25, booked: 25, time: "11:00 AM", room: "Spin Room" },
  { id: 4, name: "Pilates Core",   trainer: "Nadia Brooks", capacity: 12, booked: 7,  time: "9:00 AM", room: "Studio B" },
  { id: 5, name: "Boxing Basics",  trainer: "Marcus Hall",  capacity: 10, booked: 5,  time: "6:00 PM", room: "Boxing Bay" },
  { id: 6, name: "Evening Stretch",trainer: "Emma Reid",    capacity: 20, booked: 11, time: "7:00 PM", room: "Studio A" },
];

const ATTENDANCE = [
  { label: "Yoga",    pct: 91, color: "#1D9E75" },
  { label: "HIIT",    pct: 84, color: "#185FA5" },
  { label: "Cycling", pct: 76, color: "#1D9E75" },
  { label: "Pilates", pct: 63, color: "#534AB7" },
  { label: "Boxing",  pct: 55, color: "#D85A30" },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

const STATUS_STYLES = {
  Active:   { bg: "#E1F5EE", color: "#0F6E56" },
  Pending:  { bg: "#FAEEDA", color: "#854F0B" },
  Expiring: { bg: "#FCEBEB", color: "#A32D2D" },
  Inactive: { bg: "#F1EFE8", color: "#5F5E5A" },
};

const AVATAR_COLORS = [
  { bg: "#9FE1CB", color: "#0F6E56" },
  { bg: "#B5D4F4", color: "#185FA5" },
  { bg: "#F5C4B3", color: "#993C1D" },
  { bg: "#CECBF6", color: "#3C3489" },
  { bg: "#9FE1CB", color: "#0F6E56" },
  { bg: "#B5D4F4", color: "#185FA5" },
];

function Badge({ label }) {
  const s = STATUS_STYLES[label] || STATUS_STYLES["Active"];
  return (
    <span style={{
      fontSize: 11, padding: "3px 8px", borderRadius: 20,
      background: s.bg, color: s.color, fontWeight: 500,
    }}>
      {label}
    </span>
  );
}

function Avatar({ initials, index, size = 28 }) {
  const c = AVATAR_COLORS[index % AVATAR_COLORS.length];
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%",
      background: c.bg, color: c.color,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.38, fontWeight: 500, flexShrink: 0,
    }}>
      {initials}
    </div>
  );
}

function classStatus(booked, capacity) {
  const pct = booked / capacity;
  if (pct >= 1)    return { label: "Full",        bg: "#FCEBEB", color: "#A32D2D" };
  if (pct >= 0.85) return { label: "Almost full", bg: "#FAEEDA", color: "#854F0B" };
  return               { label: "Open",        bg: "#E1F5EE", color: "#0F6E56" };
}

// ─── Sidebar ─────────────────────────────────────────────────────────────────

const NAV = [
  { id: "dashboard", icon: "📊", label: "Dashboard" },
  { id: "members",   icon: "👥", label: "Members" },
  { id: "classes",   icon: "🗓", label: "Classes" },
];

function Sidebar({ active, onSelect }) {
  return (
    <aside style={{
      width: 200, flexShrink: 0,
      background: "#fff", borderRight: "0.5px solid #e5e5e5",
      display: "flex", flexDirection: "column", padding: "16px 0",
    }}>
      {/* Logo */}
      <div style={{
        padding: "0 16px 16px", marginBottom: 12,
        borderBottom: "0.5px solid #e5e5e5",
        display: "flex", alignItems: "center", gap: 8,
      }}>
        <div style={{
          width: 30, height: 30, borderRadius: 7,
          background: "#1D9E75", display: "flex",
          alignItems: "center", justifyContent: "center", fontSize: 16,
        }}>💪</div>
        <span style={{ fontSize: 15, fontWeight: 600, color: "#111" }}>FlexCore</span>
      </div>

      {/* Nav items */}
      <nav>
        {NAV.map(({ id, icon, label }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              onClick={() => onSelect(id)}
              style={{
                display: "flex", alignItems: "center", gap: 10,
                width: "100%", padding: "9px 16px",
                background: isActive ? "#E1F5EE" : "transparent",
                border: "none", borderLeft: `2px solid ${isActive ? "#1D9E75" : "transparent"}`,
                color: isActive ? "#0F6E56" : "#555",
                fontSize: 13, fontWeight: isActive ? 600 : 400,
                cursor: "pointer", textAlign: "left",
              }}
            >
              <span style={{ fontSize: 15 }}>{icon}</span>
              {label}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div style={{
        marginTop: "auto", padding: "12px 16px",
        borderTop: "0.5px solid #e5e5e5",
        fontSize: 12, color: "#888",
      }}>
        v1.0.0 · React + Node.js
      </div>
    </aside>
  );
}

// ─── Topbar ───────────────────────────────────────────────────────────────────

function Topbar({ title }) {
  return (
    <div style={{
      height: 52, flexShrink: 0,
      background: "#fff", borderBottom: "0.5px solid #e5e5e5",
      display: "flex", alignItems: "center",
      padding: "0 20px", justifyContent: "space-between",
    }}>
      <span style={{ fontSize: 15, fontWeight: 600, color: "#111" }}>{title}</span>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 8,
          background: "#f5f5f3", border: "0.5px solid #e5e5e5",
          borderRadius: 8, padding: "6px 10px",
          fontSize: 13, color: "#888",
        }}>
          🔍 Search…
        </div>
        <div style={{
          width: 30, height: 30, borderRadius: "50%",
          background: "#9FE1CB", color: "#0F6E56",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 12, fontWeight: 600,
        }}>AM</div>
      </div>
    </div>
  );
}

// ─── Dashboard Panel ──────────────────────────────────────────────────────────

function MetricCard({ label, value, delta, deltaUp }) {
  return (
    <div style={{
      background: "#f5f5f3", borderRadius: 8, padding: 14,
    }}>
      <div style={{ fontSize: 12, color: "#777", marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 600, color: "#111" }}>{value}</div>
      {delta && (
        <div style={{ fontSize: 11, marginTop: 2, color: deltaUp ? "#0F6E56" : "#A32D2D" }}>
          {deltaUp ? "↑" : "↓"} {delta}
        </div>
      )}
    </div>
  );
}

function AttendanceBar({ label, pct, color }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
      <span style={{ fontSize: 12, color: "#777", width: 60, flexShrink: 0 }}>{label}</span>
      <div style={{ flex: 1, height: 6, background: "#ece9e0", borderRadius: 3, overflow: "hidden" }}>
        <div style={{ width: `${pct}%`, height: "100%", borderRadius: 3, background: color }} />
      </div>
      <span style={{ fontSize: 11, color: "#888", width: 28, textAlign: "right" }}>{pct}%</span>
    </div>
  );
}

function DashboardPanel() {
  return (
    <div style={{ padding: 20 }}>
      {/* Metrics */}
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(4,1fr)",
        gap: 12, marginBottom: 20,
      }}>
        <MetricCard label="Active members"  value="1,248"   delta="+34 this month"  deltaUp />
        <MetricCard label="Today's check-ins" value="87"    delta="+12 vs yesterday" deltaUp />
        <MetricCard label="Classes today"   value="9"       delta="3 upcoming" />
        <MetricCard label="Monthly revenue" value="$18,420" delta="+8.2%"            deltaUp />
      </div>

      {/* Two-column row */}
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 16 }}>

        {/* Recent members table */}
        <div style={{
          background: "#fff", border: "0.5px solid #e5e5e5",
          borderRadius: 12, padding: 16,
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: "#111" }}>Recent members</span>
            <span style={{
              fontSize: 11, padding: "3px 8px", borderRadius: 20,
              background: "#E1F5EE", color: "#0F6E56", fontWeight: 500,
            }}>This week</span>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr>
                {["Name", "Plan", "Joined", "Status"].map(h => (
                  <th key={h} style={{
                    textAlign: "left", fontWeight: 500, color: "#888",
                    paddingBottom: 8, borderBottom: "0.5px solid #e5e5e5",
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MEMBERS.slice(0, 4).map((m, i) => (
                <tr key={m.id}>
                  <td style={{ padding: "8px 0", borderBottom: "0.5px solid #f0f0ef", color: "#111" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <Avatar initials={m.initials} index={i} size={24} />
                      {m.name}
                    </div>
                  </td>
                  <td style={{ padding: "8px 0", borderBottom: "0.5px solid #f0f0ef", color: "#555" }}>{m.plan}</td>
                  <td style={{ padding: "8px 0", borderBottom: "0.5px solid #f0f0ef", color: "#555" }}>May {4 - i}</td>
                  <td style={{ padding: "8px 0", borderBottom: "0.5px solid #f0f0ef" }}><Badge label={m.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Attendance bars */}
        <div style={{
          background: "#fff", border: "0.5px solid #e5e5e5",
          borderRadius: 12, padding: 16,
        }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#111", marginBottom: 14 }}>
            Attendance by class
          </div>
          {ATTENDANCE.map(a => (
            <AttendanceBar key={a.label} {...a} />
          ))}

          <div style={{ marginTop: 20, paddingTop: 16, borderTop: "0.5px solid #e5e5e5" }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#111", marginBottom: 10 }}>
              Upcoming classes
            </div>
            {CLASSES.slice(0, 2).map(c => {
              const spots = c.capacity - c.booked;
              return (
                <div key={c.id} style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  padding: "9px 0", borderBottom: "0.5px solid #f0f0ef",
                }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 500, color: "#111" }}>{c.name}</div>
                    <div style={{ fontSize: 11, color: "#888", marginTop: 2 }}>
                      {c.time} · {c.room} · {c.trainer}
                    </div>
                  </div>
                  <div style={{ textAlign: "right", fontSize: 12 }}>
                    <span style={{ fontWeight: 600, color: spots <= 2 ? "#854F0B" : "#0F6E56" }}>{spots}</span>
                    <span style={{ color: "#888", fontSize: 11 }}> left</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Members Panel ────────────────────────────────────────────────────────────

function MembersPanel() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Active", "Expiring", "Inactive"];

  const filtered = filter === "All"
    ? MEMBERS
    : MEMBERS.filter(m => m.status === filter);

  return (
    <div style={{ padding: 20 }}>
      <div style={{
        background: "#fff", border: "0.5px solid #e5e5e5",
        borderRadius: 12, padding: 16,
      }}>
        {/* Toolbar */}
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
          <div style={{ display: "flex", gap: 8 }}>
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  fontSize: 12, padding: "5px 12px",
                  borderRadius: 8, cursor: "pointer",
                  border: `0.5px solid ${filter === f ? "#1D9E75" : "#e5e5e5"}`,
                  background: filter === f ? "#1D9E75" : "transparent",
                  color: filter === f ? "#fff" : "#555",
                  fontWeight: filter === f ? 500 : 400,
                }}
              >
                {f}
              </button>
            ))}
          </div>
          <button style={{
            fontSize: 12, padding: "5px 12px",
            borderRadius: 8, border: "0.5px solid #1D9E75",
            background: "transparent", color: "#0F6E56",
            cursor: "pointer", display: "flex", alignItems: "center", gap: 4,
          }}>
            + Add member
          </button>
        </div>

        {/* Table */}
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
          <thead>
            <tr>
              {["Member", "Plan", "Check-ins", "Expiry", "Status"].map(h => (
                <th key={h} style={{
                  textAlign: "left", fontWeight: 500, color: "#888",
                  paddingBottom: 8, borderBottom: "0.5px solid #e5e5e5",
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((m, i) => (
              <tr key={m.id}>
                <td style={{ padding: "9px 0", borderBottom: "0.5px solid #f0f0ef", color: "#111" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <Avatar initials={m.initials} index={i} size={26} />
                    {m.name}
                  </div>
                </td>
                <td style={{ padding: "9px 0", borderBottom: "0.5px solid #f0f0ef", color: "#555" }}>{m.plan}</td>
                <td style={{ padding: "9px 0", borderBottom: "0.5px solid #f0f0ef", color: "#555" }}>{m.checkins}</td>
                <td style={{ padding: "9px 0", borderBottom: "0.5px solid #f0f0ef", color: "#555" }}>{m.expiry}</td>
                <td style={{ padding: "9px 0", borderBottom: "0.5px solid #f0f0ef" }}><Badge label={m.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{ marginTop: 12, fontSize: 12, color: "#aaa" }}>
          Showing {filtered.length} of {MEMBERS.length} members
        </div>
      </div>
    </div>
  );
}

// ─── Classes Panel ────────────────────────────────────────────────────────────

function ClassesPanel() {
  return (
    <div style={{ padding: 20 }}>
      <div style={{
        background: "#fff", border: "0.5px solid #e5e5e5",
        borderRadius: 12, padding: 16,
      }}>
        {/* Toolbar */}
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: "#111" }}>All classes</span>
          <button style={{
            fontSize: 12, padding: "5px 12px",
            borderRadius: 8, border: "0.5px solid #1D9E75",
            background: "transparent", color: "#0F6E56",
            cursor: "pointer", display: "flex", alignItems: "center", gap: 4,
          }}>
            + New class
          </button>
        </div>

        {/* Cards grid */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12,
        }}>
          {CLASSES.map(c => {
            const status = classStatus(c.booked, c.capacity);
            const pct = Math.round((c.booked / c.capacity) * 100);
            return (
              <div key={c.id} style={{
                background: "#f9f9f8", border: "0.5px solid #e5e5e5",
                borderRadius: 10, padding: 14,
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#111" }}>{c.name}</div>
                  <span style={{
                    fontSize: 11, padding: "2px 7px", borderRadius: 20,
                    background: status.bg, color: status.color, fontWeight: 500,
                  }}>{status.label}</span>
                </div>
                <div style={{ fontSize: 12, color: "#888", marginBottom: 2 }}>👤 {c.trainer}</div>
                <div style={{ fontSize: 12, color: "#888", marginBottom: 2 }}>🕐 {c.time}</div>
                <div style={{ fontSize: 12, color: "#888", marginBottom: 10 }}>📍 {c.room}</div>

                {/* Capacity bar */}
                <div style={{ marginTop: 8 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#888", marginBottom: 4 }}>
                    <span>Capacity</span>
                    <span style={{ fontWeight: 500, color: "#111" }}>{c.booked}/{c.capacity}</span>
                  </div>
                  <div style={{ height: 5, background: "#ece9e0", borderRadius: 3, overflow: "hidden" }}>
                    <div style={{
                      width: `${pct}%`, height: "100%", borderRadius: 3,
                      background: pct >= 100 ? "#A32D2D" : pct >= 85 ? "#BA7517" : "#1D9E75",
                    }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

const PANEL_TITLES = {
  dashboard: "Dashboard",
  members:   "Members",
  classes:   "Classes",
};

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div style={{
      display: "flex", height: "100vh",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      background: "#f5f5f3",
    }}>
      <Sidebar active={activeTab} onSelect={setActiveTab} />

      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <Topbar title={PANEL_TITLES[activeTab]} />

        <main style={{ flex: 1, overflowY: "auto" }}>
          {activeTab === "dashboard" && <DashboardPanel />}
          {activeTab === "members"   && <MembersPanel />}
          {activeTab === "classes"   && <ClassesPanel />}
        </main>
      </div>
    </div>
  );
}