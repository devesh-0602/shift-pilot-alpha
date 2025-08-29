import React, { useState } from "react";
import Gantt from "./Gantt";
import {
  parseISO,
  format,
  differenceInCalendarDays,
  min as minDate,
  max as maxDate,
} from "date-fns";

const GanttChart = ({ data }: any) => {
  interface ApiItem {
    comments: string;
    description: string;
    endDate: string; // ISO string: "2023-10-07"
    keyActivities: string;
    owner: string;
    phase: string;
    startDate: string; // ISO string: "2023-10-01"
    status: string;
  }

  // ✅ calculate days diff safely with date-fns
  function dateDiffInDays(start: string, end: string): number {
    const s = parseISO(start);
    const e = parseISO(end);
    return Math.max(1, differenceInCalendarDays(e, s) + 1); // ✅ inclusive
  }

  function transformToGanttData(apiData: ApiItem[]) {
    const data: any[] = [];
    let idCounter = 1;

    // Group by phase
    const grouped = apiData.reduce((acc, item) => {
      if (!acc[item.phase]) acc[item.phase] = [];
      acc[item.phase].push(item);
      return acc;
    }, {} as Record<string, ApiItem[]>);

    // Build Gantt data
    Object.entries(grouped).forEach(([phase, activities]) => {
      const projectId = idCounter++;

      // ✅ find earliest start and latest end
      const minStart = minDate(activities.map((a) => parseISO(a.startDate)));
      const maxEnd = maxDate(activities.map((a) => parseISO(a.endDate)));

      const duration = dateDiffInDays(
        format(minStart, "yyyy-MM-dd"),
        format(maxEnd, "yyyy-MM-dd")
      );

      // ✅ Phase (project)
      data.push({
        id: projectId,
        text: phase,
        start_date: format(minStart, "yyyy-MM-dd"), // keep format safe
        duration,
        progress: 0,
      });

      // ✅ Tasks (activities)
      activities.forEach((act) => {
        data.push({
          id: idCounter++,
          text: act.keyActivities,
          start_date: format(parseISO(act.startDate), "yyyy-MM-dd"),
          duration: dateDiffInDays(act.startDate, act.endDate),
          progress: 0,
          parent: projectId,
        });
      });
    });

    return { data, links: [] };
  }

  const [ganttData] = useState(transformToGanttData(data));

  return (
    <div>
      <Gantt tasks={ganttData || []} />
    </div>
  );
};

export default GanttChart;
