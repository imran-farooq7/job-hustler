import { fetchStats } from "@/actions/job.actions";
import { Calendar, DoorClosedIcon, DoorOpenIcon, Target } from "lucide-react";
import StatsCard from "./stats-card";

const StatsContainer = async () => {
  const statsData = await fetchStats();

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatsCard
        title="Closed"
        value={statsData?.Closed!}
        icon={DoorClosedIcon}
      />
      <StatsCard
        title="Interviews"
        value={statsData?.interview!}
        icon={Target}
      />
      <StatsCard
        title="Open"
        value={`${statsData?.Open!}`}
        icon={DoorOpenIcon}
      />
      <StatsCard title="Pending" value={statsData?.Pending!} icon={Calendar} />
    </div>
  );
};

export default StatsContainer;
