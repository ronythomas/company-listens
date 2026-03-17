"use client";

import { useTransition } from "react";
import { updateTaskStatus, updateTaskAssignee } from "@/lib/dashboard-actions";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import type { tasks } from "@/db/schema";
import type { TaskStatus } from "@/lib/tasks";

type Task = typeof tasks.$inferSelect;

type TaskFilter = "all" | TaskStatus;

const TASK_STATUS_COLORS: Record<TaskStatus, string> = {
  pending: "bg-slate-100 text-slate-600 border-slate-200",
  in_progress: "bg-amber-100 text-amber-700 border-amber-200",
  completed: "bg-emerald-100 text-emerald-700 border-emerald-200",
};

const TASK_STATUS_LABELS: Record<TaskStatus, string> = {
  pending: "Pending",
  in_progress: "In Progress",
  completed: "Completed",
};

interface TaskListProps {
  tasks: Task[];
  filter: TaskFilter;
  onTasksChange: (tasks: Task[]) => void;
}

export function TaskList({ tasks, filter, onTasksChange }: TaskListProps) {
  const [, startTransition] = useTransition();

  const filtered =
    filter === "all" ? tasks : tasks.filter((t) => t.status === filter);

  function handleStatusChange(taskId: string, val: string) {
    const next = val as TaskStatus;
    onTasksChange(
      tasks.map((t) => (t.id === taskId ? { ...t, status: next } : t))
    );
    startTransition(() => updateTaskStatus(taskId, next));
  }

  function handleAssigneeBlur(taskId: string, value: string) {
    startTransition(() => updateTaskAssignee(taskId, value));
  }

  if (filtered.length === 0) {
    return (
      <p className="py-4 text-center text-sm text-muted-foreground">
        No tasks in this category.
      </p>
    );
  }

  return (
    <div className="space-y-2">
      {filtered.map((task) => (
        <div
          key={task.id}
          className="flex flex-wrap items-center gap-3 rounded-md border border-border bg-white px-3 py-2.5"
        >
          {/* Task name */}
          <span className="flex-1 text-sm font-medium text-foreground min-w-[160px]">
            {task.name}
          </span>

          {/* Status badge + selector */}
          <Badge
            variant="outline"
            className={`text-xs ${TASK_STATUS_COLORS[task.status as TaskStatus]}`}
          >
            {TASK_STATUS_LABELS[task.status as TaskStatus]}
          </Badge>

          <Select
            value={task.status}
            onValueChange={(val) => handleStatusChange(task.id, val)}
          >
            <SelectTrigger className="h-7 w-36 text-xs bg-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="in_progress">In Progress</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>

          {/* Assignee */}
          <Input
            className="h-7 w-36 text-xs bg-white"
            placeholder="Assign to…"
            defaultValue={task.assignedTo ?? ""}
            onBlur={(e) => handleAssigneeBlur(task.id, e.target.value)}
          />
        </div>
      ))}
    </div>
  );
}
