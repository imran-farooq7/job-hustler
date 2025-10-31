import { fetchStats } from "@/actions/job.actions";

const StatsPage = async () => {
  await fetchStats();
  return <div>StatsPage</div>;
};

export default StatsPage;
