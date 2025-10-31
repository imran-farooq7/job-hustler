// components/job-grid.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Building2, Calendar, Clock } from "lucide-react";
import { getAllJobs } from "@/actions/job.actions";
import DeleteBtn from "./delete-btn";

export default async function JobsList({
  searchParams,
}: {
  searchParams: Promise<{
    status: string;
    q: string;
  }>;
}) {
  const { q, status } = await searchParams;
  const { jobs } = await getAllJobs({ search: q, status });
  const getStatusVariant = (status: string) => {
    switch (status.toLowerCase()) {
      case "applied":
        return "secondary";
      case "interview":
        return "default";
      case "offer":
        return "default";
      case "accepted":
        return "default";
      case "rejected":
        return "destructive";
      case "pending":
        return "outline";
      default:
        return "outline";
    }
  };

  const getModeVariant = (mode: string) => {
    switch (mode.toLowerCase()) {
      case "remote":
        return "secondary";
      case "hybrid":
        return "default";
      case "on-site":
        return "outline";
      default:
        return "outline";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "applied":
        return "📨";
      case "interview":
        return "🤝";
      case "offer":
        return "🎉";
      case "accepted":
        return "✅";
      case "rejected":
        return "❌";
      default:
        return "⏳";
    }
  };

  if (jobs.length === 0) {
    return (
      <div className="text-center py-12">
        <Building2 className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-sm font-medium text-gray-900">
          No jobs found
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          Try adjusting your search criteria or check back later for new
          opportunities.
        </p>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">
          {jobs.length} Job{jobs.length !== 1 ? "s" : ""} Found
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobs.map((job) => (
          <Card
            key={job.id}
            className="flex flex-col hover:shadow-lg transition-shadow duration-200"
          >
            <CardHeader className="pb-3">
              <div className="space-y-3">
                <CardTitle className="text-lg line-clamp-2">
                  {job.position}
                </CardTitle>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Building2 className="h-4 w-4" />
                  <span className="font-medium line-clamp-1">
                    {job.company}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <Badge variant={getModeVariant(job.mode)} className="text-xs">
                    <Clock className="h-3 w-3 mr-1" />
                    {job.mode}
                  </Badge>

                  <Badge
                    variant={getStatusVariant(job.status)}
                    className="text-xs uppercase space-x-2"
                  >
                    <p>{job.status}</p>
                    {getStatusIcon(job.status)}
                  </Badge>
                </div>
              </div>
            </CardHeader>

            <CardContent className="pb-4 flex-1">
              <div className="space-y-3 mt-auto">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  <span>Added {formatDate(job.createdAt.toDateString())}</span>
                </div>
              </div>
              <div className="space-y-3 mt-3">
                {job.location && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{job.location}</span>
                  </div>
                )}
              </div>
            </CardContent>

            <div className="p-4 pt-0 mt-auto">
              <DeleteBtn id={job.id} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
