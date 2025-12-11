import React from "react";

interface UserCardSkeletonProps {
  count?: number;
}

const UserCardSkeleton: React.FC<UserCardSkeletonProps> = ({ count = 1 }) => {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <div
          key={`skeleton-${i}`}
          className="relative bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse"
        >
          <div className="h-24 bg-gradient-to-r from-gray-200 to-gray-300" />

          <div className="absolute top-8 left-1/2 -translate-x-1/2">
            <div className="w-32 h-32 rounded-full bg-gray-300 border-8 border-white shadow-xl" />
          </div>

          <div className="pt-20 pb-8 px-6 text-center space-y-3">
            <div className="h-8 bg-gray-300 rounded-lg w-64 mx-auto" />
            <div className="h-5 bg-gray-200 rounded w-48 mx-auto" />
          </div>

          <div className="bg-gray-50 px-8 py-6 flex justify-around items-center border-t border-gray-200">
            {[...Array(6)].map((_, idx) => (
              <div
                key={idx}
                className="w-10 h-10 bg-gray-300 rounded-full"
              />
            ))}
          </div>
        </div>
      ))}
    </>
  );
};

export default UserCardSkeleton;