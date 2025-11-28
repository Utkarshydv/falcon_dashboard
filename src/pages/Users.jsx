import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import TableView from "../components/TableView";

/* Local Indian sample dataset (fallback) */
const SAMPLE_USERS = [
  { id: 1, name: "Amit Sharma", email: "amit.sharma@delhi.com", company: "Delhi Tech", city: "New Delhi", phone: "+91 98100 11111" },
  { id: 2, name: "Priya Nair", email: "priya.nair@bangalore.co.in", company: "Bengaluru Labs", city: "Bengaluru", phone: "+91 98450 22222" },
  { id: 3, name: "Rajan Patel", email: "rajan.patel@ahmedabad.in", company: "Gujarat Solutions", city: "Ahmedabad", phone: "+91 98765 33333" },
  { id: 4, name: "Sneha Gupta", email: "sneha.gupta@mumbai.io", company: "Mumbai Media", city: "Mumbai", phone: "+91 99222 44444" },
  { id: 5, name: "Vikram Singh", email: "vikram.singh@punjab.org", company: "Chandigarh Systems", city: "Chandigarh", phone: "+91 98111 55555" },
  { id: 6, name: "Neha Rao", email: "neha.rao@hyderabad.net", company: "Hyderabad Hub", city: "Hyderabad", phone: "+91 98888 66666" },
  { id: 7, name: "Suresh Kumar", email: "suresh.kumar@kolkata.co", company: "Kolkata Works", city: "Kolkata", phone: "+91 97333 77777" },
  { id: 8, name: "Anjali Verma", email: "anjali.verma@pune.in", company: "Pune Innovations", city: "Pune", phone: "+91 97666 88888" },
  { id: 9, name: "Manish Joshi", email: "manish.joshi@lucknow.org", company: "Lucknow Labs", city: "Lucknow", phone: "+91 94555 99999" },
  { id: 10, name: "Ritika Sen", email: "ritika.sen@kolkata.co", company: "Eastern Tech", city: "Kolkata", phone: "+91 98000 00000" }
];

const API_URL = "https://randomuser.me/api/?nat=IN&results=50";
const ATTEMPTS = 2;
const RETRY_DELAY_MS = 600;

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);
  const [query, setQuery] = useState("");
  const attemptsRef = useRef(0);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    fetchUsers();
    return () => {
      mountedRef.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function fetchUsers() {
    setLoading(true);
    setErr(null);
    attemptsRef.current = 0;

    async function attempt() {
      attemptsRef.current += 1;
      try {
        const res = await axios.get(API_URL, { timeout: 9000 });
        const data = res?.data?.results ?? [];
        if (!mountedRef.current) return;
        const mapped = data.map((u, idx) => ({
          id: u.login?.uuid ?? idx + 1,
          name: `${u.name?.first ?? ""} ${u.name?.last ?? ""}`.trim(),
          email: u.email ?? `user${idx}@example.com`,
          city: u.location?.city ?? u.location?.state ?? "Unknown",
          company: u.login?.username ?? "—",
          phone: u.phone ?? ""
        }));
        setUsers(mapped);
        setLoading(false);
        setErr(null);
      } catch (e) {
        if (attemptsRef.current < ATTEMPTS) {
          await new Promise((r) => setTimeout(r, RETRY_DELAY_MS));
          if (!mountedRef.current) return;
          return attempt();
        }
        if (!mountedRef.current) return;
        setUsers(SAMPLE_USERS);
        setErr("Live API failed — using local sample data.");
        setLoading(false);
      }
    }

    attempt();
  }

  const retryHandler = () => {
    fetchUsers();
  };

  const columns = [
    { header: "ID", accessor: "id" },
    { header: "Name", accessor: "name" },
    { header: "Email", accessor: "email" },
    { header: "City", accessor: "city" }
  ];

  const mapped = users
    .map((u) => ({ id: u.id, name: u.name, email: u.email, city: u.city }))
    .filter((r) => r.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div>
      <div style={{ display: "flex", gap: 12, marginBottom: 12, alignItems: "center" }}>
        <input
          className="search"
          placeholder="Search by name (e.g. Amit)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search users"
        />
        <button className="btn" onClick={() => setQuery("")}>Clear</button>

        <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
          <button className="btn" onClick={retryHandler} title="Retry API">Reload</button>
        </div>
      </div>

      {loading && <div className="card loader">Loading users...</div>}

      {!loading && err && (
        <div style={{ marginBottom: 12 }}>
          <div className="card" style={{ padding: 12, background: "rgba(255,120,120,0.06)", color: "var(--muted)" }}>
            {err}
          </div>
        </div>
      )}

      {!loading && <TableView columns={columns} data={mapped} />}
    </div>
  );
}
