import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import { ToastProvider } from "./components/Toast";
import ErrorBoundary from "./components/ErrorBoundary";
import Sidebar from "./components/Sidebar";
import Login from "./pages/Login";
import Overview from "./pages/Overview";
import Challenges from "./pages/Challenges";
import CreateChallenge from "./pages/CreateChallenge";
import ChallengeDetail from "./pages/ChallengeDetail";
import Validations from "./pages/Validations";
import Leaderboards from "./pages/Leaderboards";
import Quests from "./pages/Quests";
import Activities from "./pages/Activities";
import Settings from "./pages/Settings";
import { listPendingValidations, logout } from "./api/client";
import { connectRealtime, disconnectRealtime, useRealtime } from "./api/realtime";

function loadSession() {
  try {
    const raw = sessionStorage.getItem("lancerfit-admin");
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

export default function App() {
  const [admin, setAdmin] = useState(loadSession);
  const [pendingCount, setPendingCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    if (!admin) return undefined;
    connectRealtime();
    listPendingValidations().then((p) => setPendingCount(p.length)).catch(() => {});
    return () => disconnectRealtime();
  }, [admin]);

  useRealtime("validation:submitted", () => {
    listPendingValidations().then((p) => setPendingCount(p.length)).catch(() => {});
  });
  useRealtime("validation:resolved", () => {
    listPendingValidations().then((p) => setPendingCount(p.length)).catch(() => {});
  });

  function handleAuthed(user) {
    setAdmin(user);
    try { sessionStorage.setItem("lancerfit-admin", JSON.stringify(user)); } catch {}
  }

  function signOut() {
    logout();
    disconnectRealtime();
    setAdmin(null);
    try { sessionStorage.removeItem("lancerfit-admin"); } catch {}
    navigate("/");
  }

  return (
    <ToastProvider>
      <Routes>
        <Route path="/" element={admin ? <Navigate to="/app" replace /> : <Login onAuthed={handleAuthed} />} />
        <Route path="/app/*" element={
          admin ? (
            <div className="shell">
              <Sidebar admin={admin} pendingCount={pendingCount} onSignOut={signOut} />
              <main className="main">
                <Routes>
                  <Route index element={<Page><Overview admin={admin} /></Page>} />
                  <Route path="challenges" element={<Page><Challenges /></Page>} />
                  <Route path="challenges/new" element={<Page><CreateChallenge admin={admin} /></Page>} />
                  <Route path="challenges/:id" element={<Page><ChallengeDetail /></Page>} />
                  <Route path="validations" element={<Page><Validations admin={admin} onQueueChange={setPendingCount} /></Page>} />
                  <Route path="leaderboards" element={<Page><Leaderboards /></Page>} />
                  <Route path="quests" element={<Page><Quests /></Page>} />
                  <Route path="activities" element={<Page><Activities /></Page>} />
                  <Route path="settings" element={<Page><Settings admin={admin} /></Page>} />
                  <Route path="*" element={<Navigate to="/app" replace />} />
                </Routes>
              </main>
            </div>
          ) : (<Navigate to="/" replace />)
        } />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </ToastProvider>
  );
}

function Page({ children }) { return <ErrorBoundary>{children}</ErrorBoundary>; }