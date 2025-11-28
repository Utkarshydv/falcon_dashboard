import React, { useEffect, useState, useRef } from "react";
import ChartSimple from "../components/ChartSimple";
import axios from "axios";

/* fallback sample */
const SAMPLE_USERS = [
  { id: 1, city: "New Delhi" },
  { id: 2, city: "Bengaluru" },
  { id: 3, city: "Ahmedabad" },
  { id: 4, city: "Mumbai" },
  { id: 5, city: "Chandigarh" },
  { id: 6, city: "Hyderabad" },
  { id: 7, city: "Kolkata" },
  { id: 8, city: "Pune" },
  { id: 9, city: "Lucknow" },
  { id: 10, city: "Kolkata" }
];

const API_URL = "https://randomuser.me/api/?nat=IN&results=50"; // more results to get repeats
const ATTEMPTS = 2;
const RETRY_MS = 600;

export default function Dashboard() {
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);
  const attempts = useRef(0);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    fetchData();
    return () => (mounted.current = false);
  }, []);

  async function fetchData() {
    attempts.current = 0;
    setLoading(true);

    async function attempt() {
      attempts.current++;
      try {
        const res = await axios.get(API_URL, { timeout: 9000 });
        const data = res?.data?.results ?? [];
        if (!mounted.current) return;
        const mapped = data.map((u) => ({ city: u.location?.city ?? "Unknown" }));
        const counts = makeCounts(mapped);
        setChartData(adaptCounts(counts));
        setLoading(false);
      } catch (e) {
        if (attempts.current < ATTEMPTS) {
          await new Promise((r) => setTimeout(r, RETRY_MS));
          return attempt();
        }
        // fallback to SAMPLE
        const mapped = SAMPLE_USERS.map((u) => ({ city: u.city }));
        const counts = makeCounts(mapped);
        setChartData(adaptCounts(counts));
        setLoading(false);
      }
    }

    attempt();
  }

  function makeCounts(items) {
    const map = new Map();
    items.forEach((u) => {
      const c = (u.city || "Unknown").trim();
      map.set(c, (map.get(c) || 0) + 1);
    });
    return Array.from(map.entries()).map(([name, value]) => ({ name, value }));
  }

  // If all counts are 1 (no city repeated), aggregate by first letter to create meaningful bars
  function adaptCounts(counts) {
    if (!counts.length) return [];
    const allOnes = counts.every((c) => c.value === 1);
    if (!allOnes) {
      counts.sort((a, b) => b.value - a.value);
      return counts;
    }
    // aggregate by first letter
    const letterMap = new Map();
    counts.forEach((c) => {
      const key = (c.name[0] || "?").toUpperCase();
      letterMap.set(key, (letterMap.get(key) || 0) + 1);
    });
    const arr = Array.from(letterMap.entries()).map(([name, value]) => ({ name, value }));
    arr.sort((a, b) => b.value - a.value);
    return arr;
  }

  return (
    <div style={{ width: "100%" }}>
      <div className="grid" style={{ marginBottom: 16 }}>
        <div className="card small">
          <div>Total users (sample)</div>
          <div className="stat">{chartData.reduce((s, it) => s + it.value, 0) || 0}</div>
        </div>

        <div className="card small">
          <div>Top group</div>
          <div className="stat">{chartData.length ? chartData[0].name : "—"}</div>
        </div>
      </div>

      <div className="grid">
        {loading ? (
          <div className="card loader">Loading chart...</div>
        ) : (
          <ChartSimple data={chartData} />
        )}

        <div className="card">
          <h3 style={{ marginTop: 0 }}>Overview</h3>
          <p style={{ color: "var(--muted)", lineHeight: 1.6 }}>
            Chart shows distribution of users by city (RandomUser nat=IN, results=50). If the raw data has every city unique,
            we aggregate by first letter so the bars remain meaningful for visualization.
          </p>
        </div>
      </div>
    </div>
  );
}
