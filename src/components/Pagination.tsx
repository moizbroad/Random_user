// src/components/Pagination.tsx
import React from "react";

interface PaginationProps {
  hasMore: boolean;
  loading: boolean;
  onLoadMore: () => void;
}

const Pagination: React.FC<PaginationProps> = ({ hasMore, loading, onLoadMore }) => {
  if (!hasMore) return null;

  return (
    <div className="flex justify-center mt-12">
      <button
        onClick={onLoadMore}
        disabled={loading}
        className="px-10 py-4 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-lg"
      >
        {loading ? "Loading..." : "Load More Users"}
      </button>
    </div>
  );
};

export default Pagination;