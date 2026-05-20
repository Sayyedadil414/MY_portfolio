import { useState } from "react";
import { Link } from "react-router-dom";
import { apiUrl } from "../config/api.js";
import "./AdminResumePage.css";

export function AdminResumePage() {
  const [key, setKey] = useState(() => sessionStorage.getItem("adminApiKey") || "");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  const saveKey = () => {
    sessionStorage.setItem("adminApiKey", key);
    setStatus("API key session me save ho gayi (sirf is browser tab ke liye).");
  };

  const upload = async (e) => {
    e.preventDefault();
    const file = e.target.resume?.files?.[0];
    if (!file) {
      setStatus("Pehle image file choose karein.");
      return;
    }
    if (!key.trim()) {
      setStatus("API key zaroori hai.");
      return;
    }
    setBusy(true);
    setStatus("");
    try {
      const fd = new FormData();
      fd.append("resume", file);
      const res = await fetch(apiUrl("/api/resume/upload"), {
        method: "POST",
        headers: { "x-admin-api-key": key.trim() },
        body: fd,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Upload fail");
      setStatus("Resume upload ho gaya. Public page refresh karein.");
      e.target.reset();
    } catch (err) {
      setStatus(err.message || "Error");
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    if (!key.trim()) {
      setStatus("API key zaroori hai.");
      return;
    }
    if (!window.confirm("Resume server se delete kar du?")) return;
    setBusy(true);
    setStatus("");
    try {
      const res = await fetch(apiUrl("/api/resume"), {
        method: "DELETE",
        headers: { "x-admin-api-key": key.trim() },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Delete fail");
      setStatus("Resume delete ho gaya.");
    } catch (err) {
      setStatus(err.message || "Error");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="adminPage">
      <div className="adminInner card">
        <header className="adminHead">
          <h1>Resume admin</h1>
          <p className="muted">
            Ye page public navbar me linked nahi hai. Sirf aap is URL ko bookmark karein. Har request ke saath{" "}
            <code className="inline">ADMIN_API_KEY</code> (backend <code className="inline">.env</code>) same honi
            chahiye.
          </p>
        </header>

        <label className="field">
          <span>Admin API key</span>
          <input
            type="password"
            autoComplete="off"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            placeholder="Backend .env se key"
          />
        </label>
        <button type="button" className="btn btn--ghost" onClick={saveKey}>
          Session me save
        </button>

        <form className="adminForm" onSubmit={upload}>
          <label className="field">
            <span>Resume image (JPEG / PNG / WebP / GIF)</span>
            <input name="resume" type="file" accept="image/*" />
          </label>
          <button type="submit" className="btn" disabled={busy}>
            {busy ? "Upload…" : "Upload resume"}
          </button>
        </form>

        <div className="adminActions">
          <button type="button" className="btn btn--danger" onClick={remove} disabled={busy}>
            Resume delete
          </button>
        </div>

        {status ? <p className="adminStatus">{status}</p> : null}

        <p className="muted adminFoot">
          <Link to="/resume">← Resume page</Link> · <Link to="/">Home</Link>
        </p>
      </div>
    </div>
  );
}
