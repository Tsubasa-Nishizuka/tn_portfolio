//PaperEditor.tsx
import React, { useCallback, useEffect } from 'react';
import { PageMargins } from './constants/marginConstants';

/** -------------------
 * インターフェース定義
 -----------------*/
export interface PaperEditorProps {
  editorRef: React.RefCallback<HTMLDivElement> | React.RefObject<HTMLDivElement | null>;
  content: string;
  setContent: (content: string) => void;
  widthPx: number;
  heightPx: number;
  marginPx: number; // 使用しないが互換性のため残す
  isPreviewMode: boolean;
  pageNumber: number;
  totalPages: number;
  onKeyDown?: (e: React.KeyboardEvent<HTMLDivElement>, pageNumber: number) => void;
  onBeforeInput?: (e: React.FormEvent<HTMLDivElement> & { data?: string | null; inputType?: string }, pageNumber: number) => void;
  onContentHeightChange?: (contentHeight: number) => void; // 【シンプル化】コンテンツ高さのみ
  onPageMetricsChange?: (metrics: {
    pageNumber: number;
    contentHeight: number;
    maxHeight: number;
    remainingSpace: number;
    remainingSpaceWithMargin: number;
    isOverflowing: boolean;
    isLineBreak: boolean;
    lineHeightEstimate: number;
  }) => void;
  pageMargins?: PageMargins; // ページ余白設定
}

/** -------------------
 * 用紙エディタコンポーネント
 -----------------*/
export const PaperEditor: React.FC<PaperEditorProps> = ({
  editorRef,
  content,
  setContent,
  widthPx,
  heightPx,
  marginPx: _marginPx, // 使用しないが互換性のため残す
  isPreviewMode,
  pageNumber,
  totalPages,
  onKeyDown,
  onBeforeInput,
  onContentHeightChange, // 【新機能】テキスト高さ変更コールバック
  onPageMetricsChange,
  pageMargins,
}) => {
  // px単位の値を直接使用する関数
  const pxToNumber = (pxValue: string): number => {
    return parseInt(pxValue.replace('px', '')) || 20;
  };

  // 余白をpx値で取得
  const marginTopPx = pageMargins ? pxToNumber(pageMargins.top) : 20;
  const marginBottomPx = pageMargins ? pxToNumber(pageMargins.bottom) : 20;
  const marginLeftPx = pageMargins ? pxToNumber(pageMargins.left) : 20;
  const marginRightPx = pageMargins ? pxToNumber(pageMargins.right) : 20;

  // デバッグ用ログ
  console.log('PaperEditor margins:', {
    pageMargins,
    marginTopPx,
    marginBottomPx,
    marginLeftPx,
    marginRightPx,
    pageNumber
  });
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const _unused = _marginPx;

  useEffect(() => {
    console.log(`PaperEditor (Page ${pageNumber}): Received new dimensions: widthPx=${widthPx}, heightPx=${heightPx}`);
  }, [widthPx, heightPx, pageNumber]);

  /** -------------------
   * テキスト高さ計算機能（改良版 - シンプル版）
   -----------------*/
  const lastCalculationRef = React.useRef<number>(0);
  
  const calculateContentHeight = useCallback((element: HTMLDivElement, triggerEvent?: { key?: string }) => {
    if (!element || !onContentHeightChange) return;
    
    // 【追加】空コンテンツまたは初期状態では改ページ判定をスキップ
    const textContent = element.textContent || '';
    if (textContent.trim().length === 0) {
      return;
    }
    
    // シンプルな重複実行防止のみ
    const now = Date.now();
    if (now - lastCalculationRef.current < 30) {
      return;
    }
    lastCalculationRef.current = now;
    
    // 基本情報
    const paddingTop = 12;
    const paddingBottom = 12;
    const scrollHeight = element.scrollHeight;
    const contentHeight = scrollHeight - paddingTop - paddingBottom;
    
    // 【重要】実際のpaddingを考慮したmaxHeight計算
    // heightPx (1123px) - 上下padding (24px) = 利用可能高さ (1099px)
    const maxHeight = heightPx - paddingTop - paddingBottom;
    
    // 【テスト用】非常に積極的な改ページ判定
    // 実際のコンテンツ高さ + 5行分の余裕でページを超える場合に改ページ
    const lineHeight = 120; // 5行分の高さ（テスト用で更に拡大）
    const contentWithMargin = contentHeight + lineHeight;
    const isOverflowing = contentWithMargin > maxHeight;
    
    // 【デバッグ情報】シンプルな高さ情報を表示
    const isLineBreak = triggerEvent?.key === 'Enter';
    
    // テキストがある場合は詳細なデバッグ情報を表示
    if (textContent.length > 0) {
      console.log(`📏 ページ${pageNumber}のシンプル高さ情報:`, {
        // 基本情報
        scrollHeight: scrollHeight,
        contentHeight: contentHeight,
        contentWithMargin: contentWithMargin,
        maxHeight: maxHeight,
        textLength: textContent.length,
        
        // オーバーフロー判定
        contentOverflowing: isOverflowing,
        
        // 改ページ判定条件（重要）
        isLineBreak: isLineBreak,
        shouldTriggerPageBreak: isOverflowing, // 余裕を持った高さで判定
        
        // 余裕度
        remainingSpace: maxHeight - contentHeight,
        remainingSpaceWithMargin: maxHeight - contentWithMargin
      });
    }
    
    // コンテンツ高さを毎回送信（空でなければ）
    if (onContentHeightChange) {
      console.log(`🚀 DocxEditorにコンテンツ高さを送信:`, {
        pageNumber,
        contentHeight,
        contentWithMargin,
        isOverflowing,
        maxHeight,
        triggerKey: triggerEvent?.key || 'none',
        textLength: textContent.length
      });
      onContentHeightChange(contentHeight);
    }
    
    // ページメトリクスの送信
    if (onPageMetricsChange) {
      const lineHeightEstimate = 24; // 1行の概算
      onPageMetricsChange({
        pageNumber,
        contentHeight,
        maxHeight,
        remainingSpace: maxHeight - contentHeight,
        remainingSpaceWithMargin: maxHeight - contentWithMargin,
        isOverflowing,
        isLineBreak,
        lineHeightEstimate
      });
    }
  }, [heightPx, pageNumber, onContentHeightChange, onPageMetricsChange]);
  // ref を統一的に適用するためのラッパー
  const assignRef = useCallback((el: HTMLDivElement | null) => {
    if (typeof editorRef === 'function') {
      editorRef(el);
    } else if (editorRef && 'current' in editorRef) {
      (editorRef as React.RefObject<HTMLDivElement | null>).current = el;
    }
    
    // 【修正】初期化時は高さ計算をスキップ（空コンテンツでの不要な改ページを防止）
    if (el && el.innerHTML !== content && content && content.trim().length > 10) {
      setTimeout(() => calculateContentHeight(el), 0);
    }
  }, [editorRef, calculateContentHeight, content]);

  /** -------------------
   * レンダリング
   -----------------*/
  return (
    /* 【余白1】外側のコンテナ - ページ間の縦スペース */
    <div className={`w-full flex justify-center ${isPreviewMode ? 'bg-white' : 'bg-gray-100'} py-8 print:py-0`}> {/* ページ毎の独立したラッパー - py-8で上下32pxのスペース */}
      {/* 【余白2】用紙全体のサイズ - 実際のA4サイズ（210mm × 297mm） */}
      <div
        className={`relative transition-all duration-200 page-sheet print:shadow-none ${
          isPreviewMode ? 'shadow-none border border-transparent' : 'shadow-lg'
        }`}
        style={{
          width: widthPx,     // 【サイズ】用紙の幅（A4: 約794px）
          height: heightPx,   // 【サイズ】用紙の高さ（A4: 約1123px）
          boxSizing: 'border-box',
          background: 'white' // 【見た目】用紙の白い背景
        }}
      >
        {/* 【余白3】テキスト入力エリア - ここに実際の余白が適用される */}
        <div
          ref={assignRef}
          className={`editor-content outline-none w-full h-full whitespace-pre-wrap break-words text-base leading-relaxed overflow-hidden ${
            isPreviewMode ? 'cursor-default' : 'cursor-text'
          }`}
          contentEditable={!isPreviewMode}
          suppressContentEditableWarning
          onInput={(e) => {
            const target = e.target as HTMLDivElement;
            const newContent = target.innerHTML;
            setContent(newContent);
            
            // 【追加】空コンテンツでは高さ計算をスキップ
            const textContent = target.textContent || '';
            if (textContent.trim().length === 0) {
              return;
            }
            
            // 【改善】改行による内容変更を検知（手動改行 + 自動改行）
            const contentLengthDiff = Math.abs(newContent.length - content.length);
            const hasManualLineBreak = newContent.includes('<br>') || newContent.includes('<div>');
            
            // 自動改行の検知: 前回より高さが増加している場合
            const currentScrollHeight = target.scrollHeight;
            const previousScrollHeight = target.dataset.previousScrollHeight ? 
              parseInt(target.dataset.previousScrollHeight) : currentScrollHeight;
            const hasAutoLineBreak = currentScrollHeight > previousScrollHeight;
            
            // スクロール高さを記録
            target.dataset.previousScrollHeight = currentScrollHeight.toString();
            
            if (contentLengthDiff > 0 && contentLengthDiff < 100) {
              const isLineBreakEvent = hasManualLineBreak || hasAutoLineBreak;
              console.log(`📝 onInput検知:`, {
                contentLengthDiff,
                hasManualLineBreak,
                hasAutoLineBreak,
                isLineBreakEvent
              });
              setTimeout(() => {
                calculateContentHeight(target, isLineBreakEvent ? { key: 'Enter' } : undefined);
              }, 50);
            }
          }}
          onKeyDown={(e) => {
            if (onKeyDown) {
              onKeyDown(e, pageNumber);
            }
            
            // 【追加】空コンテンツでは高さ計算をスキップ
            const target = e.target as HTMLDivElement;
            const textContent = target.textContent || '';
            if (textContent.trim().length === 0 && e.key !== 'Enter') {
              return; // Enterキーは例外（新規入力開始）
            }
            
            // 【改善】全ての入力系キーで高さ計算（Enterキーは優先処理）
            if (e.key === 'Enter') {
              console.log('⌨️ Enterキー検知 - 改ページ判定実行');
              setTimeout(() => {
                calculateContentHeight(e.target as HTMLDivElement, { key: 'Enter' });
              }, 50); // Enterキーは早めに処理
            } else if (e.key === 'Backspace' || e.key === 'Delete' || e.key === 'Space' || e.key.length === 1) {
              setTimeout(() => {
                calculateContentHeight(e.target as HTMLDivElement);
              }, 100); // その他のキーは少し遅めに処理
            }
          }}
          onClick={(e) => {
            // 【改善】クリックによるカーソル移動時のみ高さ計算
            setTimeout(() => {
              calculateContentHeight(e.target as HTMLDivElement);
            }, 10);
          }}
          onBeforeInput={(e) => {
            if (onBeforeInput) {
              const extended = e as unknown as (React.FormEvent<HTMLDivElement> & { data?: string | null; inputType?: string });
              onBeforeInput(extended, pageNumber);
            }
          }}
          style={{
            minHeight: '100%',
            fontFamily: 'inherit',
            fontSize: '16px',
            pointerEvents: isPreviewMode ? 'none' : 'auto',
            /* 【重要な余白】テキスト入力エリアの内側余白 */
            /* ページ余白設定を適用 */
            paddingTop: `${marginTopPx}px`,
            paddingBottom: `${marginBottomPx}px`,
            paddingLeft: `${marginLeftPx}px`,
            paddingRight: `${marginRightPx}px`
          }}
        />

        {!content || content === '<br>' ? (
          !isPreviewMode && (
            /* 【プレースホルダー】「ここに入力...」の位置 */
            <div
              className="pointer-events-none absolute text-gray-400 select-none"
              style={{
                top: `${marginTopPx}px`,    // ← 上余白と同じ位置（ページ余白設定を適用）
                left: `${marginLeftPx}px`,   // ← 左余白と同じ位置（ページ余白設定を適用）
                fontSize: '16px',
                fontFamily: 'inherit'
              }}
            >
              ここに入力...
            </div>
          )
        ) : null}

        <div className="absolute bottom-2 right-4 text-xs text-gray-500 no-print select-none">
          {pageNumber} / {totalPages}
        </div>

        {isPreviewMode && (
          <div className="absolute top-2 right-2 bg-blue-100 text-blue-800 px-2 py-1 text-xs rounded no-print">
            プレビューモード
          </div>
        )}
      </div>
      <style jsx global>{`
        @media print {
          .page-sheet { page-break-after: always; }
          .page-sheet:last-child { page-break-after: auto; }
          body { background: white !important; }
        }
      `}</style>
    </div>
  );
};