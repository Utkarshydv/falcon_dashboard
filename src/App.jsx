import React, { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(() => {
    try {
      const raw = localStorage.getItem("falcon_sidebar_open");
      return raw === null ? true : JSON.parse(raw);
    } catch {
      return true;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("falcon_sidebar_open", JSON.stringify(sidebarOpen));
    } catch {}
  }, [sidebarOpen]);

  return (
    <div className={`app ${sidebarOpen ? "sidebar-open" : "sidebar-closed"}`}>
      <Sidebar open={sidebarOpen} />

      <main className="main">
        <header className="topbar">
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button
              className="btn toggle"
              onClick={() => setSidebarOpen((s) => !s)}
              aria-label="Toggle sidebar"
            >
              {sidebarOpen ? "Hide" : "Show"}
            </button>
            <h2 className="app-title" style={{ margin: 0 }}>Falcon Dashboard</h2>
          </div>

          <nav style={{ display: "flex", gap: 12 }}>
            <Link to="/" className="navlink">Dashboard</Link>
            <Link to="/users" className="navlink">Users</Link>
          </nav>
        </header>

        <div className="content center-box">
          <div style={{ width: "100%", maxWidth: 1100 }}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/users" element={<Users />} />
            </Routes>
          </div>
        </div>
      </main>
    </div>
  );
}
