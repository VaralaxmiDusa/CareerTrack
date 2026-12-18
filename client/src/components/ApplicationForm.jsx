import { useEffect, useState } from "react";
import { X } from "lucide-react";

const emptyForm = {
  company: "", role: "", status: "Applied", location: "",
  jobType: "Full-time", package: "",
  appliedDate: new Date().toISOString().slice(0, 10), notes: ""
};

export default function ApplicationForm({ initialData, onClose, onSave, saving }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (initialData) {
      setForm({
        ...emptyForm,
        ...initialData,
        appliedDate: initialData.appliedDate
          ? new Date(initialData.appliedDate).toISOString().slice(0, 10)
          : emptyForm.appliedDate
      });
    } else {
      setForm(emptyForm);
    }
  }, [initialData]);

  function update(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function submit(event) {
    event.preventDefault();
    onSave(form);
  }

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form className="modal" onSubmit={submit}>
        <div className="modal-heading">
          <div>
            <p className="eyebrow">APPLICATION DETAILS</p>
            <h2>{initialData ? "Edit application" : "Add application"}</h2>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close">
            <X size={19} />
          </button>
        </div>

        <div className="form-grid">
          <label>Company name *
            <input name="company" value={form.company} onChange={update} placeholder="e.g. Frigga Cloud" required maxLength="100" />
          </label>
          <label>Job role *
            <input name="role" value={form.role} onChange={update} placeholder="e.g. Software Developer Intern" required maxLength="100" />
          </label>
          <label>Status
            <select name="status" value={form.status} onChange={update}>
              {["Applied", "Interview", "Assessment", "Selected", "Rejected"].map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          <label>Job type
            <select name="jobType" value={form.jobType} onChange={update}>
              {["Full-time", "Internship", "Part-time", "Contract"].map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          <label>Location
            <input name="location" value={form.location} onChange={update} placeholder="e.g. Hyderabad" maxLength="100" />
          </label>
          <label>Package / stipend
            <input name="package" value={form.package} onChange={update} placeholder="e.g. 6 LPA / ₹25,000" maxLength="60" />
          </label>
          <label>Applied date
            <input type="date" name="appliedDate" value={form.appliedDate} onChange={update} />
          </label>
          <label className="full-width">Notes
            <textarea name="notes" value={form.notes} onChange={update} placeholder="Interview details, follow-up reminders..." rows="3" maxLength="1000" />
          </label>
        </div>

        <div className="modal-actions">
          <button type="button" className="button button-light" onClick={onClose}>Cancel</button>
          <button className="button button-primary" disabled={saving}>
            {saving ? "Saving..." : initialData ? "Save changes" : "Add application"}
          </button>
        </div>
      </form>
    </div>
  );
}
