export type Priority = "HIGH" | "MEDIUM" | "LOW";

export type DemoMission = {
  id: string;
  title: string;
  priority: Priority;
  secondsLeft: number;
};

export const demoMissions: DemoMission[] = [
  { id: "#014", title: "Design login flow", priority: "HIGH", secondsLeft: 3 * 3600 + 12 * 60 + 45 },
  { id: "#018", title: "Build filter bar", priority: "HIGH", secondsLeft: 17 * 3600 + 4 * 60 + 10 },
  { id: "#017", title: "Write API tests", priority: "MEDIUM", secondsLeft: 2 * 3600 + 30 * 60 },
];

export const demoStages = [
  { label: "ON THE PAD · TO DO", title: "Build filter bar", progress: 12, tone: "pad" },
  { label: "ASCENT · IN PROGRESS", title: "Add status switcher", progress: 58, tone: "ascent" },
  { label: "IN ORBIT · DONE", title: "Database schema", progress: 100, tone: "orbit" },
] as const;