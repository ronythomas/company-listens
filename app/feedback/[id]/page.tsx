import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { feedback } from "@/db/schema";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Bookmark } from "lucide-react";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const db = getDb();
  const row = await db.query.feedback.findFirst({
    where: eq(feedback.id, id),
  });

  if (!row) return { title: "Not Found | Company Listens" };

  return { title: `Thank you, ${row.name} | Company Listens` };
}

export default async function FeedbackConfirmationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const db = getDb();
  const row = await db.query.feedback.findFirst({
    where: eq(feedback.id, id),
  });

  if (!row) notFound();

  const submittedAt = new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(row.createdAt);

  return (
    <div className="flex min-h-[calc(100vh-10rem)] flex-col items-center justify-center py-8">
      <div className="w-full max-w-lg">
        <Card className="shadow-sm">
          <CardContent className="pt-10 pb-10 px-8">
            <div className="flex flex-col items-center text-center gap-4">
              {/* Check icon */}
              <div className="flex items-center justify-center rounded-full bg-indigo-100 p-4">
                <CheckCircle2 className="h-10 w-10 text-indigo-600" />
              </div>

              {/* Heading */}
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-foreground">
                  Thank you, {row.name}!
                </h1>
                <p className="mt-2 text-muted-foreground">
                  We&apos;ve received your feedback and our team is on it.
                </p>
              </div>

              {/* Divider */}
              <div className="w-full border-t border-border my-2" />

              {/* Submitted message */}
              <div className="w-full rounded-lg bg-slate-50 border border-border p-4 text-left">
                <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Your message
                </p>
                <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
                  {row.message}
                </p>
              </div>

              {/* Status page callout */}
              <div className="w-full rounded-lg border border-indigo-100 bg-indigo-50 px-4 py-3 text-left flex gap-3">
                <Bookmark className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
                <p className="text-sm text-indigo-800">
                  <span className="font-medium">Bookmark this page.</span> You
                  can return here at any time to check the status of your
                  feedback and see any actions taken by our team.
                </p>
              </div>

              {/* Timestamp */}
              <p className="text-xs text-muted-foreground">
                Submitted on {submittedAt}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
