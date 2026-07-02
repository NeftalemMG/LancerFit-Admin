import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api/client";
import { APP_CONFIG } from "../data/config";
import Logo from "../components/Logo";

// Single-viewport sign-in. No scrolling: the video, the headline, and the
// auth card all live in one hero. If the video source fails (offline, blocked
// CDN), an animated navy gradient takes its place without breaking layout.

export default function Login({ onAuthed }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const admin = await login(email, password);
      onAuthed(admin);
      navigate("/app");
    } catch (err) {
      setError(err.message || "Sign in failed. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="login-root">
      {!videoFailed ? (
        <video
          className="login-video"
          src={APP_CONFIG.LOGIN_VIDEO_URL}
          autoPlay
          muted
          loop
          playsInline
          onError={() => setVideoFailed(true)}
        />
      ) : (
        <div className="login-fallback" aria-hidden="true" />
      )}
      <div className="login-scrim" aria-hidden="true" />

      <header className="login-header">
        <Logo size={46} />
        <div className="wordmark">
          Lancer<b>Fit</b>
        </div>
      </header>

      <div className="login-body">
        <div className="login-copy">
          <h1>
            The whiteboard,
            <br />
            <em>rebuilt for campus.</em>
          </h1>
          <p>
            Administration console for the Toldo Lancer Centre fitness
            platform. Create challenges, validate results, and run the daily
            quest rotation for the Windsor campus community.
          </p>
          <div className="facility-line">
            <div>
              <strong>Toldo Lancer Centre</strong>
              University of Windsor
            </div>
            <div>
              <strong>Staff access only</strong>
              UWin credentials required
            </div>
          </div>
        </div>

        <div className="auth-card">
          <h2>Admin sign in</h2>
          <div className="sub">Restricted to Campus Recreation staff.</div>
          <form onSubmit={submit} noValidate>
            {error && <div className="auth-error" role="alert">{error}</div>}
            <label>
              Email
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@uwindsor.ca"
                autoComplete="username"
              />
            </label>
            <label>
              Password
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your password"
                autoComplete="current-password"
              />
            </label>
            <button className="btn btn-gold" type="submit" disabled={busy}>
              {busy ? "Signing in" : "Sign in"}
            </button>
          </form>
        </div>
      </div>

      <footer className="login-footer">
        <span>UNIVERSITY OF WINDSOR</span>
        <span>CAMPUS RECREATION</span>
      </footer>
    </div>
  );
}
