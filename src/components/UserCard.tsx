import React from "react";
import type { User } from "../types";
import Calendar from "../assets/icons/calendar.svg";
import Email from "../assets/icons/email.svg";
import Location from "../assets/icons/location.svg";
import Phone from "../assets/icons/phone.svg";
import Lock from "../assets/icons/lock.svg";

interface UserCardProps {
  user: User;
}

const UserCard: React.FC<UserCardProps> = ({ user }) => {
  const fullName = `${user.name.title} ${user.name.first} ${user.name.last}`;

  return (
    <div className="relative bg-white rounded-2xl shadow-lg overflow-hidden transition-all hover:shadow-2xl cursor-pointer group">
      <div className="h-24 bg-gradient-to-r from-gray-200 to-gray-100 border-b  border-gray-300"  />


      <div className="absolute top-8 left-1/2 transform -translate-x-1/2">
        <div className="w-32 h-32 rounded-full border-8 border-white shadow-xl overflow-hidden ring-2 ring-gray-400  transition-all duration-300">
          <img
            src={user.picture.large}
            alt={fullName}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="pt-20 pb-8 px-6 text-center">
        <p className="text-sm text-gray-600">Hi, My name is</p>
        <h2 className="text-2xl font-bold text-gray-900 mt-1">{fullName}</h2>
      </div>

      <div className="bg-gray-50 px-8 py-6 flex justify-around items-center border-t border-gray-200">
        
        <img src={Calendar} alt="calander" className="size-[22px]" />
        <img src={Email} alt="calander" className="size-[22px]" />
        <img src={Location} alt="calander" className="size-[22px]" />
        <img src={Phone} alt="calander" className="size-[22px]" />
        <img src={Lock} alt="calander" className="size-[22px]" />
      </div>
    </div>
  );
};

export default UserCard;
