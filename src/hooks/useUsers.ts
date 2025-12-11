import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchUsers } from "../services/api";

export const useUsers = () => {
  return useInfiniteQuery({
    queryKey: ["users-raw"],
    queryFn: ({ pageParam = 1 }) =>
      fetchUsers({ page: pageParam, results: 20 }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) =>
      allPages.flatMap(p => p.results).length < 5000
        ? allPages.length + 1
        : undefined,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};