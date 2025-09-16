"use client";

interface SettingsPanelProps { onLogout: () => void; }
export const SettingsPanel = ({ onLogout }: SettingsPanelProps) => (
  <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
    <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">設定</h2>
    <div className="space-y-3">
      <button className="w-full text-left p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"><div className="text-sm font-medium text-gray-800 dark:text-gray-200">パスワード変更</div></button>
      <button className="w-full text-left p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"><div className="text-sm font-medium text-gray-800 dark:text-gray-200">通知設定</div></button>
      <button className="w-full text-left p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"><div className="text-sm font-medium text-gray-800 dark:text-gray-200">プライバシー設定</div></button>
      <button className="w-full text-left p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"><div className="text-sm font-medium text-gray-800 dark:text-gray-200">アカウント削除</div></button>
      <button onClick={onLogout} className="w-full text-left p-3 bg-red-50 dark:bg-red-900 rounded-lg hover:bg-red-100 dark:hover:bg-red-800 transition-colors"><div className="text-sm font-medium text-red-800 dark:text-red-200">ログアウト</div></button>
    </div>
  </div>
);