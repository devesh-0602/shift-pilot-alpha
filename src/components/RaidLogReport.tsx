import React from "react";
import { format } from "date-fns";

interface RaidLogReportProps {
  data: {
    id: number;
    workstream: string;
    status: string;
    type: string;
    description: string;
    priority: string;
    owner: string;
    dueDate: string;
    overallStatus: string;
    comments: string;
  }[];
}

const RaidLogReport: React.FC<RaidLogReportProps> = ({ data }) => {
  if (!data || data.length === 0) {
    return <div style={{ textAlign: "center" }}>No data available</div>;
  }

  return (
    <>
      <div style={{ textAlign: "center" }}>
        <b style={{ fontSize: 28 }}>RAID Log</b>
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
              <th style={thStyle}>ID</th>
              <th style={thStyle}>Workstream</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Type</th>
              <th style={thStyle}>Description</th>
              <th style={thStyle}>Priority</th>
              <th style={thStyle}>Owner</th>
              <th style={thStyle}>Due Date</th>
              <th style={thStyle}>Overall Status</th>
              <th style={thStyle}>Comments</th>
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
                <td style={tdStyle}>{row.id}</td>
                <td style={tdStyle}>{row.workstream}</td>
                <td style={tdStyle}>{row.status}</td>
                <td style={tdStyle}>{row.type}</td>
                <td style={tdStyle}>{row.description}</td>
                <td style={tdStyle}>{row.priority}</td>
                <td style={tdStyle}>{row.owner}</td> {/* ✅ fixed */}
                <td style={tdStyle}>{format(row.dueDate, "dd/MM/yyyy")}</td>
                <td style={tdStyle}>{row.overallStatus}</td>
                <td style={tdStyle}>{row.comments}</td>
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

export default RaidLogReport;
