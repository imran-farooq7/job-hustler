import { fetchChartsInfo } from "@/actions/job.actions";
import Loading from "@/app/(dashboard)/jobs/loading";
import { Suspense } from "react";
import ChartsData from "./charts-data";
const ChartContainer = async () => {
  const jobs = await fetchChartsInfo();
  //   console.log(jobs);

  return <ChartsData data={jobs!} />;
};

export default ChartContainer;
