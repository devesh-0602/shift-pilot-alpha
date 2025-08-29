import React from "react";
import { useParams } from "react-router-dom";

// ✅ Type as React.FC
const RiskLogReport: React.FC = ({ data }: any) => {
  return (
    <>
      <div style={{ textAlign: "center" }}>
        <b style={{ fontSize: 28 }}>Risk Log</b>
      </div>
      <div style={{ padding: "20px" }}>
        <table
          style={{
            width: "80%",
            margin: "0 auto",
            borderCollapse: "collapse",
            fontFamily: "Arial, sans-serif",
            fontSize: "14px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          <thead>
            <tr>
              <th style={thStyle}>Risk</th>
              <th style={thStyle}>Impact</th>
              <th style={thStyle}>Likelihood</th>
              <th style={thStyle}>Mitigation</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr
                key={row.id}
                style={{
                  backgroundColor: row.id % 2 === 0 ? "#f9f9f9" : "white",
                }}
              >
                <td style={tdStyle}>{row.risk}</td>
                <td style={tdStyle}>{row.impact}</td>
                <td style={tdStyle}>{row.likelihood}</td>
                <td style={tdStyle}>{row.mitigation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

const thStyle: React.CSSProperties = {
  border: "1px solid #ddd",
  padding: "10px 15px",
  textAlign: "center",
  backgroundColor: "#4CAF50",
  color: "white",
};

const tdStyle: React.CSSProperties = {
  border: "1px solid #ddd",
  padding: "10px 15px",
  textAlign: "center",
};

export default RiskLogReport;
