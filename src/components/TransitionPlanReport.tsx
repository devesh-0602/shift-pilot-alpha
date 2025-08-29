import React from "react";
import { useParams } from "react-router-dom";
import { format } from "date-fns";
import ChatBot from "react-chatbotify";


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

// ✅ Type as React.FC
const TransitionPlanReport = ({ data }: any) => {
  console.log(data);
//   const flow = {
//   start: {
//     message: "Who are you?",
//     path: "end"
//   },
//   end: {
//     message: (params) => `Hi ${params.userInput}!`,
//     chatDisabled: true
//   }
// }
  return (
    <>
      <div style={{ textAlign: "center" }}>
        <b style={{ fontSize: 28 }}>Transition Plan</b>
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
              <th style={thStyle}>Phase</th>
              <th style={thStyle}>Key Activities</th>
              <th style={thStyle}>Description</th>
              <th style={thStyle}>Start Date</th>
              <th style={thStyle}>End Date</th>
              <th style={thStyle}>Owner</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Commments</th>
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
                <td style={tdStyle}>{row.phase}</td>
                <td style={tdStyle}>{row.keyActivities}</td>
                <td style={tdStyle}>{row.description}</td>
                <td style={tdStyle}>{format(row.startDate, "dd/MM/yyyy")}</td>
                <td style={tdStyle}>{format(row.endDate, "dd/MM/yyyy")} </td>
                <td style={tdStyle}>{row.owner}</td>
                <td style={tdStyle}>{row.status}</td>
                <td style={tdStyle}>{row.comments}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
          <ChatBot/>

    </>
  );
};

export default TransitionPlanReport;
