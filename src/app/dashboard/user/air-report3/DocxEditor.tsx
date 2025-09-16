'use client';

import React, { useState, useRef, useCallback } from 'react';
import { PaperEditor } from './PaperEditor';
import { Toolbar } from './Toolbar';
import { PRESET_SIZES } from './types/types';
import { PageMargins, DEFAULT_PAGE_MARGINS } from './constants/marginConstants';

/** -------------------
 * 定数定義
 -----------------*/
const DPI = 96; // CSS pixels per inch
const MM_TO_PX = DPI / 25.4; // mm から px への変換係数

const DEFAULT_PAPER = PRESET_SIZES.find(size => size.key === 'A4') || PRESET_SIZES[0];
const DEFAULT_MARGIN = 20; // mm
const DEFAULT_PAGE_CONTENT = '<div><br></div>';

/** -------------------
 * インターフェース定義
 -----------------*/
interface Page {
  id: string;
  content: string;
}

/** -------------------
 * DocxEditorコンポーネント
 -----------------*/
const DocxEditor: React.FC = () => {
  // 基本状態
  const [pages, setPages] = useState<Page[]>([
    { id: '1', content: DEFAULT_PAGE_CONTENT }
  ]);
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [paperSize, setPaperSize] = useState(DEFAULT_PAPER);
  const [marginMm] = useState(DEFAULT_MARGIN);
  const [pageMargins, setPageMargins] = useState<PageMargins>(DEFAULT_PAGE_MARGINS);
  const [isPageBreakEnabled, setIsPageBreakEnabled] = useState(false);

  // エディタ参照
  const editorRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // 計算されたサイズ
  const paperWidthPx = paperSize.widthMm * MM_TO_PX;
  const paperHeightPx = paperSize.heightMm * MM_TO_PX;
  const marginPx = marginMm * MM_TO_PX;

  /** -------------------
   * ページ操作
   -----------------*/
  const handlePageChange = useCallback((pageNumber: number) => {
    const targetIndex = pageNumber - 1;

    if (pageNumber > pages.length) {
      // 新しいページを追加
      const newPage: Page = {
        id: Date.now().toString(),
        content: DEFAULT_PAGE_CONTENT
      };
      setPages(prev => [...prev, newPage]);
      setCurrentPageIndex(pageNumber - 1);
    } else if (targetIndex >= 0 && targetIndex < pages.length) {
      setCurrentPageIndex(targetIndex);
    }
  }, [pages.length]);

  const handlePaperSizeChange = useCallback((newPaperSize: typeof DEFAULT_PAPER) => {
    setPaperSize(newPaperSize);
  }, []);

  const handlePageContentChange = useCallback((content: string) => {
    setPages(prev => prev.map((page, index) =>
      index === currentPageIndex ? { ...page, content } : page
    ));
  }, [currentPageIndex]);

  /** -------------------
   * ページ削除処理
   -----------------*/
  const handleDeletePage = useCallback(() => {
    // 最後の1ページは削除できない
    if (pages.length <= 1) {
      alert('最後のページは削除できません。');
      return;
    }

    // 確認ダイアログ
    if (!confirm(`ページ${currentPageIndex + 1}を削除してもよろしいですか？`)) {
      return;
    }

    // 現在のページを削除
    setPages(prev => prev.filter((_, index) => index !== currentPageIndex));

    // 削除後のページインデックス調整
    if (currentPageIndex >= pages.length - 1) {
      // 最後のページを削除した場合、前のページに移動
      setCurrentPageIndex(pages.length - 2);
    } else {
      // 中間のページを削除した場合、次のページが現在の位置に来る
      // インデックスはそのまま
    }

    // 削除後に該当するページにフォーカス
    setTimeout(() => {
      const targetIndex = currentPageIndex >= pages.length - 1
        ? pages.length - 2
        : currentPageIndex;
      const targetPage = pages[targetIndex];

      if (targetPage) {
        const editor = editorRefs.current[targetPage.id];
        if (editor) {
          editor.focus();
        }
      }
    }, 100);
  }, [pages, currentPageIndex, editorRefs]);

  /** -------------------
   * エディタ参照の管理
   -----------------*/
  const handleEditorRef = useCallback((pageId: string) => {
    return (el: HTMLDivElement | null) => {
      editorRefs.current[pageId] = el;
    };
  }, []);

  /** -------------------
   * 改ページ処理
   -----------------*/
  const handleInsertPageBreak = useCallback(() => {
    if (!isPageBreakEnabled) return;

    // 新しいページを作成
    const newPage: Page = {
      id: Date.now().toString(),
      content: DEFAULT_PAGE_CONTENT
    };

    // 現在のページの後に新しいページを挿入
    setPages(prev => {
      const newPages = [...prev];
      newPages.splice(currentPageIndex + 1, 0, newPage);
      return newPages;
    });

    // 新しいページに移動
    setTimeout(() => {
      setCurrentPageIndex(currentPageIndex + 1);
      // 新しいページにフォーカスを設定
      setTimeout(() => {
        const newEditor = editorRefs.current[newPage.id];
        if (newEditor) {
          newEditor.focus();
        }
      }, 100);
    }, 50);
  }, [isPageBreakEnabled, currentPageIndex, editorRefs]);

  /** -------------------
   * エディタイベントハンドラー
   -----------------*/
  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLDivElement>) => {
    // エディタがフォーカスされた時にページ改行を有効にする
    setIsPageBreakEnabled(true);

    // Ctrl+Enter で改ページ
    if (e.ctrlKey && e.key === 'Enter') {
      e.preventDefault();
      handleInsertPageBreak();
    }

    // Ctrl+Delete または Ctrl+Backspace でページ削除
    if (e.ctrlKey && (e.key === 'Delete' || e.key === 'Backspace')) {
      e.preventDefault();
      handleDeletePage();
    }
  }, [handleInsertPageBreak, handleDeletePage]);

  const handleBeforeInput = useCallback(() => {
    setIsPageBreakEnabled(true);
  }, []);

  /** -------------------
   * エディタフォーカス処理
   -----------------*/
  const handleEditorClick = useCallback((pageIndex: number) => {
    setCurrentPageIndex(pageIndex);
    setIsPageBreakEnabled(true);

    // エディタにフォーカスを設定
    setTimeout(() => {
      const page = pages[pageIndex];
      if (page) {
        const editor = editorRefs.current[page.id];
        if (editor) {
          editor.focus();
        }
      }
    }, 0);
  }, [pages]);

  /** -------------------
   * レンダリング
   -----------------*/
  return (
    <div className="min-h-screen bg-gray-50">
      {/* ツールバー */}
      <Toolbar
        content={pages[currentPageIndex]?.content || ''}
        isPreviewMode={false}
        widthPx={paperWidthPx}
        heightPx={paperHeightPx}
        currentPage={currentPageIndex + 1}
        totalPages={pages.length}
        onPageChange={handlePageChange}
        onInsertPageBreak={handleInsertPageBreak}
        onDeletePage={handleDeletePage}
        isPageBreakEnabled={isPageBreakEnabled}
        onPaperSizeChange={handlePaperSizeChange}
        pageMargins={pageMargins}
        setPageMargins={setPageMargins}
      />

      {/* メインエディタエリア */}
      <div className="relative">
        {/* ページエリア */}
        <div
          className="w-full pt-8 pb-20 overflow-y-auto bg-gray-100"
          style={{
            height: 'calc(100vh - 140px)', // ツールバーとステータスバーを除いた高さ
            minHeight: '600px'
          }}
        >
          <div style={{ height: '16px' }} aria-hidden />
          {pages.map((page, index) => (
            <div
              key={page.id}
              className="relative mb-4" // mb-4で各ページの下に16pxのマージンを追加
              onClick={() => handleEditorClick(index)}
            >
              <PaperEditor
                editorRef={handleEditorRef(page.id)}
                content={page.content}
                setContent={handlePageContentChange}
                widthPx={paperWidthPx}
                heightPx={paperHeightPx}
                marginPx={marginPx}
                isPreviewMode={false}
                pageNumber={index + 1}
                totalPages={pages.length}
                onKeyDown={handleKeyDown}
                onBeforeInput={handleBeforeInput}
                pageMargins={pageMargins}
              />
            </div>
          ))}
        </div>
      </div>

      {/* ステータスバー */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-2 flex items-center justify-between text-sm text-gray-600 no-print">
        <div className="flex items-center gap-4">
          <span>
            ページ {currentPageIndex + 1} / {pages.length}
          </span>
          <span>
            {paperSize.label} ({Math.round(paperWidthPx)}×{Math.round(paperHeightPx)}px)
          </span>
          <span>
            余白: {marginMm}mm
          </span>
        </div>

        <div className="flex items-center gap-4">
          {isPageBreakEnabled && (
            <div className="flex items-center gap-3">
              <span className="text-green-600">
                改ページ有効 (Ctrl+Enter)
              </span>
              {pages.length > 1 && (
                <span className="text-red-600">
                  ページ削除 (Ctrl+Backspace)
                </span>
              )}
            </div>
          )}
          <span>
            文字数: {pages.reduce((total, page) => {
              const textContent = page.content.replace(/<[^>]*>/g, '');
              return total + textContent.length;
            }, 0)}
          </span>
        </div>
      </div>

      {/* 印刷用スタイル */}
      <style jsx global>{`
        @media print {
          .no-print { display: none !important; }
          .page-sheet {
            page-break-after: always;
            margin: 0 !important;
            box-shadow: none !important;
          }
          .page-sheet:last-child {
            page-break-after: auto;
          }
          body {
            background: white !important;
          }
        }

        @page {
          size: ${paperSize.key === 'A4' ? 'A4' : paperSize.key === 'A3' ? 'A3' : 'letter'};
          margin: ${marginMm}mm;
        }

        /* カスタムスクロールバーのスタイル */
        .overflow-y-auto::-webkit-scrollbar {
          width: 12px;
        }

        .overflow-y-auto::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 6px;
        }

        .overflow-y-auto::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 6px;
          border: 2px solid #f1f5f9;
        }

        .overflow-y-auto::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }

        /* Firefox用のスクロールバー */
        .overflow-y-auto {
          scrollbar-width: thin;
          scrollbar-color: #cbd5e1 #f1f5f9;
        }
      `}</style>
    </div>
  );
};

export default DocxEditor;
