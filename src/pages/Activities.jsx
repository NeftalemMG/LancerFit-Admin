import { useEffect, useState } from "react";
import {
  listActivityAreas,
  listExplorationBonuses,
  listOtherActivities,
  addArea,
  removeArea,
  addActivityToArea,
  removeActivity,
  promoteOtherActivity,
} from "../api/client";
import { POINTS_PER_MINUTE } from "../data/activities";
import { useToast } from "../components/Toast";
import ConfirmDialog from "../components/ConfirmDialog";
import Icon from "../components/Icon";

// Activity catalog, organised as Sandra described: facility areas, each holding
// the specific activities students can log under it. Scoring is uniform at
// 1 point per minute, so there is no per-activity points field. The catalog is
// what the app advertises; the admin side does not track individual logs.

export default function Activities() {
  const toast = useToast();
  const [areas, setAreas] = useState(null);
  const [bonuses, setBonuses] = useState([]);
  const [others, setOthers] = useState([]);
  const [confirm, setConfirm] = useState(null); // { kind, ...payload }
  const [newArea, setNewArea] = useState("");
  const [drafts, setDrafts] = useState({}); // areaId -> in-progress activity name
  const [promoteFor, setPromoteFor] = useState(null); // other activity being promoted

  async function load() {
    try {
      const [a, b, o] = await Promise.all([
        listActivityAreas(),
        listExplorationBonuses(),
        listOtherActivities(),
      ]);
      setAreas(a);
      setBonuses(b);
      setOthers(o);
    } catch (err) {
      toast.error(err.message || "Could not load the activity catalog.");
      setAreas([]);
    }
  }

  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function handleAddArea(e) {
    e.preventDefault();
    try {
      await addArea(newArea);
      setNewArea("");
      toast.success("Area added to the catalog.");
      load();
    } catch (err) {
      toast.error(err.message || "The area could not be added.");
    }
  }

  async function handleAddActivity(areaId) {
    const name = (drafts[areaId] || "").trim();
    if (!name) return;
    try {
      await addActivityToArea(areaId, name);
      setDrafts((d) => ({ ...d, [areaId]: "" }));
      toast.success(`"${name}" added.`);
      load();
    } catch (err) {
      toast.error(err.message || "The activity could not be added.");
    }
  }

  async function runConfirm() {
    const c = confirm;
    setConfirm(null);
    try {
      if (c.kind === "area") {
        await removeArea(c.areaId);
        toast.success(`"${c.name}" and its activities were removed.`);
      } else {
        await removeActivity(c.areaId, c.activityId);
        toast.success(`"${c.name}" was removed.`);
      }
      load();
    } catch (err) {
      toast.error(err.message || "That item could not be removed.");
    }
  }

  async function handlePromote(areaId) {
    const o = promoteFor;
    setPromoteFor(null);
    try {
      await promoteOtherActivity(o.id, areaId);
      toast.success(`"${o.name}" is now in the catalog.`, "Promoted");
      load();
    } catch (err) {
      toast.error(err.message || "That entry could not be promoted.");
    }
  }

  return (
    <>
      <div className="page-head">
        <div className="titles">
          <span className="eyebrow">What students can log</span>
          <div className="title-row">
            <span className="trident-rule"><span /><span /><span /></span>
            <h1 className="page-title">Activities</h1>
          </div>
        </div>
        <div className="scoring-chip">
          <span className="mono">{POINTS_PER_MINUTE}</span> point per minute, every activity
        </div>
      </div>

      <div className="card notice-card" style={{ marginBottom: 26 }}>
        <Icon name="warning" style={{ color: "var(--gold-deep)", flexShrink: 0, marginTop: 2 }} />
        <div style={{ fontSize: 13, color: "var(--slate)" }}>
          Areas group what the facility offers. Removing an area or an activity
          changes what students can log in the app right away. Past logged
          minutes keep their points. Deletions ask you to type the name first.
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: "minmax(0, 1.7fr) minmax(0, 1fr)", alignItems: "start" }}>
        <div style={{ display: "grid", gap: 20 }}>
          {areas === null ? (
            <div className="card card-pad">
              <div className="skeleton" style={{ marginBottom: 12 }} />
              <div className="skeleton" style={{ width: "70%" }} />
            </div>
          ) : areas.length === 0 ? (
            <div className="card"><div className="empty"><b>No areas yet</b>Add a facility area to begin.</div></div>
          ) : (
            areas.map((area) => (
              <div className="card area-card" key={area.id}>
                <div className="card-head">
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <h3>{area.name}</h3>
                    <span className="pill pill-navy">{area.activities.length}</span>
                  </div>
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => setConfirm({ kind: "area", areaId: area.id, name: area.name })}
                    aria-label={`Remove ${area.name}`}
                  >
                    <Icon name="trash" size={14} /> Remove area
                  </button>
                </div>

                <div className="chip-field">
                  {area.activities.map((act) => (
                    <span className="activity-chip" key={act.id}>
                      {act.name}
                      <button
                        onClick={() => setConfirm({ kind: "activity", areaId: area.id, activityId: act.id, name: act.name })}
                        aria-label={`Remove ${act.name}`}
                      >
                        <Icon name="x" size={11} />
                      </button>
                    </span>
                  ))}
                  {area.activities.length === 0 && (
                    <span style={{ fontSize: 13, color: "var(--slate)" }}>No activities in this area yet.</span>
                  )}
                </div>

                <div className="chip-add">
                  <input
                    value={drafts[area.id] || ""}
                    onChange={(e) => setDrafts((d) => ({ ...d, [area.id]: e.target.value }))}
                    onKeyDown={(e) => e.key === "Enter" && handleAddActivity(area.id)}
                    placeholder={`Add an activity to ${area.name}`}
                  />
                  <button className="btn btn-navy btn-sm" onClick={() => handleAddActivity(area.id)}>
                    <Icon name="plus" size={14} /> Add
                  </button>
                </div>
              </div>
            ))
          )}

          <form className="card card-pad add-area-form" onSubmit={handleAddArea}>
            <span className="eyebrow">Add a facility area</span>
            <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
              <input
                value={newArea}
                onChange={(e) => setNewArea(e.target.value)}
                placeholder="Climbing Wall"
                style={{ flex: 1, border: "1px solid var(--line-strong)", borderRadius: 8, padding: "10px 12px" }}
              />
              <button type="submit" className="btn btn-gold">
                <Icon name="plus" size={15} /> Add area
              </button>
            </div>
          </form>
        </div>

        <div style={{ display: "grid", gap: 20 }}>
          <div className="card">
            <div className="card-head"><h3>Exploration bonuses</h3></div>
            <div style={{ padding: "12px 24px 4px", fontSize: 13, color: "var(--slate)" }}>
              Awarded on top of minute points to reward using more of the building.
            </div>
            {bonuses.map((b) => (
              <div className="quest-row" key={b.id}>
                <div className="q-title">{b.label}</div>
                <span className="q-xp">+{b.points}</span>
              </div>
            ))}
          </div>

          <div className="card">
            <div className="card-head"><h3>Logged as Other</h3></div>
            <div style={{ padding: "12px 24px 4px", fontSize: 13, color: "var(--slate)" }}>
              Students can log activities outside the catalog so nothing
              discourages them. Promote frequent ones into an area.
            </div>
            {others.length === 0 ? (
              <div className="empty">Nothing logged outside the catalog yet.</div>
            ) : (
              others.map((o) => (
                <div className="quest-row" key={o.id}>
                  <div className="q-title">
                    {o.name}
                    <div style={{ fontSize: 12, color: "var(--slate)" }}>
                      {o.timesLogged} logs, last {o.lastLogged}
                    </div>
                  </div>
                  <button className="btn btn-ghost btn-sm" onClick={() => setPromoteFor(o)}>
                    <Icon name="arrowUp" size={14} /> Promote
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={!!confirm}
        danger
        title={confirm?.kind === "area" ? "Remove area" : "Remove activity"}
        message={
          confirm?.kind === "area"
            ? `"${confirm?.name}" and every activity inside it will disappear from students' logging options.`
            : `"${confirm?.name}" will disappear from students' logging options.`
        }
        typeToConfirm={confirm?.name || null}
        confirmLabel={confirm?.kind === "area" ? "Remove area" : "Remove activity"}
        onConfirm={runConfirm}
        onCancel={() => setConfirm(null)}
      />

      <PromoteDialog
        open={!!promoteFor}
        activity={promoteFor}
        areas={areas || []}
        onConfirm={handlePromote}
        onCancel={() => setPromoteFor(null)}
      />
    </>
  );
}

function PromoteDialog({ open, activity, areas, onConfirm, onCancel }) {
  const [areaId, setAreaId] = useState("");
  useEffect(() => { if (open && areas[0]) setAreaId(areas[0].id); }, [open, areas]);
  if (!open) return null;
  return (
    <div className="modal-overlay" onMouseDown={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="modal" role="dialog" aria-modal="true">
        <h3>Promote to catalog</h3>
        <p>Add "{activity?.name}" to a facility area so students can log it directly.</p>
        <div className="field" style={{ marginTop: 16 }}>
          <span>Area</span>
          <select value={areaId} onChange={(e) => setAreaId(e.target.value)}>
            {areas.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
          </select>
        </div>
        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={onCancel}>Cancel</button>
          <button className="btn btn-navy" onClick={() => onConfirm(areaId)}>Add to area</button>
        </div>
      </div>
    </div>
  );
}
