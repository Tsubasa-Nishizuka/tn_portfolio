"use client";
import Image from "next/image";
import { User } from "@/app/dashboard/user/types";

interface DashboardMainProps { user: User; onEditProfile: () => void; }
export const DashboardMain = ({ user, onEditProfile }: DashboardMainProps) => (
  <main className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
    {/* プロフィールカード */}
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 md:col-span-2 lg:col-span-1">
      <div className="flex items-center mb-4">
        <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
          {user.avatar_url ? (
            <Image src={user.avatar_url} alt="Avatar" width={48} height={48} className="w-12 h-12 rounded-full object-cover" />
          ) : (
            <svg className="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
          )}
        </div>
        <div className="ml-4">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white">プロフィール</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">個人情報の確認・編集</p>
        </div>
      </div>
      <div className="space-y-3">
        <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"><p className="text-sm text-gray-600 dark:text-gray-400">名前</p><p className="font-medium text-gray-800 dark:text-white">{user.name}</p></div>
        <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"><p className="text-sm text-gray-600 dark:text-gray-400">メールアドレス</p><p className="font-medium text-gray-800 dark:text-white">{user.email}</p></div>
        {user.bio && <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"><p className="text-sm text-gray-600 dark:text-gray-400">自己紹介</p><p className="font-medium text-gray-800 dark:text-white">{user.bio}</p></div>}
        {user.location && <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"><p className="text-sm text-gray-600 dark:text-gray-400">所在地</p><p className="font-medium text-gray-800 dark:text-white">{user.location}</p></div>}
        {user.website && <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"><p className="text-sm text-gray-600 dark:text-gray-400">ウェブサイト</p><a href={user.website} target="_blank" className="font-medium text-green-600 dark:text-green-400 hover:underline">{user.website}</a></div>}
        <div className="flex space-x-2">
          {user.github_url && <a href={user.github_url} target="_blank" className="flex-1 bg-gray-800 text-white text-center py-2 rounded-lg hover:bg-gray-700 transition-colors text-sm">GitHub</a>}
          {user.linkedin_url && <a href={user.linkedin_url} target="_blank" className="flex-1 bg-blue-600 text-white text-center py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm">LinkedIn</a>}
        </div>
        <button onClick={onEditProfile} className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition-colors">プロフィール編集</button>
      </div>
    </div>
    {/* ダミー: 他カードは省略し、必要なら今後分割 */}
  </main>
);