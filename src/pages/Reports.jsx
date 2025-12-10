import React, { useEffect, useState } from "react";
import ReportGenerator from "../components/ReportGenerator.jsx";
import { listReports } from "../services/api.js";

export default function Reports() {
  const [files, setFiles] = useState([]);
  useEffect(() => {
    listReports()
      .then((res) => setFiles(res.files || []))
      .catch(() => setFiles([]));
  }, []);

  return (
    <div
      style={{
        padding: "32px",
        backgroundColor: "#0f172a",
        minHeight: "100vh",
      }}
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <ReportGenerator />
        <div className="glass-light" style={{ padding: 24, borderRadius: 16 }}>
          <div
            style={{
              color: "white",
              fontWeight: 700,
              marginBottom: 20,
              fontSize: 18,
            }}
          >
            Available Reports
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {files.map((f) => (
              <a
                key={f.name}
                href={`/reports/${f.name}`}
                download
                style={{
                  textDecoration: "none",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "16px",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.05)",
                  borderRadius: 12,
                  transition: "background 0.2s",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.background = "rgba(255,255,255,0.06)")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.background = "rgba(255,255,255,0.03)")
                }
              >
                <div>
                  <div
                    style={{
                      color: "white",
                      fontWeight: 500,
                      fontSize: 14,
                      marginBottom: 4,
                    }}
                  >
                    {f.name}
                  </div>
                  <div style={{ color: "var(--text-secondary)", fontSize: 12 }}>
                    {new Date(f.mtime).toLocaleString()}
                  </div>
                </div>
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                  }}
                >
                  ↓
                </div>
              </a>
            ))}
            {files.length === 0 && (
              <div
                style={{
                  padding: 32,
                  textAlign: "center",
                  color: "var(--text-secondary)",
                  background: "rgba(255,255,255,0.02)",
                  borderRadius: 12,
                  border: "1px dashed rgba(255,255,255,0.1)",
                }}
              >
                No reports generated yet
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
