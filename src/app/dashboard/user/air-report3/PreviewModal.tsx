//PreviewModal.tsx
import React from 'react';
import Image from 'next/image';

/** -------------------
 * インターフェース定義
 -----------------*/
interface PreviewModalProps {
  isPreviewMode: boolean;
  setIsPreviewMode: (mode: boolean) => void;
  pageImages: string[];
  currentPageIndex: number;
  setCurrentPageIndex: (index: number) => void;
  widthPx: number;
  heightPx: number;
}

/** -------------------
 * プレビューモーダルコンポーネント
 -----------------*/
export const PreviewModal: React.FC<PreviewModalProps> = ({
  isPreviewMode,
  setIsPreviewMode,
  pageImages,
  currentPageIndex,
  setCurrentPageIndex,
  widthPx,
  heightPx,
}) => {
  // プレビューモードでない場合は何も表示しない
  if (!isPreviewMode) return null;

  /** -------------------
   * レンダリング
   -----------------*/
  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50 no-print">
      {/** 小項目 モーダルコンテナ */}
      <div className="bg-gray-200 rounded-lg shadow-xl p-6 relative flex flex-col w-full h-full max-w-4xl max-h-[90vh]">
        {/** 小項目 ヘッダー */}
        <h2 className="text-xl font-bold mb-4 text-center">プレビュー</h2>
        {/** 小項目 ページ表示エリア */}
        <div className="flex-1 flex flex-col items-center justify-center overflow-auto">
          {pageImages.map((image, index) => (
            <div
              key={index}
              className={`bg-white my-4 shadow-lg flex-shrink-0 ${currentPageIndex === index ? '' : 'hidden'}`}
              style={{
                aspectRatio: `${widthPx} / ${heightPx}`,
                maxWidth: '100%',
                maxHeight: '100%',
                position: 'relative',
              }}
            >
              {/** 小項目 ページ画像 */}
              <Image
                src={image}
                alt={`Page ${index + 1}`}
                width={widthPx}
                height={heightPx}
                className="object-contain"
                style={{ maxWidth: '100%', maxHeight: '100%' }}
                unoptimized={true}
              />
            </div>
          ))}
        </div>
        {pageImages.length > 1 && (
          <div className="flex items-center justify-center gap-4 mt-2">
            <button
              onClick={() => setCurrentPageIndex(Math.max(currentPageIndex - 1, 0))}
              disabled={currentPageIndex === 0}
              className="px-3 py-1 text-sm bg-gray-500 text-white rounded hover:bg-gray-600 disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              前へ
            </button>
            <span className="text-lg font-bold">
              {currentPageIndex + 1} / {pageImages.length}
            </span>
            <button
              onClick={() => setCurrentPageIndex(Math.min(currentPageIndex + 1, pageImages.length - 1))}
              disabled={currentPageIndex === pageImages.length - 1}
              className="px-3 py-1 text-sm bg-gray-500 text-white rounded hover:bg-gray-600 disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              次へ
            </button>
          </div>
        )}
        <div className="flex justify-center gap-4 mt-4">
          <button
            onClick={() => setIsPreviewMode(false)}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
          >
            閉じる
          </button>
          <button
            onClick={() => window.print()}
            className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors"
          >
            印刷
          </button>
        </div>
      </div>
    </div>
  );
};
