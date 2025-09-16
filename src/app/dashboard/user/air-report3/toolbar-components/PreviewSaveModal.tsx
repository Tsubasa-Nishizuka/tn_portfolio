import React from 'react';

interface PreviewSaveModalProps {
  isOpen: boolean;
  onClose: () => void;
  content: string;
}

export const PreviewSaveModal: React.FC<PreviewSaveModalProps> = ({ isOpen, onClose, content }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={onClose}></div>
        <div className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-4xl">
          <div className="bg-white px-6 py-4">
            <div className="flex items-center justify-between border-b pb-4">
              <h3 className="text-lg font-semibold text-gray-900">プレビュー・保存・印刷</h3>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="mt-6">
              <div className="bg-gray-50 p-6 rounded-lg max-h-96 overflow-y-auto">
                <div className="bg-white shadow-lg p-8 min-h-[400px]">
                  <div dangerouslySetInnerHTML={{ __html: content || 'コンテンツがありません' }} />
                </div>
              </div>
              <div className="mt-6 flex justify-center space-x-4">
                <button className="flex items-center px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <span className="mr-2">👁️</span>
                  プレビュー
                </button>
                <button className="flex items-center px-4 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                  <span className="mr-2">📄</span>
                  PDF保存
                </button>
                <button className="flex items-center px-4 py-2.5 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                  <span className="mr-2">📄</span>
                  Word保存
                </button>
                <button className="flex items-center px-4 py-2.5 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
                  <span className="mr-2">🖨️</span>
                  印刷
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
