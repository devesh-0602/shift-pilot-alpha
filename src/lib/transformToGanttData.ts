// API item from your backend
export interface ApiItem {
  comments: string;
  description: string;
  endDate: string; // e.g. "2023-10-07"
  keyActivities: string;
  owner: string;
  phase: string;
  startDate: string; // e.g. "2023-10-01"
  status: string;
}

// Helper to parse dates as plain YYYY-MM-DD (no timezone shift)
function parseDate(dateStr: string): Date {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function dateDiffInDays(start: string, end: string): number {
  const s = parseDate(start);
  const e = parseDate(end);
  return Math.max(
    1,
    Math.ceil((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24))
  );
}

// Transform API response → Gantt data
export function transformToGanttData(apiData: ApiItem[]) {
  const data: any[] = [];
  let idCounter = 1;

  // Group by phase
  const grouped = apiData.reduce((acc, item) => {
    if (!acc[item.phase]) acc[item.phase] = [];
    acc[item.phase].push(item);
    return acc;
  }, {} as Record<string, ApiItem[]>);

  // Build gantt data
  Object.entries(grouped).forEach(([phase, activities]) => {
    const projectId = idCounter++;

    const minStart = activities.reduce(
      (min, a) => (parseDate(a.startDate) < min ? parseDate(a.startDate) : min),
      parseDate(activities[0].startDate)
    );
    const maxEnd = activities.reduce(
      (max, a) => (parseDate(a.endDate) > max ? parseDate(a.endDate) : max),
      parseDate(activities[0].endDate)
    );

    const duration = dateDiffInDays(
      activities[0].startDate,
      activities[activities.length - 1].endDate
    );

    // Project (phase)
    data.push({
      id: projectId,
      text: phase,
      start_date: activities[0].startDate, // first activity start
      duration,
      progress: 0,
      open: true,
    });

    // Tasks (activities)
    activities.forEach((act) => {
      data.push({
        id: idCounter++,
        text: act.keyActivities,
        start_date: act.startDate,
        duration: dateDiffInDays(act.startDate, act.endDate),
        progress: 0,
        parent: projectId,
      });
    });
  });

  return { data, links: [] };
}
