// app/stats/page.tsx
import ChartContainer from "@/components/chart-container";
import StatsContainer from "@/components/stats-container";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Suspense } from "react";
import Loading from "../jobs/loading";

export default function StatsPage() {
  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          Application Statistics
        </h1>
        <p className="text-muted-foreground">
          Track your job application progress and performance metrics
        </p>
      </div>

      {/* Stats Cards Grid */}
      <Suspense fallback={<Loading />}>
        <StatsContainer />
      </Suspense>

      {/* Charts Section */}
      <div>
        <Suspense fallback={<Loading />}>
          <Card>
            <CardHeader className="mt-5">
              <CardTitle>Monthly Applications</CardTitle>
            </CardHeader>
            <CardContent>
              {/* Chart render here */}

              <ChartContainer />
            </CardContent>
          </Card>
        </Suspense>
      </div>
    </div>
  );
}

// Stats Card Component

// Trend Item Component
interface TrendItemProps {
  label: string;
  value: string;
  change: string;
}

function TrendItem({ label, value, change }: TrendItemProps) {
  const isPositive = change.startsWith("+");
  const isNegative = change.startsWith("-");

  return (
    <div className="flex items-center justify-between">
      <span className="text-sm font-medium">{label}</span>
      <div className="flex items-center space-x-2">
        <span className="text-sm">{value}</span>
        <span
          className={`text-xs ${
            isPositive
              ? "text-green-600 dark:text-green-400"
              : isNegative
              ? "text-red-600 dark:text-red-400"
              : "text-muted-foreground"
          }`}
        >
          {change}
        </span>
      </div>
    </div>
  );
}
