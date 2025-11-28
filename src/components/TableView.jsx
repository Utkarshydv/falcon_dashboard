import React from "react";

export default function TableView({ columns, data }) {
  return (
    <div className="card" style={{ overflowX: "auto" }}>
      <table className="table" role="table">
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.accessor}>{c.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.id ?? Math.random()}>
              {columns.map((col) => (
                <td key={col.accessor}>{row[col.accessor]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
