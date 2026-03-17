import type { feedback, tasks } from "@/db/schema";
import { FeedbackRow } from "@/components/dashboard/feedback-row";

type Feedback = typeof feedback.$inferSelect;
type Task = typeof tasks.$inferSelect;

export type FeedbackWithTasks = Feedback & { tasks: Task[] };

interface FeedbackTableProps {
  items: FeedbackWithTasks[];
}

export function FeedbackTable({ items }: FeedbackTableProps) {
  if (items.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-white py-16 text-center shadow-sm">
        <p className="text-sm text-muted-foreground">No feedback submitted yet.</p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-border bg-white shadow-sm overflow-hidden">
      {/* Table header */}
      <div className="hidden grid-cols-[2fr_3fr_1fr_1fr_1fr_1fr] gap-4 border-b border-border bg-slate-50 px-4 py-3 text-xs font-medium uppercase tracking-wide text-muted-foreground sm:grid">
        <span>Submitted by</span>
        <span>Message</span>
        <span>Status</span>
        <span>Assigned to</span>
        <span>Tasks</span>
        <span>Date</span>
      </div>

      <div className="divide-y divide-border">
        {items.map((item) => (
          <FeedbackRow key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
