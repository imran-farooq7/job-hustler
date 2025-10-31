"use server";

import { CreateJobFormValues } from "@/components/create-job-form";
import prisma from "@/prisma/prisma";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { AllJobsAction } from "@/lib/types";
import { Job } from "@prisma/client";
import { refresh } from "next/cache";

const checkAuthUser = async () => {
  const { userId } = await auth();
  if (!userId) redirect("/");
  return userId;
};
export const createJob = async (data: CreateJobFormValues) => {
  const userId = await checkAuthUser();
  try {
    const job = await prisma.job.create({
      data: {
        company: data.company,
        mode: data.jobMode,
        position: data.position,
        status: data.jobStatus,
        location: data.location,
        clerkId: userId,
      },
    });
    return {
      success: true,
      message: "job created successfully",
    };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      message: "failed to create job",
    };
  }
};
export const getAllJobs = async ({
  search,
  status,
}: AllJobsAction): Promise<{ jobs: Job[] }> => {
  const userId = await checkAuthUser();
  try {
    if (search) {
      const jobs: Job[] = await prisma.job.findMany({
        where: {
          clerkId: userId,
          OR: [
            {
              position: {
                contains: search,
              },
            },
            {
              company: {
                contains: search,
              },
            },
          ],
        },
      });
      return {
        jobs,
      };
    } else if (status && status !== "all") {
      const jobs: Job[] = await prisma.job.findMany({
        where: {
          clerkId: userId,
          status,
          OR: [
            {
              position: {
                contains: search,
              },
            },
            {
              company: {
                contains: search,
              },
            },
          ],
        },
      });
      return {
        jobs,
      };
    }
    const jobs: Job[] = await prisma.job.findMany({
      where: {
        clerkId: userId,
      },
    });
    return {
      jobs,
    };
  } catch (error) {
    console.log(error);
    return {
      jobs: [],
    };
  }
};
export const deleteJob = async (id: number) => {
  const userId = await checkAuthUser();
  try {
    await prisma.job.delete({
      where: {
        id,
        clerkId: userId,
      },
    });
    refresh();
    return {
      success: true,
      message: "job deleted successfully",
    };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      message: "Failed to delete job",
    };
  }
};
export const fetchStats = async () => {
  const userId = await checkAuthUser();
  try {
    const stats = await prisma.job.groupBy({
      where: {
        clerkId: userId,
      },
      by: ["status"],
      _count: {
        status: true,
      },
    });
    const stat = stats.reduce((acc, sta) => {
      acc[sta.status] = sta._count.status;
      return acc;
    }, {} as Record<string, number>);
    return stat;
  } catch (error) {
    console.log(error);
  }
};
