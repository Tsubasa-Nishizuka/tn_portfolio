"use client";
import { User } from "../types";

interface DashboardHeaderProps { user: User; onLogout: () => void; }
export const DashboardHeader = ({ user, onLogout }: DashboardHeaderProps) => (
  <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6 shadow-sm">
    <div className="flex items-center">
      <div className="w-9 h-9 rounded-full bg-green-100 flex items-center justify-center mr-3">
        <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
      </div>
      <div>
        <h1 className="text-lg font-bold text-gray-800">ユーザーダッシュボード</h1>
        <p className="text-sm text-gray-600">ようこそ、{user.name} さん！個人用機能をご利用ください。</p>
      </div>
    </div>
    <button onClick={onLogout} className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors text-sm">ログアウト</button>
  </header>
);