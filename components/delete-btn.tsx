"use client";
import { useTransition } from "react";
import { Button } from "./ui/button";
import { Loader2 } from "lucide-react";
import { deleteJob } from "@/actions/job.actions";
import { toast } from "sonner";

const DeleteBtn = ({ id }: { id: number }) => {
  const [isPending, startTransition] = useTransition();
  const handleDeleteJob = () => {
    startTransition(async () => {
      const res = await deleteJob(id);
      if (res.success) {
        toast.message(res.message);
      }
      toast.message(res.message);
    });
  };
  return (
    <Button
      onClick={() => handleDeleteJob()}
      disabled={isPending}
      variant="destructive"
      size="lg"
    >
      {isPending ? <Loader2 className="animate-spin" /> : "Delete"}
    </Button>
  );
};

export default DeleteBtn;
