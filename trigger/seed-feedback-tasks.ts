import { task } from "@trigger.dev/sdk/v3";
import { getDb } from "@/db";
import { tasks } from "@/db/schema";
import { TASK_NAMES } from "@/lib/tasks";

export const seedFeedbackTasks = task({
  id: "seed-feedback-tasks",
  run: async (payload: { feedbackId: string }) => {
    const db = getDb();
    await db.insert(tasks).values(
      TASK_NAMES.map((name) => ({ feedbackId: payload.feedbackId, name }))
    );
  },
});
