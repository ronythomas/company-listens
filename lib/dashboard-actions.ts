"use server";

import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { getDb } from "@/db";
import { feedback, tasks } from "@/db/schema";
import { getSession } from "@/lib/session";
import type { FeedbackStatus, TaskStatus } from "@/lib/tasks";

async function requireAuth() {
  const session = await getSession();
  if (!session.isLoggedIn) {
    throw new Error("Unauthorized");
  }
}

// ── Auth ─────────────────────────────────────────────────────────────────────

export async function login(username: string, password: string) {
  const validUsername = process.env.ADMIN_USERNAME ?? "admin";
  const validPassword = process.env.ADMIN_PASSWORD ?? "password";

  if (username !== validUsername || password !== validPassword) {
    return { error: "Invalid username or password" };
  }

  const session = await getSession();
  session.isLoggedIn = true;
  session.username = username;
  await session.save();

  redirect("/dashboard");
}

export async function logout() {
  const session = await getSession();
  session.destroy();
  redirect("/dashboard/login");
}

// ── Feedback ──────────────────────────────────────────────────────────────────

export async function updateFeedbackStatus(id: string, status: FeedbackStatus) {
  await requireAuth();
  const db = getDb();
  await db.update(feedback).set({ status }).where(eq(feedback.id, id));
}

export async function updateFeedbackAssignee(id: string, assignedTo: string) {
  await requireAuth();
  const db = getDb();
  await db
    .update(feedback)
    .set({ assignedTo: assignedTo.trim() || null })
    .where(eq(feedback.id, id));
}

// ── Tasks ─────────────────────────────────────────────────────────────────────

export async function updateTaskStatus(taskId: string, status: TaskStatus) {
  await requireAuth();
  const db = getDb();
  await db.update(tasks).set({ status }).where(eq(tasks.id, taskId));
}

export async function updateTaskAssignee(taskId: string, assignedTo: string) {
  await requireAuth();
  const db = getDb();
  await db
    .update(tasks)
    .set({ assignedTo: assignedTo.trim() || null })
    .where(eq(tasks.id, taskId));
}
