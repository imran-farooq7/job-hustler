// app/jobs/page.tsx
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
// import JobList from "@/components/job-list";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { getAllJobs } from "@/actions/job.actions";
import SearchForm from "@/components/search-form";
import { Suspense } from "react";

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{
    status: string;
    q: string;
  }>;
}) {
  const { q, status } = await searchParams;
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["jobs", "", "all"],
    queryFn: () => getAllJobs({}),
  });
  // Fetch initial

  return (
    <Suspense>
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-8">Browse Jobs</h1>

        <HydrationBoundary state={dehydrate(queryClient)}>
          <SearchForm />
          {/* <JobsList /> */}
        </HydrationBoundary>
      </div>
    </Suspense>
  );
}
