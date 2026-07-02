import { useEffect, useState } from "react";
import { listAdmins, createAdmin, removeAdmin } from "../api/client";
import { APP_CONFIG } from "../data/config";
import { useToast } from "../components/Toast";
import ConfirmDialog from "../components/ConfirmDialog";
import Icon from "../components/Icon";

// Settings: manage admin accounts and review platform defaults. New admins
// must use a uwindsor.ca address, matching the staff verification rule in
// the requirements.

export default function Settings({ admin }) {
  const toast = useToast();
  const [admins, setAdmins] = useState(null);
  const [toRemove, setToRemove] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", role: "TLC Staff", password: "" });
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);

  async function load() {
    try {
      setAdmins(await listAdmins());
    } catch (err) {
      toast.error(err.message || "Could not load admin accounts.");
      setAdmins([]);
    }
  }

  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function handleCreate(e) {
    e.preventDefault();
    setFormError("");
    setBusy(true);
    try {
      const created = await createAdmin(form);
      toast.success(`${created.name} can now sign in to the console.`, "Admin created");
      setForm({ name: "", email: "", role: "TLC Staff", password: "" });
      load();
    } catch (err) {
      setFormError(err.message || "The account could not be created.");
    } finally {
      setBusy(false);
    }
  }

  async function confirmRemove() {
    const target = toRemove;
    setToRemove(null);
    try {
      await removeAdmin(target.id, admin.id);
      toast.success(`${target.name}'s access was revoked.`);
      load();
    } catch (err) {
      toast.error(err.message || "That account could not be removed.");
    }
  }

  return (
    <>
      <div className="page-head">
        <div className="titles">
          <span className="eyebrow">Console administration</span>
          <div className="title-row">
            <span className="trident-rule"><span /><span /><span /></span>
            <h1 className="page-title">Settings</h1>
          </div>
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: "minmax(0, 1.6fr) minmax(0, 1fr)", alignItems: "start" }}>
        <div style={{ display: "grid", gap: 20 }}>
          <div className="card">
            <div className="card-head">
              <h3>Admin accounts</h3>
              <span className="pill pill-navy">{admins?.length ?? 0} accounts</span>
            </div>
            {admins === null ? (
              <div style={{ padding: 24, display: "grid", gap: 12 }}>
                <div className="skeleton" />
                <div className="skeleton" style={{ width: "70%" }} />
              </div>
            ) : (
              <div className="table-wrap">
                <table className="data">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Since</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {admins.map((a) => (
                      <tr key={a.id}>
                        <td style={{ fontWeight: 600 }}>
                          {a.name}
                          {a.id === admin.id && (
                            <span className="pill pill-gold" style={{ marginLeft: 8 }}>You</span>
                          )}
                        </td>
                        <td style={{ color: "var(--slate)" }}>{a.email}</td>
                        <td><span className="pill pill-navy">{a.role}</span></td>
                        <td style={{ color: "var(--slate)", fontSize: 13, whiteSpace: "nowrap" }}>
                          {new Date(a.createdAt).toLocaleDateString("en-CA")}
                        </td>
                        <td style={{ textAlign: "right" }}>
                          {a.id !== admin.id && (
                            <button
                              className="btn btn-ghost btn-sm"
                              onClick={() => setToRemove(a)}
                              aria-label={`Revoke access for ${a.name}`}
                            >
                              <Icon name="trash" size={14} />
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="card card-pad">
            <span className="eyebrow">Create admin account</span>
            <form onSubmit={handleCreate} className="form-grid" style={{ marginTop: 14 }} noValidate>
              {formError && <div className="field-error" role="alert">{formError}</div>}
              <div className="grid grid-2">
                <div className="field">
                  <span>Full name</span>
                  <input
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Jordan Wells"
                  />
                </div>
                <div className="field">
                  <span>Email</span>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="jwells@uwindsor.ca"
                  />
                  <span className="hint">Must be a uwindsor.ca address.</span>
                </div>
              </div>
              <div className="grid grid-2">
                <div className="field">
                  <span>Role</span>
                  <select
                    value={form.role}
                    onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
                  >
                    <option>TLC Staff</option>
                    <option>Administrator</option>
                  </select>
                </div>
                <div className="field">
                  <span>Temporary password</span>
                  <input
                    type="password"
                    value={form.password}
                    onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                    placeholder="At least 8 characters"
                  />
                </div>
              </div>
              <div>
                <button type="submit" className="btn btn-navy" disabled={busy}>
                  <Icon name="plus" size={15} /> {busy ? "Creating" : "Create account"}
                </button>
              </div>
            </form>
          </div>
        </div>

        <div style={{ display: "grid", gap: 20 }}>
          <div className="card card-pad">
            <span className="eyebrow">Platform defaults</span>
            <div style={{ marginTop: 14, display: "grid", gap: 12, fontSize: 14 }}>
              <DefaultRow label="Activity scoring" value="1 point per minute, all activities" />
              <DefaultRow label="Podium points" value={`${APP_CONFIG.DEFAULT_PODIUM_POINTS.first} / ${APP_CONFIG.DEFAULT_PODIUM_POINTS.second} / ${APP_CONFIG.DEFAULT_PODIUM_POINTS.third} XP`} />
              <DefaultRow label="Daily quests shown" value={`${APP_CONFIG.DAILY_QUEST_COUNT} per day`} />
              <DefaultRow label="Leaderboard reset" value="Weekly" />
              <DefaultRow label="Visit all 4 areas in a day" value="100 bonus points" />
            </div>
            <p style={{ marginTop: 16, fontSize: 12, color: "var(--slate)" }}>
              Defaults live in src/data/config.js and move to the backend
              settings endpoint once it is hosted.
            </p>
          </div>

          <div className="card card-pad">
            <span className="eyebrow">Data and privacy</span>
            <p style={{ marginTop: 12, fontSize: 13, color: "var(--slate)" }}>
              Student data is handled under FIPPA. Deletion requests remove all
              activity history, XP, and leaderboard entries for the student and
              are actioned through the backend, not this console.
            </p>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={!!toRemove}
        danger
        title="Revoke admin access"
        message={
          toRemove
            ? `${toRemove.name} (${toRemove.email}) will no longer be able to sign in to the console.`
            : ""
        }
        confirmLabel="Revoke access"
        onConfirm={confirmRemove}
        onCancel={() => setToRemove(null)}
      />
    </>
  );
}

function DefaultRow({ label, value }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", gap: 12, borderBottom: "1px solid var(--line)", paddingBottom: 10 }}>
      <span style={{ color: "var(--slate)" }}>{label}</span>
      <span className="mono" style={{ fontSize: 13, fontWeight: 600, color: "var(--navy-800)", textAlign: "right" }}>{value}</span>
    </div>
  );
}
