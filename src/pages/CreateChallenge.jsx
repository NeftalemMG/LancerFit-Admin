import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createChallenge } from "../api/client";
import { CHALLENGE_TYPES } from "../data/challenges";
import { imagesForType } from "../data/challengeImages";
import { APP_CONFIG } from "../data/config";
import { seasonOf } from "../api/seasons";
import { useToast } from "../components/Toast";
import Icon from "../components/Icon";

// Challenge creation. Every challenge carries an image. The admin picks from
// type-matched suggestions, pastes a URL, or uploads a file. Podium points are
// pre-filled and editable. Publishing broadcasts a push notification to all
// users, confirmed in the success toast.

export default function CreateChallenge({ admin }) {
  const navigate = useNavigate();
  const toast = useToast();

  const [form, setForm] = useState({
    title: "",
    type: CHALLENGE_TYPES[0],
    goal: "",
    unit: "",
    description: "",
    startDate: "",
    endDate: "",
    requiresValidation: false,
    imageUrl: imagesForType(CHALLENGE_TYPES[0])[0],
    podium: { ...APP_CONFIG.DEFAULT_PODIUM_POINTS },
  });
  const [urlDraft, setUrlDraft] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const setPodium = (place) => (e) =>
    setForm((f) => ({ ...f, podium: { ...f.podium, [place]: e.target.value } }));

  function changeType(e) {
    const type = e.target.value;
    // Move the suggested image to match the new type unless the admin has
    // already pasted or uploaded a custom one.
    setForm((f) => {
      const wasSuggested = imagesForType(f.type).includes(f.imageUrl);
      return { ...f, type, imageUrl: wasSuggested ? imagesForType(type)[0] : f.imageUrl };
    });
  }

  function onFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Choose an image file.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setForm((f) => ({ ...f, imageUrl: reader.result }));
    reader.onerror = () => toast.error("That file could not be read.");
    reader.readAsDataURL(file);
  }

  function applyUrl() {
    const url = urlDraft.trim();
    if (!url) return;
    setForm((f) => ({ ...f, imageUrl: url }));
    setUrlDraft("");
    toast.success("Image linked.");
  }

  const season = form.startDate ? seasonOf(form.startDate) : null;
  const suggestions = imagesForType(form.type);

  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const { notification } = await createChallenge({ ...form, createdBy: admin.name });
      toast.success(`${notification.message}. Push notification sent to all users.`, "Challenge published");
      navigate("/app/challenges");
    } catch (err) {
      setError(err.message || "The challenge could not be created.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div className="page-head">
        <div className="titles">
          <span className="eyebrow">Challenges</span>
          <div className="title-row">
            <span className="trident-rule"><span /><span /><span /></span>
            <h1 className="page-title">Create challenge</h1>
          </div>
        </div>
      </div>

      <form onSubmit={submit} noValidate>
        <div className="grid" style={{ gridTemplateColumns: "minmax(0, 1.5fr) minmax(0, 1fr)", alignItems: "start" }}>
          <div style={{ display: "grid", gap: 20 }}>
            <div className="card card-pad form-grid">
              {error && <div className="field-error" role="alert">{error}</div>}

              <div className="field">
                <span>Title</span>
                <input value={form.title} onChange={set("title")} placeholder="Push-up Gauntlet" />
              </div>

              <div className="grid grid-2">
                <div className="field">
                  <span>Activity type</span>
                  <select value={form.type} onChange={changeType}>
                    {CHALLENGE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className="grid grid-2">
                  <div className="field">
                    <span>Goal</span>
                    <input type="number" min="1" value={form.goal} onChange={set("goal")} placeholder="50" />
                  </div>
                  <div className="field">
                    <span>Unit</span>
                    <input value={form.unit} onChange={set("unit")} placeholder="push-ups" />
                  </div>
                </div>
              </div>

              <div className="grid grid-2">
                <div className="field">
                  <span>Start date</span>
                  <input type="date" value={form.startDate} onChange={set("startDate")} />
                </div>
                <div className="field">
                  <span>End date</span>
                  <input type="date" value={form.endDate} onChange={set("endDate")} />
                </div>
              </div>

              {season && (
                <div style={{ fontSize: 13, color: "var(--slate)" }}>
                  Filed under <span className="pill pill-gold">{season}</span> based on the start date.
                </div>
              )}

              <div className="field">
                <span>Description</span>
                <textarea rows={3} value={form.description} onChange={set("description")}
                  placeholder="What students do, where, and how it is measured." />
              </div>

              <label className="check-line">
                <input type="checkbox" checked={form.requiresValidation}
                  onChange={(e) => setForm((f) => ({ ...f, requiresValidation: e.target.checked }))} />
                <span>
                  <b>Requires staff validation.</b>{" "}
                  <span style={{ color: "var(--slate)" }}>
                    Students perform the activity in front of TLC staff and log their result.
                    Nothing reaches the leaderboard until an admin approves it in Validations.
                  </span>
                </span>
              </label>
            </div>

            <div className="card card-pad">
              <span className="eyebrow">Challenge image</span>
              <p style={{ fontSize: 13, color: "var(--slate)", margin: "8px 0 14px" }}>
                Pick a suggestion for {form.type}, paste a link, or upload your own.
                This image shows on the challenge list and in the app.
              </p>
              <div className="image-suggest-grid">
                {suggestions.map((src) => (
                  <button
                    type="button"
                    key={src}
                    className={`image-suggest${form.imageUrl === src ? " selected" : ""}`}
                    onClick={() => setForm((f) => ({ ...f, imageUrl: src }))}
                    aria-label="Use this image"
                  >
                    <img src={src} alt="" loading="lazy" />
                    {form.imageUrl === src && <span className="image-check"><Icon name="check" size={14} /></span>}
                  </button>
                ))}
              </div>

              <div className="image-tools">
                <div style={{ display: "flex", gap: 8, flex: 1, minWidth: 240 }}>
                  <input
                    value={urlDraft}
                    onChange={(e) => setUrlDraft(e.target.value)}
                    placeholder="Paste an image URL"
                    style={{ flex: 1, border: "1px solid var(--line-strong)", borderRadius: 8, padding: "9px 11px", fontSize: 13 }}
                  />
                  <button type="button" className="btn btn-ghost btn-sm" onClick={applyUrl}>Link</button>
                </div>
                <label className="btn btn-ghost btn-sm" style={{ cursor: "pointer" }}>
                  Upload file
                  <input type="file" accept="image/*" onChange={onFile} style={{ display: "none" }} />
                </label>
              </div>
            </div>
          </div>

          <div style={{ display: "grid", gap: 20 }}>
            <div className="card preview-card">
              <div className="preview-image" style={{ backgroundImage: `url(${form.imageUrl})` }}>
                <div className="preview-overlay">
                  <span className="pill pill-navy">{form.type}</span>
                  <h4>{form.title || "Challenge title"}</h4>
                </div>
              </div>
              <div className="preview-body">
                <span className="eyebrow">Live preview</span>
                <p style={{ fontSize: 13, color: "var(--slate)", marginTop: 6 }}>
                  {form.goal && form.unit ? `Goal: ${form.goal} ${form.unit}` : "Set a goal and unit"}
                </p>
              </div>
            </div>

            <div className="card card-pad">
              <span className="eyebrow">Podium points</span>
              <p style={{ fontSize: 13, color: "var(--slate)", margin: "8px 0 16px" }}>
                XP for the top three. Defaults are pre-filled and editable.
              </p>
              <div className="podium-editor">
                <div className="podium-slot p1">
                  <div className="place">First</div>
                  <input type="number" min="0" value={form.podium.first} onChange={setPodium("first")} aria-label="First place points" />
                  <small>XP</small>
                </div>
                <div className="podium-slot p2">
                  <div className="place">Second</div>
                  <input type="number" min="0" value={form.podium.second} onChange={setPodium("second")} aria-label="Second place points" />
                  <small>XP</small>
                </div>
                <div className="podium-slot p3">
                  <div className="place">Third</div>
                  <input type="number" min="0" value={form.podium.third} onChange={setPodium("third")} aria-label="Third place points" />
                  <small>XP</small>
                </div>
              </div>
            </div>

            <div className="card card-pad broadcast-note">
              <Icon name="bell" style={{ color: "var(--gold-deep)", flexShrink: 0, marginTop: 2 }} />
              <div style={{ fontSize: 13, color: "var(--slate)" }}>
                Publishing sends a push notification to every LancerFit user.
              </div>
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <button type="submit" className="btn btn-gold" disabled={busy} style={{ flex: 1 }}>
                {busy ? "Publishing" : "Publish challenge"}
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => navigate("/app/challenges")}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      </form>
    </>
  );
}
