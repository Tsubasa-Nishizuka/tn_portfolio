import React from 'react';
import { PaperSize, PRESET_SIZES } from '../types/types';
import { PAGE_MARGIN_OPTIONS, PageMargins } from '../constants/marginConstants';

interface PageLayoutTabProps {
  isPreviewMode: boolean;
  selectedPaperSize: PaperSize;
  setSelectedPaperSize: (size: PaperSize) => void;
  onPaperSizeChange: (size: PaperSize) => void;
  pageMargins: PageMargins;
  setPageMargins: (margins: PageMargins) => void;
}

export const PageLayoutTab: React.FC<PageLayoutTabProps> = ({
  isPreviewMode,
  selectedPaperSize,
  setSelectedPaperSize,
  onPaperSizeChange,
  pageMargins,
  setPageMargins,
}) => {
  return (
    <div className="flex items-start gap-4 p-0">
      <div className="flex gap-4">
        {/* 用紙サイズ */}
        <div className="flex flex-col gap-1 h-16 bg-gray-200 rounded-md px-2 shadow-sm border-t border-gray-300 justify-between items-center py-2.5">
          <select
            className="text-xs border-0 focus:ring-0 focus:outline-none bg-transparent text-gray-800 w-full text-center"
            disabled={isPreviewMode}
            value={selectedPaperSize.key}
            onChange={(e) => {
              const selectedKey = e.target.value;
              const newSize = PRESET_SIZES.find(s => s.key === selectedKey);
              if (newSize) {
                setSelectedPaperSize(newSize);
                console.log("Toolbar: Calling onPaperSizeChange with", newSize);
                onPaperSizeChange(newSize);
              } else if (selectedKey === 'CUSTOM') {
                // カスタムサイズの場合の処理 (ここでは特に何もしない)
                console.log('カスタムサイズが選択されました');
              }
            }}
          >
            {PRESET_SIZES.map(s => (
              <option key={s.key} value={s.key}>{s.label}</option>
            ))}
            <option value="CUSTOM">カスタム</option>
          </select>
          <label className="text-xs font-medium text-gray-800 w-full text-center">用紙サイズ</label>
        </div>

        {/* 余白設定 */}
        <div className="flex flex-col gap-1 h-16 bg-gray-200 rounded-md px-2 shadow-sm border-t border-gray-300 justify-between items-center py-2.5">
          <div className="flex gap-1 items-center">
            <div className="flex items-center gap-0.5">
              <span className="text-xs font-medium text-gray-700">T</span>
              <select
                className="text-xs border-0 focus:ring-0 focus:outline-none bg-transparent text-gray-800 w-full text-center"
                disabled={isPreviewMode}
                value={pageMargins.top}
                onChange={(e) => {
                  console.log('Top margin changed to:', e.target.value);
                  setPageMargins({ ...pageMargins, top: e.target.value });
                }}
                title="上余白"
              >
                {PAGE_MARGIN_OPTIONS.map(option => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-0.5">
              <span className="text-xs font-medium text-gray-700">B</span>
              <select
                className="text-xs border-0 focus:ring-0 focus:outline-none bg-transparent text-gray-800 w-full text-center"
                disabled={isPreviewMode}
                value={pageMargins.bottom}
                onChange={(e) => {
                  console.log('Bottom margin changed to:', e.target.value);
                  setPageMargins({ ...pageMargins, bottom: e.target.value });
                }}
                title="下余白"
              >
                {PAGE_MARGIN_OPTIONS.map(option => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-0.5">
              <span className="text-xs font-medium text-gray-700">L</span>
              <select
                className="text-xs border-0 focus:ring-0 focus:outline-none bg-transparent text-gray-800 w-full text-center"
                disabled={isPreviewMode}
                value={pageMargins.left}
                onChange={(e) => {
                  console.log('Left margin changed to:', e.target.value);
                  setPageMargins({ ...pageMargins, left: e.target.value });
                }}
                title="左余白"
              >
                {PAGE_MARGIN_OPTIONS.map(option => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-0.5">
              <span className="text-xs font-medium text-gray-700">R</span>
              <select
                className="text-xs border-0 focus:ring-0 focus:outline-none bg-transparent text-gray-800 w-full text-center"
                disabled={isPreviewMode}
                value={pageMargins.right}
                onChange={(e) => {
                  console.log('Right margin changed to:', e.target.value);
                  setPageMargins({ ...pageMargins, right: e.target.value });
                }}
                title="右余白"
              >
                {PAGE_MARGIN_OPTIONS.map(option => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>
          </div>
          <label className="text-xs font-medium text-gray-800 w-full text-center">余白</label>
        </div>
      </div>

      {/* 垂直線 */}
      <div className="border-r border-gray-400 h-16"></div>

      <div className="flex gap-4 overflow-x-auto">
        {/* 他の設定項目があればここに追加 */}
      </div>
    </div>
  );
};
