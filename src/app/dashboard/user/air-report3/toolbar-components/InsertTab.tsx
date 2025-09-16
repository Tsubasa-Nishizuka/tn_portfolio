import React from 'react';

interface InsertTabProps {
  isPreviewMode: boolean;
  isPageBreakEnabled: boolean;
  onInsertPageBreak: () => void;
  totalPages: number;
  currentPage: number;
  onDeletePage: () => void;
}

export const InsertTab: React.FC<InsertTabProps> = ({
  isPreviewMode,
  isPageBreakEnabled,
  onInsertPageBreak,
  totalPages,
  currentPage,
  onDeletePage,
}) => {
  return (
    <div className="flex items-start gap-4 p-0">
      {/* 改ページ */}
      <button
        className={`flex flex-col gap-1 h-16 justify-between items-center px-3 py-2.5 bg-gray-200 text-gray-800 rounded-md transition-colors shadow-sm border-t border-gray-300 ${!isPageBreakEnabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-300'}`}
        disabled={!isPageBreakEnabled}
        title={!isPageBreakEnabled ? "改ページを挿入するにはエディタにフォーカスしてカーソルを配置してください" : "改ページを挿入"}
        onClick={() => isPageBreakEnabled && onInsertPageBreak()}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0012 2.414L16.586 7A2 2 0 0117 8.414V16a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2zm0 2V5h4.586a1 1 0 01.707.293L13.707 9a1 1 0 01-.707.293H8.5a2 2 0 00-2 2v4.5a1 1 0 01-1 1H4a1 1 0 01-1-1v-5a1 1 0 011-1h.5a1 1 0 001-1V6z" clipRule="evenodd" />
        </svg>
        <span className="text-xs">改ページ</span>
      </button>

      {/* ページ削除 */}
      <button
        className={`flex flex-col gap-1 h-16 justify-between items-center px-3 py-2.5 bg-red-200 text-red-800 rounded-md transition-colors shadow-sm border-t border-gray-300 ${totalPages <= 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-red-300'}`}
        disabled={totalPages <= 1}
        title={totalPages <= 1 ? "最後のページは削除できません" : `ページ${currentPage}を削除 (Ctrl+Backspace)`}
        onClick={() => totalPages > 1 && onDeletePage()}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm6 0a1 1 0 11-2 0v6a1 1 0 112 0V8z" clipRule="evenodd" />
        </svg>
        <span className="text-xs">削除</span>
      </button>

      {/* 垂直線 */}
      <div className="border-r border-gray-400 h-16"></div>

      {/* テーブル */}
      <button
        className="flex flex-col gap-1 h-16 justify-between items-center px-3 py-2.5 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors shadow-sm border-t border-gray-300"
        disabled={isPreviewMode}
        title="テーブル挿入"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M5 3a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V5a2 2 0 00-2-2H5zm0 2h10v3H5V5zm0 5h10v3H5v-3zm0 5h10v3H5v-3z" clipRule="evenodd" />
        </svg>
        <span className="text-xs">テーブル</span>
      </button>

      {/* リスト */}
      <div className="flex flex-col gap-1 h-16 bg-gray-200 rounded-md px-2 shadow-sm border-t border-gray-300 justify-between items-center py-2.5">
        <div className="flex">
          <button className="w-6 h-6 flex items-center justify-center text-gray-800 hover:bg-gray-300 rounded-md transition-colors" title="箇条書き" disabled={isPreviewMode}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <circle cx="4" cy="5" r="1.5" />
              <rect x="7" y="4" width="10" height="2" rx="1" />
              <circle cx="4" cy="10" r="1.5" />
              <rect x="7" y="9" width="10" height="2" rx="1" />
              <circle cx="4" cy="15" r="1.5" />
              <rect x="7" y="14" width="10" height="2" rx="1" />
            </svg>
          </button>
          <button className="w-6 h-6 flex items-center justify-center text-gray-800 hover:bg-gray-300 rounded-md transition-colors" title="番号付きリスト" disabled={isPreviewMode}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M4 4.5h2v1H4v-1zm0 4h2v1H4v-1zm0 4h2v1H4v-1zM5 3.5a.5.5 0 00-.5.5v1a.5.5 0 00.5.5h1a.5.5 0 00.5-.5v-1a.5.5 0 00-.5-.5H5zm0 4a.5.5 0 00-.5.5v1a.5.5 0 00.5.5h1a.5.5 0 00.5-.5v-1a.5.5 0 00-.5-.5H5zm0 4a.5.5 0 00-.5.5v1a.5.5 0 00.5.5h1a.5.5 0 00.5-.5v-1a.5.5 0 00-.5-.5H5z" />
              <rect x="7" y="4" width="10" height="2" rx="1" />
              <rect x="7" y="9" width="10" height="2" rx="1" />
              <rect x="7" y="14" width="10" height="2" rx="1" />
            </svg>
          </button>
        </div>
        <span className="text-xs font-medium text-gray-800 min-w-max">リスト</span>
      </div>
    </div>
  );
};
