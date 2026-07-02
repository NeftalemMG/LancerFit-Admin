import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  listChallenges,
  listPendingValidations,
  listQuestBank,
  listActivityAreas,
  getWeeklyLeaderboard,
  listNotifications,
} from "../api/client";
import { useToast } from "../components/Toast";
import Icon from "../components/Icon";
import StudentIdentity from "../components/StudentIdentity";

export default function Overview({ admin }) {
  const toast = useToast();
  const [stats, setStats] = useState(null);
  const [weekly, setWeekly] = useState(null);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const [challenges, pending, bank, activities, week, ntfs] =
          await Promise.all([
            listChallenges(),
            listPendingValidations(),
            listQuestBank(),
            listActivityAreas(),
            getWeeklyLeaderboard(),
            listNotifications(),
          ]);
        setStats({
          active: challenges.filter((c) => c.status === "active").length,
          pending: pending.length,
          bank: bank.length,
          activities: activities.reduce((n, a) => n + a.activities.length, 0),
        });
        setWeekly(week);
        setNotifications(ntfs.slice(0, 4));
      } catch (err) {
        toast.error(err.message || "Could not load the overview.");
      }
    })();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <div className="page-head">
        <div className="titles">
          <span className="eyebrow">Toldo Lancer Centre</span>
          <div className="title-row">
            <span className="trident-rule"><span /><span /><span /></span>
            <h1 className="page-title">Overview</h1>
          </div>
        </div>
        <Link to="/app/challenges/new" className="btn btn-gold">
          <Icon name="plus" size={15} /> New challenge
        </Link>
      </div>

      <div className="grid grid-4" style={{ marginBottom: 24 }}>
        <StatCard label="Active challenges" value={stats?.active} note="Live for students right now" />
        <StatCard label="Pending validations" value={stats?.pending} note="Waiting on staff review" link="/app/validations" />
        <StatCard label="Quests in bank" value={stats?.bank} note="3 rotate to students daily" link="/app/quests" />
        <StatCard label="Loggable activities" value={stats?.activities} note="Across all facility areas" link="/app/activities" />
      </div>

      <div className="grid grid-2">
        <div className="card">
          <div className="card-head">
            <h3>Weekly XP leaders</h3>
            <span className="eyebrow">Week of {weekly?.weekOf || ""}</span>
          </div>
          {!weekly ? (
            <LoadingRows />
          ) : (
            <div className="table-wrap">
              <table className="data">
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Student</th>
                    <th style={{ textAlign: "right" }}>XP</th>
                  </tr>
                </thead>
                <tbody>
                  {weekly.entries.slice(0, 6).map((e) => (
                    <tr key={e.rank}>
                      <td className="num">{e.rank}</td>
                      <td><StudentIdentity student={e.student} size={32} showFaculty={false} /></td>
                      <td className="num" style={{ textAlign: "right", fontWeight: 600 }}>{e.xp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="card">
          <div className="card-head">
            <h3>Recent broadcasts</h3>
            <Icon name="bell" style={{ color: "var(--slate)" }} />
          </div>
          {notifications.length === 0 ? (
            <div className="empty">
              <b>No broadcasts yet</b>
              Creating a challenge sends a push notification to every app user.
              It will show up here.
            </div>
          ) : (
            notifications.map((n) => (
              <div key={n.id} className="quest-row">
                <div className="q-title">{n.message}</div>
                <span className="pill pill-navy">{n.sentTo}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}

function StatCard({ label, value, note, link }) {
  const body = (
    <div className="card stat-card">
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value ?? <span className="skeleton" style={{ width: 40, display: "inline-block" }} />}</div>
      <div className="stat-note">{note}</div>
    </div>
  );
  return link ? (
    <Link to={link} style={{ textDecoration: "none", color: "inherit" }}>{body}</Link>
  ) : body;
}

function LoadingRows() {
  return (
    <div style={{ padding: 24, display: "grid", gap: 14 }}>
      <div className="skeleton" />
      <div className="skeleton" style={{ width: "80%" }} />
      <div className="skeleton" style={{ width: "90%" }} />
    </div>
  );
}
