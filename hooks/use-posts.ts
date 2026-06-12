"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { Post } from "@/types";


export function usePosts() {
  return useQuery({
    queryKey: ["posts"],
    queryFn: async () => {
      const { data } = await api.get<Post[]>(
        "https://alkyetest-738240239910.us-central1.run.app/myapp/list/",
      );
      return data;
    },
  });
}
