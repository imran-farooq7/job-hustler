// components/search-form.tsx
"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const SearchForm = () => {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let params = new URLSearchParams();
    if (query) params.set("q", query);
    if (status) params.set("status", status);

    router.push(`/jobs?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-4 mb-8">
      <Input
        type="text"
        placeholder="Job title, keywords..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="flex-1"
      />

      <Select value={status} onValueChange={setStatus} defaultValue={status}>
        <SelectTrigger className="w-[200px]">
          <SelectValue placeholder="all" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">all</SelectItem>
          <SelectItem value="pending">pending</SelectItem>
          <SelectItem value="interview">interview</SelectItem>
          <SelectItem value="declined">declined</SelectItem>
        </SelectContent>
      </Select>

      <Button type="submit">Search</Button>
    </form>
  );
};
export default SearchForm;
