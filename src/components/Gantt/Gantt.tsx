//@ts-nocheck

import React, { useEffect, useRef } from "react";
import gantt from "dhtmlx-gantt";
import "dhtmlx-gantt/codebase/dhtmlxgantt.css";

interface GanttProps {
  tasks: { data: any[]; links: any[] };
}

const Gantt: React.FC<GanttProps> = ({ tasks }: any) => {
  const ganttContainer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ganttContainer.current) {
      gantt.config.xml_date = "%Y-%m-%d"; // ✅ tells Gantt to treat your dates as YYYY-MM-DD

      gantt.init(ganttContainer.current);
      gantt.clearAll();
      gantt.parse(tasks);
    }
    return () => {
      gantt.clearAll();
    };
  }, [tasks]);

  return (
    <div ref={ganttContainer} style={{ width: "100%", height: "500px" }} />
  );
};

export default Gantt;
