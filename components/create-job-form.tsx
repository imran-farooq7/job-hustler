"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { createJob } from "@/actions/job.actions";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

// Form validation schema
const formSchema = z.object({
  position: z.string().min(2, {
    message: "Position must be at least 2 characters.",
  }),
  company: z.string().min(2, {
    message: "Company must be at least 2 characters.",
  }),
  location: z.string().min(2, {
    message: "Location must be at least 2 characters.",
  }),
  jobStatus: z.string({
    error: "Please select a job status.",
  }),
  jobMode: z.string({
    error: "Please select a job mode.",
  }),
});

export type CreateJobFormValues = z.infer<typeof formSchema>;

export function CreateJobForm() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const { mutate, isPending } = useMutation({
    mutationFn: (data: CreateJobFormValues) => createJob(data),
    onSuccess: (data) => {
      if (!data.success) {
        toast.message(data.message);
        return;
      }
      toast.message(data.message);
      queryClient.invalidateQueries({ queryKey: ["jobs"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
      queryClient.invalidateQueries({ queryKey: ["jobs"] });
      router.push("/jobs");
    },
  });
  // Initialize form
  const form = useForm<CreateJobFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      position: "",
      company: "",
      location: "",
      jobStatus: "",
      jobMode: "",
    },
  });
  const onSubmit = (data: CreateJobFormValues) => {
    mutate(data);
  };
  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-6 pt-5 mx-auto max-w-md"
      >
        {/* Position Field */}
        <FormField
          control={form.control}
          name="position"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Position</FormLabel>
              <FormControl>
                <Input
                  placeholder="e.g. Senior Frontend Developer"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                The job title or position you&apos;re hiring for.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Company Field */}
        <FormField
          control={form.control}
          name="company"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Company</FormLabel>
              <FormControl>
                <Input placeholder="e.g. Acme Inc." {...field} />
              </FormControl>
              <FormDescription>
                The company offering this position.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Location Field */}
        <FormField
          control={form.control}
          name="location"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Location</FormLabel>
              <FormControl>
                <Input placeholder="e.g. New York, NY" {...field} />
              </FormControl>
              <FormDescription>Where this position is based.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Job Status Field */}
        <FormField
          control={form.control}
          name="jobStatus"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Job Status</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a job status" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="on-hold">On Hold</SelectItem>
                </SelectContent>
              </Select>
              <FormDescription>
                Current status of this job posting.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Job Mode Field */}
        <FormField
          control={form.control}
          name="jobMode"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Job Mode</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a job mode" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="remote">Remote</SelectItem>
                  <SelectItem value="hybrid">Hybrid</SelectItem>
                  <SelectItem value="onsite">On-site</SelectItem>
                  <SelectItem value="flexible">Flexible</SelectItem>
                </SelectContent>
              </Select>
              <FormDescription>
                The working arrangement for this position.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full">
          {isPending ? (
            <span className="flex gap-2">
              <Loader2 className="animate-spin" />
              Please wait...
            </span>
          ) : (
            "Create job"
          )}
        </Button>
      </form>
    </Form>
  );
}
