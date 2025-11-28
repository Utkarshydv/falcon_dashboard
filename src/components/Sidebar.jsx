import React from "react";
import { NavLink } from "react-router-dom";

export default function Sidebar({ open = true }) {
  return (
    <aside className={`sidebar ${open ? "" : "closed"}`} aria-hidden={!open}>
      <h1 style={{ margin: 0, fontSize: 16 }}>Falcon Labs</h1>

      <nav style={{ marginTop: 14 }}>
        <NavLink to="/" end style={({isActive}) => ({ display: "block", padding: 8, color: isActive ? "var(--text)" : "var(--muted)", textDecoration: "none" })}>
          Dashboard
        </NavLink>

        <NavLink to="/users" style={({isActive}) => ({ display: "block", padding: 8, color: isActive ? "var(--text)" : "var(--muted)", textDecoration: "none" })}>
          Users
        </NavLink>
      </nav>

      <div style={{ marginTop: 18, fontSize: 13, color: "var(--muted)" }}>
        Dashboard demo
      </div>
    </aside>
  );
}
