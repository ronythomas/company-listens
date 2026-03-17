import { getDb } from "@/db";
import { feedback, tasks } from "@/db/schema";
import { FeedbackTable } from "@/components/dashboard/feedback-table";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const db = getDb();

  const [feedbackRows, allTasks] = await Promise.all([
    db.select().from(feedback).orderBy(feedback.createdAt),
    db.select().from(tasks),
  ]);

  // Group tasks by feedbackId
  const tasksByFeedback = allTasks.reduce<Record<string, typeof allTasks>>(
    (acc, task) => {
      if (!acc[task.feedbackId]) acc[task.feedbackId] = [];
      acc[task.feedbackId].push(task);
      return acc;
    },
    {}
  );

  const items = feedbackRows.map((row) => ({
    ...row,
    tasks: tasksByFeedback[row.id] ?? [],
  }));

  const total = items.length;
  const open = items.filter((i) => i.status === "open").length;
  const inProgress = items.filter((i) => i.status === "in_progress").length;
  const resolved = items.filter((i) => i.status === "resolved").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Feedback</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage and track all submitted feedback.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Total", value: total, color: "text-foreground" },
          { label: "Open", value: open, color: "text-sky-600" },
          { label: "In Progress", value: inProgress, color: "text-amber-600" },
          { label: "Resolved", value: resolved, color: "text-emerald-600" },
        ].map(({ label, value, color }) => (
          <div
            key={label}
            className="rounded-lg border border-border bg-white p-4 shadow-sm"
          >
            <p className="text-xs font-medium text-muted-foreground">{label}</p>
            <p className={`mt-1 text-2xl font-bold ${color}`}>{value}</p>
          </div>
        ))}
      </div>

      <FeedbackTable items={items} />
    </div>
  );
}
