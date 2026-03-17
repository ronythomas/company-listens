"use client";

import { useState, useTransition } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import {
  updateFeedbackStatus,
  updateFeedbackAssignee,
} from "@/lib/dashboard-actions";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { TaskList } from "@/components/dashboard/task-list";
import type { FeedbackWithTasks } from "@/components/dashboard/feedback-table";
import type { FeedbackStatus, TaskStatus } from "@/lib/tasks";
import { FEEDBACK_STATUS_LABELS } from "@/lib/tasks";

const STATUS_VARIANTS: Record<
  FeedbackStatus,
  "default" | "secondary" | "outline"
> = {
  open: "default",
  in_progress: "secondary",
  resolved: "outline",
};

const STATUS_COLORS: Record<FeedbackStatus, string> = {
  open: "bg-sky-100 text-sky-700 border-sky-200",
  in_progress: "bg-amber-100 text-amber-700 border-amber-200",
  resolved: "bg-emerald-100 text-emerald-700 border-emerald-200",
};

type TaskFilter = "all" | TaskStatus;

interface FeedbackRowProps {
  item: FeedbackWithTasks;
}

export function FeedbackRow({ item }: FeedbackRowProps) {
  const [expanded, setExpanded] = useState(false);
  const [status, setStatus] = useState<FeedbackStatus>(
    item.status as FeedbackStatus
  );
  const [assignedTo, setAssignedTo] = useState(item.assignedTo ?? "");
  const [taskFilter, setTaskFilter] = useState<TaskFilter>("all");
  const [tasks, setTasks] = useState(item.tasks);
  const [, startTransition] = useTransition();

  const completedCount = tasks.filter((t) => t.status === "completed").length;
  const submittedAt = new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
  }).format(item.createdAt);

  function handleStatusChange(val: string) {
    const next = val as FeedbackStatus;
    setStatus(next);
    startTransition(() => updateFeedbackStatus(item.id, next));
  }

  function handleAssigneeBlur() {
    startTransition(() => updateFeedbackAssignee(item.id, assignedTo));
  }

  return (
    <div>
      {/* Row summary */}
      <button
        className="w-full text-left"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
      >
        <div className="grid grid-cols-1 gap-2 px-4 py-3 hover:bg-slate-50 transition-colors sm:grid-cols-[2fr_3fr_1fr_1fr_1fr_1fr] sm:items-center sm:gap-4">
          <span className="font-medium text-sm text-foreground">{item.name}</span>
          <span className="text-sm text-muted-foreground line-clamp-1">
            {item.message}
          </span>
          <span>
            <Badge
              variant="outline"
              className={`text-xs ${STATUS_COLORS[status]}`}
            >
              {FEEDBACK_STATUS_LABELS[status]}
            </Badge>
          </span>
          <span className="text-sm text-muted-foreground">
            {item.assignedTo ?? <span className="italic">Unassigned</span>}
          </span>
          <span className="text-sm text-muted-foreground">
            {completedCount}/{tasks.length}
          </span>
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">{submittedAt}</span>
            {expanded ? (
              <ChevronUp className="h-4 w-4 text-muted-foreground" />
            ) : (
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            )}
          </div>
        </div>
      </button>

      {/* Expanded detail panel */}
      {expanded && (
        <div
          className="border-t border-border bg-slate-50 px-4 py-5 space-y-5"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Feedback controls */}
          <div className="flex flex-wrap gap-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-muted-foreground">
                Status
              </label>
              <Select value={status} onValueChange={handleStatusChange}>
                <SelectTrigger className="h-8 w-40 bg-white text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="in_progress">In Progress</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-muted-foreground">
                Assigned to
              </label>
              <Input
                className="h-8 w-44 bg-white text-sm"
                placeholder="Employee name"
                value={assignedTo}
                onChange={(e) => setAssignedTo(e.target.value)}
                onBlur={handleAssigneeBlur}
              />
            </div>
          </div>

          {/* Submitted message */}
          <div>
            <p className="mb-1 text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Message
            </p>
            <p className="text-sm text-foreground whitespace-pre-wrap rounded-md border border-border bg-white p-3">
              {item.message}
            </p>
          </div>

          {/* Task filter tabs */}
          <div>
            <div className="mb-3 flex items-center gap-1 border-b border-border">
              {(["all", "in_progress", "completed", "pending"] as const).map(
                (f) => {
                  const labels: Record<string, string> = {
                    all: "All",
                    pending: "Pending",
                    in_progress: "In Progress",
                    completed: "Completed",
                  };
                  return (
                    <button
                      key={f}
                      onClick={() => setTaskFilter(f)}
                      className={`pb-2 px-3 text-sm font-medium transition-colors border-b-2 -mb-px ${
                        taskFilter === f
                          ? "border-indigo-600 text-indigo-600"
                          : "border-transparent text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {labels[f]}
                    </button>
                  );
                }
              )}
            </div>

            <TaskList
              tasks={tasks}
              filter={taskFilter}
              onTasksChange={setTasks}
            />
          </div>
        </div>
      )}
    </div>
  );
}
