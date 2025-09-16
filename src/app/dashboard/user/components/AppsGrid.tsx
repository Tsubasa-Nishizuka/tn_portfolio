"use client";

import { AppKey } from "@/app/dashboard/user/types";

interface AppsGridProps { onSelectApp: (k: AppKey) => void; }
export const AppsGrid = ({ onSelectApp }: AppsGridProps) => (
  <div className="bg-white p-6">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-14">
      <div onClick={() => onSelectApp('air-report')} className="aspect-square flex flex-col items-center cursor-pointer hover:scale-105 transition-transform">
        <div className="w-full h-full bg-blue-100 rounded-4xl flex items-center justify-center mb-4 shadow-sm">
          <svg className="w-32 h-32 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
        </div>
        <h3 className="text-xl font-bold text-gray-800 text-center">Air Report</h3>
      </div>
      {/* 他アプリアイコン省略 */}
    </div>
  </div>
);