// src/pages/ListingPage.tsx → FINAL VERSION (copy & paste this entire file)
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import GenderFilter from "../components/GenderFilter";
import SearchInput from "../components/SearchInput";
import UserCardSkeleton from "../components/UserCardSkeleton";
import UserCard from "../components/UserCard";
import { useUsers } from "../hooks/useUsers";
import { useDebounce } from "../hooks/useDebounce";

const ListingPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const genderFromUrl =
    (searchParams.get("gender") as "male" | "female" | null) || null;
  const searchFromUrl = searchParams.get("q") || "";

  const [searchInput, setSearchInput] = useState(searchFromUrl);
  const searchTerm = useDebounce(searchInput, 300);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    error,
  } = useUsers();

  const allUsers = useMemo(
    () => data?.pages.flatMap((page) => page.results) ?? [],
    [data]
  );

  const displayedUsers = useMemo(() => {
    let list = allUsers;

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      list = list.filter((user) => {
        const name = `${user.name.first} ${user.name.last}`.toLowerCase();
        const email = user.email.toLowerCase();
        return name.includes(term) || email.includes(term);
      });
    }

    if (genderFromUrl) {
      list = list.filter((user) => user.gender === genderFromUrl);
    }

    return list;
  }, [allUsers, searchTerm, genderFromUrl]);

  useEffect(() => {
    setSearchParams((prev) => {
      const newParams = new URLSearchParams(prev);

      if (searchTerm.trim()) {
        newParams.set("q", searchTerm.trim());
      } else {
        newParams.delete("q");
      }

      if (genderFromUrl) {
        newParams.set("gender", genderFromUrl);
      } else {
        newParams.delete("gender");
      }

      return newParams;
    });
  }, [searchTerm, genderFromUrl, setSearchParams]);

  const handleGenderChange = (newGender: "male" | "female" | null) => {
    setSearchParams((prev) => {
      const newParams = new URLSearchParams(prev);

      if (newGender) {
        newParams.set("gender", newGender);
      } else {
        newParams.delete("gender");
      }

      if (searchTerm.trim()) {
        newParams.set("q", searchTerm.trim());
      }

      return newParams;
    });
  };

  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sentinelRef.current || !hasNextPage || isFetchingNextPage) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) fetchNextPage();
      },
      { rootMargin: "300px" }
    );

    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">
        Random Users
        </h1>

        <div className="flex flex-col lg:flex-row gap-8   justify-center items-center mb-12">
          <SearchInput value={searchInput} onChange={setSearchInput} />
          <GenderFilter value={genderFromUrl} onChange={handleGenderChange} />
        </div>

        {isError && (
          <div className="text-center text-red-600 text-xl mb-8">
            Failed to load users: {(error as Error)?.message}
          </div>
        )}

        {displayedUsers.length === 0 &&
          (searchTerm.trim() || genderFromUrl) &&
          !isLoading && (
            <div className="text-center py-20 text-gray-600 text-2xl">
              No users found
            </div>
          )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {isLoading &&
            Array.from({ length: 12 }).map((_, i) => (
              <UserCardSkeleton key={`load-${i}`} />
            ))}

          {displayedUsers.map((user) => (
            <Link
              key={user.login.uuid}
              to={`/profile/${user.login.uuid}`}
              state={{ user }}
              className="block"
            >
              <UserCard user={user} />
            </Link>
          ))}

          {isFetchingNextPage &&
            Array.from({ length: 8 }).map((_, i) => (
              <UserCardSkeleton key={`more-${i}`} />
            ))}
        </div>

        {(!searchTerm.trim() || displayedUsers.length >= 20) && (
          <div
            ref={sentinelRef}
            className="h-32 flex items-center justify-center text-gray-500"
          >
            {isFetchingNextPage
              ? "Loading more..."
              : hasNextPage
              ? "Scroll for more"
              : "No more users"}
          </div>
        )}
      </div>
    </div>
  );
};

export default ListingPage;
