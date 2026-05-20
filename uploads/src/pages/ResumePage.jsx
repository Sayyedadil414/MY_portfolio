import { useEffect, useMemo, useState } from "react";
import { apiUrl } from "../config/api.js";
import "./ResumePage.css";

const LOCAL_RESUME = "/local-resume.jpg";

export function ResumePage() {
  const [info, setInfo] = useState(null);
  const [loadErr, setLoadErr] = useState(null);
  const [adminKey, setAdminKey] = useState(() => sessionStorage.getItem("adminApiKey") || "");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  const isAdmin = Boolean(adminKey.trim());

  const saveKey = () => {
    if (!adminKey.trim()) {
      setStatus("Pehle admin key daalein.");
      return;
    }
    sessionStorage.setItem("adminApiKey", adminKey.trim());
    setAdminKey(adminKey.trim());
    setStatus("Admin controls unlock ho gaye hain.");
  };

  const loadInfo = async () => {
    try {
      const res = await fetch(apiUrl("/api/resume/info"));
      if (!res.ok) throw new Error("info failed");
      const data = await res.json();
      setInfo(data);
      setLoadErr(null);
    } catch {
      setInfo(null);
      setLoadErr("Server se resume info nahi mili — static fallback try ho raha hai.");
    }
  };

  useEffect(() => {
    loadInfo();
  }, []);

  const remoteSrc = useMemo(() => {
    if (!info?.hasResume) return null;
    const v = info.updatedAt ? encodeURIComponent(info.updatedAt) : "";
    return `${apiUrl("/api/resume/file")}?v=${v}`;
  }, [info]);

  const resumeType = useMemo(() => {
    const filename = info?.filename || "";
    return filename.toLowerCase().endsWith(".pdf") ? "pdf" : "image";
  }, [info]);

  const upload = async (event) => {
    event.preventDefault();
    const file = event.target.resume?.files?.[0];
    if (!file) {
      setStatus("Pehle PDF ya image file choose karein.");
      return;
    }
    if (!adminKey.trim()) {
      setStatus("Admin API key zaroori hai.");
      return;
    }

    setBusy(true);
    setStatus("");
    try {
      const fd = new FormData();
      fd.append("resume", file);
      const res = await fetch(apiUrl("/api/resume/upload"), {
        method: "POST",
        headers: { "x-admin-api-key": adminKey.trim() },
        body: fd,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Upload failed");
      setStatus("Resume upload ho gaya. Page refresh karein ya preview dekhne ke liye scroll up karein.");
      setAdminKey(adminKey.trim());
      sessionStorage.setItem("adminApiKey", adminKey.trim());
      loadInfo();
      event.target.reset();
    } catch (err) {
      setStatus(err.message || "Error");
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    if (!adminKey.trim()) {
      setStatus("Admin API key zaroori hai.");
      return;
    }
    if (!window.confirm("Kya aap sach mein present resume delete karna chahte hain?")) return;
    setBusy(true);
    setStatus("");
    try {
      const res = await fetch(apiUrl("/api/resume"), {
        method: "DELETE",
        headers: { "x-admin-api-key": adminKey.trim() },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Delete failed");
      setStatus("Resume delete ho gaya.");
      loadInfo();
    } catch (err) {
      setStatus(err.message || "Error");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="resumePage">
      <header className="pageHead">
        <h1>Resume</h1>
      </header>

      {loadErr && !info && <p className="banner banner--soft">{loadErr}</p>}

      <figure className="resumeFrame card">
        {remoteSrc ? (
          resumeType === "pdf" ? (
            <object className="resumeImg resumePdf" data={remoteSrc} type="application/pdf">
              <p>
                Resume browser mein preview nahi ho raha. <a href={remoteSrc}>Yahan click karein</a> to download/open karein.
              </p>
            </object>
          ) : (
            <img className="resumeImg" src={remoteSrc} alt="Resume" />
          )
        ) : (
          <div className="resumeFallback">
            <img
              className="resumeImg resumeImg--dim"
              src={LOCAL_RESUME}
              alt="Local resume placeholder"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <div className="resumeFallback__msg">
              <p>
                Abhi tak server par resume set nahi hai, aur <code>public/local-resume.jpg</code> bhi missing ho sakta
                hai.
              </p>
            </div>
          </div>
        )}
      </figure>

      {!isAdmin ? (
        <div className="resumeAdminCard card">
          <header className="resumeForm__head">
            <h2>Admin access</h2>
            <p className="muted">
              Only Admin can upload or delete the resume.
            </p>
          </header>

          <label className="field">
            <span>Admin API key</span>
            <input
              type="password"
              autoComplete="off"
              value={adminKey}
              onChange={(e) => setAdminKey(e.target.value)}
              placeholder="Backend .env API Key"
            />
          </label>

          <button type="button" className="btn" onClick={saveKey} disabled={busy}>
            Unlock admin controls
          </button>

          {status ? <p className="resumeStatus">{status}</p> : null}
        </div>
      ) : (
        <form className="resumeForm card" onSubmit={upload}>
          <header className="resumeForm__head">
            <h2>Resume upload</h2>
            <p className="muted">Yahan se PDF ya image upload karein. Sirf admin key se hi upload/delete karo.</p>
          </header>

          <label className="field">
            <span>Resume file</span>
            <input
              name="resume"
              type="file"
              accept="application/pdf,image/jpeg,image/png,image/webp,image/gif"
            />
          </label>

          <button type="submit" className="btn" disabled={busy}>
            {busy ? "Uploading…" : "Upload resume"}
          </button>

          <div className="resumeActions">
            <button type="button" className="btn btn--danger" onClick={remove} disabled={busy}>
              Delete current resume
            </button>
          </div>

          {status ? <p className="resumeStatus">{status}</p> : null}
        </form>
      )}
    </div>
  );
}
