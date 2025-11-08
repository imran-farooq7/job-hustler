"use client";
import {
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Bar,
  BarChart,
} from "recharts";

const monthlyData = [
  { month: "Jan", applications: 12, interviews: 3 },
  { month: "Feb", applications: 18, interviews: 5 },
  { month: "Mar", applications: 15, interviews: 4 },
  { month: "Apr", applications: 22, interviews: 6 },
  { month: "May", applications: 19, interviews: 7 },
  { month: "Jun", applications: 25, interviews: 8 },
];
const ChartsData = ({
  data,
}: {
  data: {
    date: string;
    count: number;
  }[];
}) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="count" fill="#8884d8" name="Applications" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default ChartsData;
