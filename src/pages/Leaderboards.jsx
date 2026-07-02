import { useEffect, useMemo, useState } from "react";
import { listChallengeLeaderboards, getWeeklyLeaderboard } from "../api/client";
import { useToast } from "../components/Toast";
import { LeaderboardPodium, LeaderboardList } from "../components/LeaderboardBoard";
import SeasonBadge, { seasonAccent } from "../components/SeasonBadge";

// Standings history. Each completed challenge board is shown with a raised
// podium and a ranked list, and the rolling weekly XP board sits alongside.
// Boards are selectable and filterable by season.

export default function Leaderboards() {
  const toast = useToast();
  const [boards, setBoards] = useState(null);
  const [weekly, setWeekly] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [seasonFilter, setSeasonFilter] = useState("all");

  useEffect(() => {
    (async () => {
      try {
        const [b, w] = await Promise.all([listChallengeLeaderboards(), getWeeklyLeaderboard()]);
        // Completed boards only; live challenge standings live on the detail page.
        const completed = b.filter((x) => !x.live);
        setBoards(completed);
        setWeekly(w);
        if (completed.length > 0) setSelectedId(completed[0].challengeId);
      } catch (err) {
        toast.error(err.message || "Could not load leaderboards.");
        setBoards([]);
      }
    })();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const seasons = useMemo(() => [...new Set((boards || []).map((b) => b.season))], [boards]);
  const visible = (boards || []).filter((b) => seasonFilter === "all" || b.season === seasonFilter);
  const selected = visible.find((b) => b.challengeId === selectedId) || visible[0] || null;

  return (
    <>
      <div className="page-head">
        <div className="titles">
          <span className="eyebrow">Standings and history</span>
          <div className="title-row">
            <span className="trident-rule"><span /><span /><span /></span>
            <h1 className="page-title">Leaderboards</h1>
          </div>
        </div>
        <select value={seasonFilter} onChange={(e) => setSeasonFilter(e.target.value)}
          style={{ border: "1px solid var(--line-strong)", borderRadius: 8, padding: "8px 12px", background: "#fff" }}
          aria-label="Filter boards by season">
          <option value="all">All seasons</option>
          {seasons.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="grid" style={{ gridTemplateColumns: "280px minmax(0, 1fr)", alignItems: "start" }}>
        <div className="card lb-picker">
          <div className="card-head"><h3>Completed challenges</h3></div>
          {boards === null ? (
            <div style={{ padding: 20, display: "grid", gap: 12 }}>
              <div className="skeleton" /><div className="skeleton" style={{ width: "70%" }} />
            </div>
          ) : visible.length === 0 ? (
            <div className="empty">No boards in this season.</div>
          ) : (
            visible.map((b) => (
              <button
                key={b.challengeId}
                onClick={() => setSelectedId(b.challengeId)}
                className={`lb-pick${selected?.challengeId === b.challengeId ? " active" : ""}`}
                style={selected?.challengeId === b.challengeId ? { borderLeftColor: seasonAccent(b.season) } : undefined}
              >
                <SeasonBadge label={b.season} size={30} />
                <span>
                  <b>{b.challengeTitle}</b>
                  <small>{b.season} · ended {b.endedOn}</small>
                </span>
              </button>
            ))
          )}
        </div>

        <div style={{ display: "grid", gap: 20 }}>
          {selected && (
            <div className="card">
              <div className="card-head lb-board-head" style={{ borderTopColor: seasonAccent(selected.season) }}>
                <h3>{selected.challengeTitle}</h3>
                <span className="pill pill-navy">{selected.season}</span>
              </div>
              <LeaderboardPodium entries={selected.entries} />
              <div className="lb-list-head">
                <span>Rank</span><span>Student</span><span>Result</span><span>XP</span>
              </div>
              <LeaderboardList entries={selected.entries} showXp />
            </div>
          )}

          <div className="card">
            <div className="card-head lb-board-head" style={{ borderTopColor: "var(--gold)" }}>
              <h3>Weekly XP board</h3>
              <span className="eyebrow">Week of {weekly?.weekOf || ""} · resets weekly</span>
            </div>
            {weekly && (
              <>
                <LeaderboardPodium entries={weekly.entries.map((e) => ({ ...e, result: `${e.xp} XP`, xpAwarded: 0 }))} />
                <div className="lb-list-head weekly">
                  <span>Rank</span><span>Student</span><span>XP</span>
                </div>
                <div className="lb-list">
                  {weekly.entries.map((e) => <WeeklyRow key={e.rank} entry={e} />)}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

// Weekly rows use XP as the primary metric, so a slim variant of the list row.
import KnightAvatar from "../components/KnightAvatar";
import { Flag, FACULTIES } from "../components/Glyphs";

const MEDAL = {
  1: "linear-gradient(135deg, #F0CF6E, #CFA63B)",
  2: "linear-gradient(135deg, #D9DFE9, #B4BECE)",
  3: "linear-gradient(135deg, #E0BB8C, #C08E5C)",
};

function WeeklyRow({ entry }) {
  const f = FACULTIES[entry.student.faculty] || FACULTIES.cs;
  return (
    <div className={`lb-row weekly${entry.rank <= 3 ? " top" : ""}`}>
      <div className="lb-rank" style={MEDAL[entry.rank] ? { background: MEDAL[entry.rank], color: "#1a1205" } : undefined}>
        {entry.rank}
      </div>
      <div className="lb-id">
        <KnightAvatar variant={entry.student.avatar ?? 0} plume={f.color} size={38} />
        <div>
          <div className="lb-id-name">
            {entry.student.name}
            {entry.student.flag && <Flag code={entry.student.flag} width={16} />}
          </div>
          <div className="lb-id-fac" style={{ color: f.color }}>{f.label}</div>
        </div>
      </div>
      <div className="lb-xp mono strong">{entry.xp}</div>
    </div>
  );
}
