import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LabelList } from "recharts";

export default function ChartSimple({ data = [] }) {
  // Show top N cities for clarity
  const top = data.slice(0, 6);

  return (
    <div className="card" style={{ height: 340 }}>
      <h3 style={{ marginTop: 0 }}>Users by City (top)</h3>
      <ResponsiveContainer width="100%" height="85%">
        <BarChart data={top} margin={{ top: 12, right: 10, left: 0, bottom: 6 }}>
          <XAxis dataKey="name" stroke="#8fa3c3" tick={{ fontSize: 12 }} />
          <YAxis stroke="#8fa3c3" domain={[0, "dataMax + 2"]} allowDecimals={false} />
          <Tooltip />
          <Bar dataKey="value" fill="#60a5fa" radius={[6,6,0,0]}>
            <LabelList dataKey="value" position="top" style={{ fill: "#ffffff", fontSize: 12 }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
