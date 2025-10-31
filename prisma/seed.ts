import { auth } from "@clerk/nextjs/server";
import { jobs } from "./jobs";
import prisma from "./prisma";

export async function main() {
  for (const job of jobs) {
    await prisma.job.create({
      data: { ...job, clerkId: "user_344QUYE9cUYHpdJ799IOxrJ1lex" },
    });
  }
}

main();
