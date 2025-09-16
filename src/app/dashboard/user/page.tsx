"use client";

import { Suspense } from 'react';
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardMain } from './components/DashboardMain';
import { AppsGrid } from './components/AppsGrid';
import { AirReportEditor } from './components/AirReportEditor';
import { SettingsPanel } from './components/SettingsPanel';
import { User, TabType } from '@/app/dashboard/user/types';

function UserDashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editForm, setEditForm] = useState({
    name: '',
    avatar_url: '',
    bio: '',
    phone: '',
    website: '',
    location: '',
    birth_date: '',
    github_url: '',
    linkedin_url: ''
  });
  const [isUpdating, setIsUpdating] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  // クエリパラメータから初期タブを取得
  const initialTab = (searchParams.get('tab') as TabType) || 'dashboard';
  const [activeTab, setActiveTab] = useState<TabType>(initialTab);

  // タブ変更時にURLを更新する関数
  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    const newSearchParams = new URLSearchParams(searchParams.toString());
    newSearchParams.set('tab', tab);
    router.replace(`?${newSearchParams.toString()}`, { scroll: false });
  };

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch('/api/auth/verify');
        if (response.ok) {
          const data = await response.json();
          if (data.user && data.user.role === 'user') {
            setUser(data.user);
            // フォームに現在の値を設定
            setEditForm({
              name: data.user.name || '',
              avatar_url: data.user.avatar_url || '',
              bio: data.user.bio || '',
              phone: data.user.phone || '',
              website: data.user.website || '',
              location: data.user.location || '',
              birth_date: data.user.birth_date || '',
              github_url: data.user.github_url || '',
              linkedin_url: data.user.linkedin_url || ''
            });
          } else {
            router.push('/signin?message=ユーザー権限が必要です');
          }
        } else {
          router.push('/signin?message=ログインが必要です');
        }
      } catch (error) {
        console.error('Authentication error:', error);
        router.push('/signin?message=認証に失敗しました');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [router]);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch (error) {
      console.error('Logout error:', error);
    }
    localStorage.removeItem('user');
    router.push('/');
  };

  const handleEditProfile = () => {
    setIsEditModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsEditModalOpen(false);
    // フォームをリセット
    if (user) {
      setEditForm({
        name: user.name || '',
        avatar_url: user.avatar_url || '',
        bio: user.bio || '',
        phone: user.phone || '',
        website: user.website || '',
        location: user.location || '',
        birth_date: user.birth_date || '',
        github_url: user.github_url || '',
        linkedin_url: user.linkedin_url || ''
      });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setEditForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUpdating(true);

    try {
      const response = await fetch('/api/user/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(editForm),
      });

      if (response.ok) {
        const updatedUser = await response.json();
        setUser(updatedUser.user);
        setIsEditModalOpen(false);
        // 成功メッセージを表示（オプション）
        alert('プロフィールが正常に更新されました！');
      } else {
        const errorData = await response.json();
        alert(`エラー: ${errorData.message || 'プロフィールの更新に失敗しました'}`);
      }
    } catch (error) {
      console.error('Profile update error:', error);
      alert('プロフィールの更新中にエラーが発生しました');
    } finally {
      setIsUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">認証確認中...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="h-screen w-screen overflow-hidden bg-white flex">
      {/* Sidebar 固定領域 */}
      <div className="h-full">
        <Sidebar activeTab={activeTab} setActiveTab={handleTabChange} isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} user={user} />
      </div>
      {/* 右側メインラッパ */}
      <div className="flex-1 h-full flex flex-col">
        {/* Header を固定 (sticky) */}
  <div className="sticky top-0 z-20 bg-white shadow-sm h-16 flex items-center w-full">
          <Header user={user} onLogout={handleLogout} />
        </div>
        {/* スクロール可能コンテンツ */}
  <div className={`flex-1 bg-white ${activeTab === 'air-report' ? 'overflow-hidden' : 'overflow-auto p-8'}`}>
            {activeTab === 'dashboard' && <DashboardMain user={user} onEditProfile={handleEditProfile} />}
            {activeTab === 'apps' && <AppsGrid onSelectApp={(k) => handleTabChange(k as TabType)} />}
            {activeTab === 'air-report' && <AirReportEditor isMenuOpen={isMenuOpen} />}
            {activeTab === 'settings' && <SettingsPanel onLogout={handleLogout} />}
            {isEditModalOpen && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-gray-800 dark:text-white">プロフィール編集</h2>
                    <button
                      onClick={handleCloseModal}
                      className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  <form onSubmit={handleUpdateProfile} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          名前 *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={editForm.name}
                          onChange={handleInputChange}
                          required
                          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        />
                      </div>

                      <div>
                        <label htmlFor="location" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          所在地
                        </label>
                        <input
                          type="text"
                          id="location"
                          name="location"
                          value={editForm.location}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                          placeholder="東京都渋谷区"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="bio" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        自己紹介
                      </label>
                      <textarea
                        id="bio"
                        name="bio"
                        value={editForm.bio}
                        onChange={handleInputChange}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        placeholder="あなたについて簡単に教えてください..."
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          電話番号
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={editForm.phone}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                          placeholder="090-1234-5678"
                        />
                      </div>

                      <div>
                        <label htmlFor="birth_date" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          生年月日
                        </label>
                        <input
                          type="date"
                          id="birth_date"
                          name="birth_date"
                          value={editForm.birth_date}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="avatar_url" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        アバター画像URL
                      </label>
                      <input
                        type="url"
                        id="avatar_url"
                        name="avatar_url"
                        value={editForm.avatar_url}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        placeholder="https://example.com/avatar.jpg"
                      />
                    </div>

                    <div>
                      <label htmlFor="website" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        ウェブサイト
                      </label>
                      <input
                        type="url"
                        id="website"
                        name="website"
                        value={editForm.website}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        placeholder="https://example.com"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="github_url" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          GitHub URL
                        </label>
                        <input
                          type="url"
                          id="github_url"
                          name="github_url"
                          value={editForm.github_url}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                          placeholder="https://github.com/username"
                        />
                      </div>

                      <div>
                        <label htmlFor="linkedin_url" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          LinkedIn URL
                        </label>
                        <input
                          type="url"
                          id="linkedin_url"
                          name="linkedin_url"
                          value={editForm.linkedin_url}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                          placeholder="https://linkedin.com/in/username"
                        />
                      </div>
                    </div>

                    <div className="flex space-x-3 pt-4">
                      <button
                        type="button"
                        onClick={handleCloseModal}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700 transition-colors"
                      >
                        キャンセル
                      </button>
                      <button
                        type="submit"
                        disabled={isUpdating}
                        className="flex-1 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        {isUpdating ? '更新中...' : '更新'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">読み込み中...</p>
        </div>
      </div>
    }>
      <UserDashboard />
    </Suspense>
  );
}
