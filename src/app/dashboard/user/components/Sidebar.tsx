"use client";
import { useState, useEffect } from "react";
import { User, TabType } from "@/app/dashboard/user/types";

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (t: TabType) => void;
  isMenuOpen: boolean;
  setIsMenuOpen: (v: boolean) => void;
  user: User;
}
export const Sidebar = ({ activeTab, setActiveTab, isMenuOpen, setIsMenuOpen }: SidebarProps) => {
  const [opacity, setOpacity] = useState(isMenuOpen ? 1 : 0);

  useEffect(() => {
    if (isMenuOpen) {
      const timer = setTimeout(() => setOpacity(1), 0);
      return () => clearTimeout(timer);
    } else {
      setOpacity(0);
    }
  }, [isMenuOpen]);

  return (
    <div className={`bg-black shadow-lg flex flex-col transition-all duration-300 h-full max-h-screen overflow-hidden ${isMenuOpen ? 'w-64' : 'w-16'}`}>
      <div className="px-6">
        {/* Logo and toggle button */}
        {isMenuOpen && (
          <div className="flex justify-between items-center h-16 border-b border-gray-700 transition-opacity duration-800" style={{ opacity }}>
            <h1 className="text-xl font-bold text-white">tnポートフォリオ</h1>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-200 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            </button>
          </div>
        )}
        {!isMenuOpen && (
          <div className="flex justify-center items-center h-16 border-b border-gray-700">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-200 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        )}
        {/* Title */}
        {isMenuOpen && (
          <div className="my-6 transition-opacity duration-800" style={{ opacity }}>
            <h1 className="text-lg font-bold text-white">ユーザーダッシュボード</h1>
          </div>
        )}
        {/* Menu title and toggle removed */}
        {isMenuOpen && (
          <nav className="space-y-2 transition-opacity duration-800" style={{ opacity }}>
            <button onClick={() => setActiveTab('dashboard')} className={`w-full text-left px-4 py-2 rounded-lg transition-colors flex items-center ${activeTab === 'dashboard' ? 'bg-green-600 text-white' : 'text-gray-200 hover:bg-gray-700'}`}>
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
              ダッシュボード
            </button>
            <button onClick={() => setActiveTab('apps')} className={`w-full text-left px-4 py-2 rounded-lg transition-colors flex items-center ${activeTab === 'apps' ? 'bg-green-600 text-white' : 'text-gray-200 hover:bg-gray-700'}`}>
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
              アプリ
            </button>
          </nav>
        )}
      </div>
      {isMenuOpen && (
        <div className="mt-auto p-6 transition-opacity duration-800" style={{ opacity }}>
          <button onClick={() => setActiveTab('settings')} className={`w-full text-left px-4 py-2 rounded-lg transition-colors flex items-center ${activeTab === 'settings' ? 'bg-green-600 text-white' : 'text-gray-200 hover:bg-gray-700'}`}>
            <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            設定
          </button>
        </div>
      )}
    </div>
  );
};
