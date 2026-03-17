import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { FeedbackForm } from "@/components/feedback-form";
import { MessageSquareHeart } from "lucide-react";

export const metadata = {
  title: "Share Your Feedback | Company Listens",
};

export default function FeedbackPage() {
  return (
    <div className="flex min-h-[calc(100vh-10rem)] flex-col items-center justify-center py-8">
      <div className="w-full max-w-lg">
        {/* Hero */}
        <div className="mb-8 text-center">
          <div className="mb-4 flex justify-center">
            <span className="inline-flex items-center justify-center rounded-full bg-indigo-100 p-3">
              <MessageSquareHeart className="h-6 w-6 text-indigo-600" />
            </span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            We&apos;d love to hear from you
          </h1>
          <p className="mt-2 text-muted-foreground">
            Your feedback helps us build something better. Share your thoughts
            and we&apos;ll get back to you.
          </p>
        </div>

        {/* Form card */}
        <Card className="shadow-sm">
          <CardHeader className="pb-2" />
          <CardContent>
            <FeedbackForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
