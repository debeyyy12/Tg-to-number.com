
"use client";

import { useState } from "react";
import {
  Terminal, Search, Copy, Shield,
  Activity, Zap, Radio
} from "lucide-react";

export default function Home() {
  const [chatId, setChatId] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState([
    "ROLEX SYSTEM INITIALIZED",
    "SECURE CONNECTION READY",
    "WAITING FOR CHAT ID..."
  ]);
  const [copied, setCopied] = useState(false);

  const addLog = (message) => {
    setLogs(prev => [...prev.slice(-5), message]);
  };

  async function scan() {
    if (!/^-?\d+$/.test(chatId.trim())) {
      addLog("ERROR: INVALID CHAT ID");
      return;
    }

    setLoading(true);
    setResult(null);
    setCopied(false);

    addLog("INITIALIZING SCAN...");
    addLog("CONNECTING TO TELEGRAM API...");

    try {
      const response = await fetch("/api/lookup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          chatId: chatId.trim()
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "API request failed");
      }

      setResult(data);

      addLog(data.status
        ? "SCAN COMPLETED SUCCESSFULLY"
        : "SCAN FAILED"
      );

    } catch (error) {
      setResult({
        status: false,
        message: error.message || "Connection error"
      });

      addLog("CONNECTION ERROR");

    } finally {
      setLoading(false);
    }
  }

  async function copyResult() {
    if (!result) return;

    try {
      await navigator.clipboard.writeText(
        JSON.stringify(result, null, 2)
      );

      setCopied(true);
      addLog("RESULT COPIED TO CLIPBOARD");

      setTimeout(() => setCopied(false), 2000);
    } catch {
      addLog("COPY FAILED");
    }
  }

  const details = result?.result;

  return (
    <main className="main">
      <div className="grid-bg" />
      <div className="scanline" />

      <nav className="navbar">
        <div className="brand">
          <Terminal size={25}/>
          <span>ROLEX<span className="green">.SYS</span></span>
        </div>

        <div className="online">
          <span className="dot"/>
          SYSTEM ONLINE
        </div>
      </nav>

      <section className="hero">
        <div className="tag">
          <Shield size={14}/>
          ADVANCED TELEGRAM INTERFACE
        </div>

        <h1>
          TG <span>SCANNER</span>
        </h1>

        <p className="subtitle">
          SECURE TELEGRAM CHAT INFORMATION LOOKUP
        </p>

        <div className="scanner-card">
          <div className="card-head">
            <div>
              <Radio size={18}/>
              <span>TERMINAL ACCESS</span>
            </div>
            <span className="version">V2.0</span>
          </div>

          <label>ENTER TELEGRAM CHAT ID</label>

          <div className="input-wrap">
            <span className="prefix">&gt;_</span>
            <input
              value={chatId}
              onChange={e => setChatId(e.target.value)}
              onKeyDown={e => e.key === "Enter" && scan()}
              placeholder="Enter Chat ID..."
            />
          </div>

          <button
            className="scan-btn"
            onClick={scan}
            disabled={loading}
          >
            {loading
              ? <><Activity className="spin"/> SCANNING...</>
              : <><Search/> INITIALIZE SCAN</>
            }
          </button>

          <div className="security">
            <Shield size={13}/>
            AUTHORIZED TELEGRAM CHAT LOOKUP
          </div>
        </div>

        <div className="terminal">
          <div className="terminal-head">
            <div className="terminal-dots">
              <i/><i/><i/>
            </div>
            <span>ROLEX_TERMINAL.EXE</span>
            <Activity size={15}/>
          </div>

          <div className="terminal-body">
            {logs.map((log, index) => (
              <div className="log" key={index}>
                <span>[SYS]</span> {log}
              </div>
            ))}
            <div className="cursor">_</div>
          </div>
        </div>

        {result && (
          <div className="result">
            <div className="result-head">
              <span>
                <Zap size={17}/>
                SCAN RESULTS
              </span>

              <button onClick={copyResult}>
                <Copy size={15}/>
                {copied ? "COPIED" : "COPY"}
              </button>
            </div>

            {result.status && details ? (
              <div className="result-details">

                <div className="detail-item">
                  <span>CHAT ID</span>
                  <strong>{details.chat_id || "N/A"}</strong>
                </div>

                <div className="detail-item">
                  <span>USERNAME</span>
                  <strong>
                    {details.username
                      ? `@${details.username}`
                      : "N/A"}
                  </strong>
                </div>

                <div className="detail-item">
                  <span>CHAT TYPE</span>
                  <strong>{details.type || "N/A"}</strong>
                </div>

                <div className="detail-item">
                  <span>TITLE</span>
                  <strong>{details.title || "N/A"}</strong>
                </div>

                <div className="detail-item">
                  <span>API STATUS</span>
                  <strong className="green">
                    SUCCESS
                  </strong>
                </div>

                <div className="detail-item">
                  <span>DEVELOPER</span>
                  <strong>{result.developer || "N/A"}</strong>
                </div>

                {details.msg && (
                  <div className="detail-item">
                    <span>MESSAGE</span>
                    <strong>{details.msg}</strong>
                  </div>
                )}

                <p className="api-note">
                  Note: Chat ID is a Telegram identifier,
                  not necessarily a mobile number.
                  This API response does not contain a phone number.
                </p>

              </div>
            ) : (
              <pre>
                {JSON.stringify(result, null, 2)}
              </pre>
            )}
          </div>
        )}

        <div className="features">
          <div><Zap/><span>FAST API</span></div>
          <div><Shield/><span>SECURE</span></div>
          <div><Activity/><span>LIVE STATUS</span></div>
        </div>
      </section>

      <footer>
        <span>POWERED BY @RolexBot00</span>
        <span>© 2026 ROLEX SYSTEMS</span>
      </footer>
    </main>
  );
}
