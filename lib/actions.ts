"use server";

import { getDb } from "@/db";
import { feedback } from "@/db/schema";
import { feedbackSchema } from "@/lib/validations";
import { seedFeedbackTasks } from "@/trigger/seed-feedback-tasks";
import { redirect } from "next/navigation";

export async function submitFeedback(data: unknown) {
  const parsed = feedbackSchema.safeParse(data);

  if (!parsed.success) {
    throw new Error("Invalid input");
  }

  const db = getDb();
  const [row] = await db
    .insert(feedback)
    .values(parsed.data)
    .returning({ id: feedback.id });

  // Trigger background job to seed workflow tasks
  await seedFeedbackTasks.trigger({ feedbackId: row.id });

  redirect(`/feedback/${row.id}`);
}
