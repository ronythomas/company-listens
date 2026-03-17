export const TASK_NAMES = [
  "Send acknowledgment email",
  "Send message to Slack channel",
  "Update action taken by employee",
  "Complete task",
  "Send update to user",
] as const;

export type TaskName = (typeof TASK_NAMES)[number];

export type FeedbackStatus = "open" | "in_progress" | "resolved";
export type TaskStatus = "pending" | "in_progress" | "completed";

export const FEEDBACK_STATUS_LABELS: Record<FeedbackStatus, string> = {
  open: "Open",
  in_progress: "In Progress",
  resolved: "Resolved",
};

export const TASK_STATUS_LABELS: Record<TaskStatus, string> = {
  pending: "Pending",
  in_progress: "In Progress",
  completed: "Completed",
};
