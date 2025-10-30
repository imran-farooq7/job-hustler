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
import JobsList from "@/components/job-list";
import Loading from "./loading";

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{
    status: string;
    q: string;
  }>;
}) {
  // Fetch initial

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">Browse Jobs</h1>

      <SearchForm />
      <Suspense fallback={<Loading />}>
        <JobsList searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
