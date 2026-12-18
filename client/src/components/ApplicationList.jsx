import { Building2, CalendarDays, MapPin, Pencil, Trash2 } from "lucide-react";

export default function ApplicationList({ applications, onEdit, onDelete, loading }) {
  if (loading) return <div className="empty-state">Loading applications...</div>;
  if (!applications.length) {
    return <div className="empty-state"><div className="empty-icon"><Building2 /></div><h3>No applications found</h3><p>Add your first application or adjust your search filters.</p></div>;
  }

  return (
    <div className="application-list">
      {applications.map((app) => (
        <article className="application-card" key={app._id}>
          <div className="company-mark">{app.company?.slice(0, 1).toUpperCase()}</div>
          <div className="application-main">
            <div className="application-title-row">
              <div><h3>{app.role}</h3><p className="company-name">{app.company}</p></div>
              <span className={`status status-${app.status.toLowerCase()}`}>{app.status}</span>
            </div>
            <div className="application-meta">
              {app.location && <span><MapPin size={14} />{app.location}</span>}
              <span><CalendarDays size={14} />{new Date(app.appliedDate).toLocaleDateString()}</span>
              <span>{app.jobType}</span>
              {app.package && <span>{app.package}</span>}
            </div>
            {app.notes && <p className="application-notes">{app.notes}</p>}
          </div>
          <div className="card-actions">
            <button className="icon-button" onClick={() => onEdit(app)} aria-label={`Edit ${app.company}`}><Pencil size={16} /></button>
            <button className="icon-button danger-hover" onClick={() => onDelete(app)} aria-label={`Delete ${app.company}`}><Trash2 size={16} /></button>
          </div>
        </article>
      ))}
    </div>
  );
}
