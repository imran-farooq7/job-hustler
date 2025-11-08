import React from "react";
import { string, number } from "zod";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ElementType;
}

const StatsCard = ({
  title,
  value,

  icon: Icon,
}: StatsCardProps) => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-2xl font-bold">{title}</CardTitle>
        <Icon className="h-6 w-6 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
      </CardContent>
    </Card>
  );
};

export default StatsCard;
