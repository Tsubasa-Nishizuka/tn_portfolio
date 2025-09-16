"use client";
import { useState } from "react";
import { User } from "@/app/dashboard/user/types";

interface HeaderProps { user: User; onLogout: () => void; }
export const Header = ({ user, onLogout }: HeaderProps) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <header className="bg-black border-b border-gray-700 h-16 flex items-center justify-between pl-6 pr-3 relative w-full">
      <div className="flex items-center">
        <p className="text-sm text-gray-300">ようこそ、{user.name} さん！個人用機能をご利用ください。</p>
      </div>
      <div className="relative">
        <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} className="text-white hover:text-gray-300 transition-colors">
          <div className="w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
          </div>
        </button>
        {isDropdownOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10">
            <button onClick={onLogout} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">ログアウト</button>
          </div>
        )}
      </div>
    </header>
  );
};