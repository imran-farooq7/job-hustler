"use server";

import { CreateJobFormValues } from "@/components/create-job-form";
import prisma from "@/prisma/prisma";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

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
