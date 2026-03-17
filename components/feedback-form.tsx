"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { feedbackSchema, type FeedbackInput, MESSAGE_MAX } from "@/lib/validations";
import { submitFeedback } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Loader2 } from "lucide-react";

export function FeedbackForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FeedbackInput>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: {
      name: "",
      message: "",
    },
  });

  async function onSubmit(values: FeedbackInput) {
    setIsSubmitting(true);
    try {
      await submitFeedback(values);
    } catch {
      // redirect() throws internally — no real error to surface here
      setIsSubmitting(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Your name</FormLabel>
              <FormControl>
                <Input
                  placeholder="Jane Smith"
                  autoComplete="name"
                  disabled={isSubmitting}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => {
            const count = field.value?.length ?? 0;
            const nearLimit = count >= MESSAGE_MAX * 0.9;
            return (
              <FormItem>
                <div className="flex items-baseline justify-between">
                  <FormLabel>Your message</FormLabel>
                  <span
                    className={`text-xs tabular-nums ${
                      nearLimit ? "text-destructive font-medium" : "text-muted-foreground"
                    }`}
                  >
                    {count}/{MESSAGE_MAX}
                  </span>
                </div>
                <FormControl>
                  <Textarea
                    placeholder="Tell us what's on your mind…"
                    rows={5}
                    disabled={isSubmitting}
                    className="resize-none"
                    maxLength={MESSAGE_MAX}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            );
          }}
        />

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Sending…
            </>
          ) : (
            "Send feedback"
          )}
        </Button>
      </form>
    </Form>
  );
}
