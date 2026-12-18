import { useCallback, useEffect, useMemo, useState } from "react";
import { BriefcaseBusiness, Plus, Search, SlidersHorizontal, TrendingUp, Send, CalendarCheck, Trophy, RefreshCw } from "lucide-react";
import ApplicationForm from "./components/ApplicationForm.jsx";
import ApplicationList from "./components/ApplicationList.jsx";
import { createApplication, fetchApplications, removeApplication, updateApplication } from "./services/api.js";

const statuses = ["All statuses", "Applied", "Interview", "Assessment", "Selected", "Rejected"];

export default function App() {
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All statuses");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadApplications = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchApplications();
      setApplications(data);
    } catch (err) {
      setError(err.response?.data?.message || "Could not connect to the API. Check that the backend and MongoDB are running.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadApplications(); }, [loadApplications]);

  const filtered = useMemo(() => applications.filter((app) => {
    const matchesSearch = `${app.company} ${app.role}`.toLowerCase().includes(search.toLowerCase());
    return matchesSearch && (status === "All statuses" || app.status === status);
  }), [applications, search, status]);

  const stats = useMemo(() => ({
    total: applications.length,
    applied: applications.filter((a) => a.status === "Applied").length,
    interviews: applications.filter((a) => a.status === "Interview" || a.status === "Assessment").length,
    selected: applications.filter((a) => a.status === "Selected").length
  }), [applications]);

  function openCreate() { setEditing(null); setShowForm(true); }
  function openEdit(app) { setEditing(app); setShowForm(true); }

  async function saveApplication(payload) {
    setSaving(true);
    setError("");
    try {
      if (editing) {
        await updateApplication(editing._id, payload);
        setNotice("Application updated successfully.");
      } else {
        await createApplication(payload);
        setNotice("Application added successfully.");
      }
      setShowForm(false);
      setEditing(null);
      await loadApplications();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save application.");
    } finally {
      setSaving(false);
    }
  }

  async function deleteApplication(app) {
    if (!window.confirm(`Delete the application for ${app.company}?`)) return;
    try {
      await removeApplication(app._id);
      setNotice("Application deleted.");
      await loadApplications();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete application.");
    }
  }

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(""), 3000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#"><span className="brand-icon"><BriefcaseBusiness size={20} /></span><span>career<span className="brand-accent">track</span></span></a>
        <div className="sidebar-label">WORKSPACE</div>
        <div className="nav-item active"><span className="nav-dot" />Overview</div>
        <div className="sidebar-tip"><div className="tip-icon"><TrendingUp size={18} /></div><strong>Keep moving forward.</strong><p>Every application is a step closer to your next opportunity.</p></div>
        <div className="sidebar-footer"><div className="avatar">CT</div><div><strong>My workspace</strong><small>Personal tracker</small></div></div>
      </aside>

      <main className="main-content">
        <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> Overview</div><div className="topbar-right"><span className="today-label">{new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" })}</span><div className="avatar small-avatar">CT</div></div></header>
        <section className="page-heading"><div><p className="eyebrow">YOUR CAREER, ORGANIZED</p><h1>Application overview</h1><p className="subtitle">Keep track of every opportunity, all in one place.</p></div><button className="button button-primary" onClick={openCreate}><Plus size={17} />Add application</button></section>

        {error && <div className="alert alert-error"><span>{error}</span><button onClick={() => setError("")}>Dismiss</button></div>}
        {notice && <div className="alert alert-success">{notice}</div>}

        <section className="stats-grid">
          <StatCard title="Total applications" value={stats.total} icon={<BriefcaseBusiness />} tone="blue" caption="All opportunities tracked" />
          <StatCard title="Awaiting response" value={stats.applied} icon={<Send />} tone="violet" caption="Applications submitted" />
          <StatCard title="In progress" value={stats.interviews} icon={<CalendarCheck />} tone="amber" caption="Interviews & assessments" />
          <StatCard title="Offers received" value={stats.selected} icon={<Trophy />} tone="green" caption="Successful outcomes" />
        </section>

        <section className="list-section">
          <div className="section-heading"><div><h2>Your applications</h2><p>{filtered.length} {filtered.length === 1 ? "opportunity" : "opportunities"} shown</p></div><button className="icon-button refresh-button" onClick={loadApplications} aria-label="Refresh applications"><RefreshCw size={17} /></button></div>
          <div className="toolbar">
            <div className="search-box"><Search size={17} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search company or role..." /></div>
            <div className="filter-box"><SlidersHorizontal size={16} /><select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status">{statuses.map((s) => <option key={s}>{s}</option>)}</select></div>
          </div>
          <ApplicationList applications={filtered} onEdit={openEdit} onDelete={deleteApplication} loading={loading} />
        </section>
        <footer className="page-footer">CareerTrack <span>·</span> Built to keep your career journey on track.</footer>
      </main>

      {showForm && <ApplicationForm initialData={editing} onClose={() => { setShowForm(false); setEditing(null); }} onSave={saveApplication} saving={saving} />}
    </div>
  );
}

function StatCard({ title, value, icon, tone, caption }) {
  return <article className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><p>{title}</p><strong>{value}</strong><small>{caption}</small></article>;
}
