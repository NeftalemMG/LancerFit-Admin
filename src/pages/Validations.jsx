import { useEffect, useState } from "react";
import {
  listPendingValidations,
  listValidationHistory,
  decideValidation,
} from "../api/client";
import { useToast } from "../components/Toast";
import Icon from "../components/Icon";
import StudentIdentity from "../components/StudentIdentity";

// Staff review queue for validated challenges. A submission only reaches the
// public leaderboard after approval here. Rejections require a short reason,
// which the student sees in the app.

export default function Validations({ admin, onQueueChange }) {
  const toast = useToast();
  const [pending, setPending] = useState(null);
  const [history, setHistory] = useState([]);
  const [rejecting, setRejecting] = useState(null); // submission being rejected
  const [reason, setReason] = useState("");
  const [busyId, setBusyId] = useState(null);

  async function load() {
    try {
      const [p, h] = await Promise.all([
        listPendingValidations(),
        listValidationHistory(),
      ]);
      setPending(p);
      setHistory(h);
      onQueueChange?.(p.length);
    } catch (err) {
      toast.error(err.message || "Could not load the validation queue.");
      setPending([]);
    }
  }

  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function decide(item, decision, why = "") {
    setBusyId(item.id);
    try {
      await decideValidation(item.id, decision, admin.name, why);
      toast.success(
        decision === "approved"
          ? `${item.student.name}'s ${item.claimed} ${item.unit} is now on the leaderboard.`
          : `${item.student.name}'s submission was rejected.`,
        decision === "approved" ? "Approved" : "Rejected"
      );
      setRejecting(null);
      setReason("");
      load();
    } catch (err) {
      toast.error(err.message || "That decision could not be saved.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <>
      <div className="page-head">
        <div className="titles">
          <span className="eyebrow">Staff review</span>
          <div className="title-row">
            <span className="trident-rule"><span /><span /><span /></span>
            <h1 className="page-title">Validations</h1>
          </div>
        </div>
        <button className="btn btn-ghost" onClick={load}>
          <Icon name="refresh" size={15} /> Refresh
        </button>
      </div>

      <div className="card" style={{ marginBottom: 26 }}>
        <div className="card-head">
          <h3>Pending submissions</h3>
          {pending && <span className="pill pill-gold">{pending.length} waiting</span>}
        </div>

        {pending === null ? (
          <div style={{ padding: 24, display: "grid", gap: 14 }}>
            <div className="skeleton" />
            <div className="skeleton" style={{ width: "75%" }} />
          </div>
        ) : pending.length === 0 ? (
          <div className="empty">
            <b>Queue is clear</b>
            New results logged by students for validated challenges appear here
            for review.
          </div>
        ) : (
          pending.map((item) => (
            <div className="val-row" key={item.id}>
              <div>
                <div className="val-claim">
                  {item.claimed} <span style={{ fontSize: 14, fontWeight: 400 }}>{item.unit}</span>
                </div>
                <div style={{ marginTop: 8 }}>
                  <StudentIdentity student={item.student} size={44} />
                </div>
                <div className="val-meta" style={{ marginTop: 8 }}>
                  {item.challengeTitle}. Logged {new Date(item.submittedAt).toLocaleString("en-CA")} at {item.location}.
                </div>
                {rejecting === item.id && (
                  <div style={{ marginTop: 10, display: "flex", gap: 8, flexWrap: "wrap" }}>
                    <input
                      style={{ flex: 1, minWidth: 220, border: "1px solid var(--line-strong)", borderRadius: 8, padding: "8px 10px" }}
                      placeholder="Reason shown to the student"
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      autoFocus
                    />
                    <button
                      className="btn btn-danger btn-sm"
                      disabled={busyId === item.id}
                      onClick={() => decide(item, "rejected", reason)}
                    >
                      Confirm rejection
                    </button>
                    <button className="btn btn-ghost btn-sm" onClick={() => { setRejecting(null); setReason(""); }}>
                      Cancel
                    </button>
                  </div>
                )}
              </div>
              {rejecting !== item.id && (
                <div className="val-actions">
                  <button
                    className="btn btn-approve btn-sm"
                    disabled={busyId === item.id}
                    onClick={() => decide(item, "approved")}
                  >
                    <Icon name="check" size={14} /> Approve
                  </button>
                  <button
                    className="btn btn-ghost btn-sm"
                    disabled={busyId === item.id}
                    onClick={() => setRejecting(item.id)}
                  >
                    <Icon name="x" size={13} /> Reject
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      <div className="card">
        <div className="card-head">
          <h3>Decision history</h3>
        </div>
        {history.length === 0 ? (
          <div className="empty">No decisions recorded yet.</div>
        ) : (
          <div className="table-wrap">
            <table className="data">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Challenge</th>
                  <th>Result</th>
                  <th>Decision</th>
                  <th>By</th>
                  <th>When</th>
                </tr>
              </thead>
              <tbody>
                {history.map((h) => (
                  <tr key={h.id}>
                    <td><StudentIdentity student={h.student} size={34} showFaculty={false} /></td>
                    <td>{h.challengeTitle}</td>
                    <td className="num">{h.claimed} {h.unit}</td>
                    <td>
                      <span className={`pill ${h.status === "approved" ? "pill-active" : "pill-red"}`}>
                        {h.status}
                      </span>
                      {h.reason && (
                        <div style={{ fontSize: 12, color: "var(--slate)", marginTop: 4 }}>{h.reason}</div>
                      )}
                    </td>
                    <td>{h.decidedBy}</td>
                    <td style={{ whiteSpace: "nowrap", color: "var(--slate)", fontSize: 13 }}>
                      {new Date(h.decidedAt).toLocaleDateString("en-CA")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
