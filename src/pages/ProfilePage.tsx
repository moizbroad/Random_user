// src/pages/ProfilePage.tsx
import React from "react";
import { useLocation, useParams } from "react-router-dom";
import type { User } from "../types";

const ProfilePage = () => {
  const { state } = useLocation();
  const user: User = state?.user;

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <p className="text-2xl text-red-600">User not found</p>
      </div>
    );
  }

  const fullName = `${user.name.title} ${user.name.first} ${user.name.last}`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Hero */}
          <div className="h-48 bg-gradient-to-r from-green-400 to-blue-500" />

          <div className="relative px-10 pb-10">
            <div className="absolute -top-20 left-1/2 transform -translate-x-1/2">
              <img
                src={user.picture.large}
                alt={fullName}
                className="w-40 h-40 rounded-full border-8 border-white shadow-2xl"
              />
            </div>

            <div className="text-center pt-24">
              <h1 className="text-4xl font-bold text-gray-900">{fullName}</h1>
              <p className="text-xl text-gray-600 mt-2">{user.email}</p>
              <p className="text-lg text-gray-500 mt-1">
                {user.location.city}, {user.location.country} • Age{" "}
                {user.dob.age}
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-12 text-center">
              <div className="bg-gray-50 rounded-2xl p-6">
                <p className="text-3xl font-bold text-green-600">
                  {user.phone}
                </p>
                <p className="text-gray-600">Phone</p>
              </div>
              <div className="bg-gray-50 rounded-2xl p-6">
                <p className="text-3xl font-bold text-blue-600">{user.nat}</p>
                <p className="text-gray-600">Nationality</p>
              </div>
              <div className="bg-gray-50 rounded-2xl p-6">
                <p className="text-3xl font-bold text-purple-600">
                  {user.login.username}
                </p>
                <p className="text-gray-600">Username</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
