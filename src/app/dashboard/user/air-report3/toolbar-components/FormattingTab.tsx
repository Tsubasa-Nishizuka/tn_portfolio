import React from 'react';
import { FONT_FAMILIES, FONT_SIZES } from '../constants/fontConstants';
import { HEADING_LEVELS } from '../constants/headingConstants';
import { TEXT_ALIGN_OPTIONS, INDENT_OPTIONS, MARGIN_OPTIONS } from '../constants/textConstants';
import { BACKGROUND_COLORS, MARKER_COLORS } from '../constants/colorConstants';

interface FormattingTabProps {
  isPreviewMode: boolean;
  selectedHeadingLevel: string;
  setSelectedHeadingLevel: (level: string) => void;
  selectedFontFamily: string;
  setSelectedFontFamily: (family: string) => void;
  selectedFontSize: string;
  setSelectedFontSize: (size: string) => void;
  selectedBackgroundColor: string;
  setSelectedBackgroundColor: (color: string) => void;
  selectedMarkerColor: string;
  setSelectedMarkerColor: (color: string) => void;
  selectedTextAlign: string;
  setSelectedTextAlign: (align: string) => void;
  selectedIndentLevel: number;
  setSelectedIndentLevel: (level: number | ((prev: number) => number)) => void;
  marginTop: string;
  setMarginTop: (value: string) => void;
  marginBottom: string;
  setMarginBottom: (value: string) => void;
  marginLeft: string;
  setMarginLeft: (value: string) => void;
  marginRight: string;
  setMarginRight: (value: string) => void;
}

export const FormattingTab: React.FC<FormattingTabProps> = ({
  isPreviewMode,
  selectedHeadingLevel,
  setSelectedHeadingLevel,
  selectedFontFamily,
  setSelectedFontFamily,
  selectedFontSize,
  setSelectedFontSize,
  selectedBackgroundColor,
  setSelectedBackgroundColor,
  selectedMarkerColor,
  setSelectedMarkerColor,
  selectedTextAlign,
  setSelectedTextAlign,
  selectedIndentLevel,
  setSelectedIndentLevel,
  marginTop,
  setMarginTop,
  marginBottom,
  setMarginBottom,
  marginLeft,
  setMarginLeft,
  marginRight,
  setMarginRight,
}) => {
  return (
    <div className="flex gap-4 overflow-x-auto">
      {/* カラム */}
      <div className="flex flex-col gap-1 h-16 bg-gray-200 rounded-md px-2 shadow-sm border-t border-gray-300 justify-between items-center py-2.5">
        <select className="text-xs border-0 focus:ring-0 focus:outline-none bg-transparent text-gray-800 w-full text-center" disabled={isPreviewMode}>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
        </select>
        <label className="text-xs font-medium text-gray-800 w-full text-center">カラム</label>
      </div>

      {/* テキスト配置 */}
      <div className="flex flex-col gap-1 h-16 bg-gray-200 rounded-md px-2 shadow-sm border-t border-gray-300 justify-between items-center py-2.5">
        <div className="flex">
          {TEXT_ALIGN_OPTIONS.map(align => (
            <button
              key={align.value}
              className={`w-6 h-6 text-xs text-gray-800 hover:bg-gray-300 rounded-md flex items-center justify-center transition-colors ${selectedTextAlign === align.value ? 'bg-gray-300' : ''}`}
              title={align.label}
              disabled={isPreviewMode}
              onClick={() => setSelectedTextAlign(align.value)}
            >
              {align.icon}
            </button>
          ))}
        </div>
        <span className="text-xs font-medium text-gray-800 min-w-max">配置</span>
      </div>

      {/* インデント */}
      <div className="flex flex-col gap-1 h-16 bg-gray-200 rounded-md px-2 shadow-sm border-t border-gray-300 justify-between items-center py-2.5">
        <div className="flex">
          {INDENT_OPTIONS.map(indent => (
            <button
              key={indent.value}
              className={`w-6 h-6 text-xs text-gray-800 hover:bg-gray-300 rounded-md flex items-center justify-center transition-colors ${
                (indent.value === 'decrease' && selectedIndentLevel === 0) ? 'opacity-50' : ''
              }`}
              title={`${indent.label} (現在: ${selectedIndentLevel})`}
              disabled={isPreviewMode || (indent.value === 'decrease' && selectedIndentLevel === 0)}
              onClick={() => {
                if (indent.value === 'decrease') {
                  setSelectedIndentLevel(prev => Math.max(0, prev - 1));
                } else if (indent.value === 'increase') {
                  setSelectedIndentLevel(prev => prev + 1);
                }
              }}
            >
              {indent.icon}
            </button>
          ))}
        </div>
        <span className="text-xs font-medium text-gray-800 min-w-max">インデント ({selectedIndentLevel})</span>
      </div>

      {/* 見出し */}
      <div className="flex flex-col gap-1 h-16 bg-gray-200 rounded-md px-2 shadow-sm border-t border-gray-300 justify-between items-center py-2.5">
        <select 
          className="text-xs border-0 focus:ring-0 focus:outline-none bg-transparent text-gray-800 w-full text-center" 
          disabled={isPreviewMode}
          value={selectedHeadingLevel}
          onChange={(e) => setSelectedHeadingLevel(e.target.value)}
        >
          {HEADING_LEVELS.map(heading => (
            <option key={heading.value} value={heading.value}>{heading.label}</option>
          ))}
        </select>
        <label className="text-xs font-medium text-gray-800 w-full text-center">見出し</label>
      </div>

      {/* フォントファミリー */}
      <div className="flex flex-col gap-1 h-16 bg-gray-200 rounded-md px-2 shadow-sm border-t border-gray-300 justify-between items-center py-2.5">
        <select 
          className="text-xs border-0 focus:ring-0 focus:outline-none bg-transparent text-gray-800 w-full text-center" 
          disabled={isPreviewMode}
          value={selectedFontFamily}
          onChange={(e) => setSelectedFontFamily(e.target.value)}
        >
          {FONT_FAMILIES.map(font => (
            <option key={font.value} value={font.value}>{font.label}</option>
          ))}
        </select>
        <label className="text-xs font-medium text-gray-800 w-full text-center">フォント</label>
      </div>

      {/* フォントサイズ */}
      <div className="flex flex-col gap-1 h-16 bg-gray-200 rounded-md px-2 shadow-sm border-t border-gray-300 justify-between items-center py-2.5">
        <select 
          className="text-xs border-0 focus:ring-0 focus:outline-none bg-transparent text-gray-800 w-full text-center" 
          disabled={isPreviewMode}
          value={selectedFontSize}
          onChange={(e) => setSelectedFontSize(e.target.value)}
        >
          {FONT_SIZES.map(size => (
            <option key={size.value} value={size.value}>{size.label}</option>
          ))}
        </select>
        <label className="text-xs font-medium text-gray-800 w-full text-center">サイズ</label>
      </div>

      {/* BIUS（スタイル） */}
      <div className="flex flex-col gap-1 h-16 bg-gray-200 rounded-md px-2 shadow-sm border-t border-gray-300 justify-between items-center py-2.5">
        <div className="flex">
          <button className="w-6 h-6 text-xs font-bold text-gray-800 hover:bg-gray-300 rounded-md transition-colors" title="太字" disabled={isPreviewMode}>B</button>
          <button className="w-6 h-6 text-xs italic text-gray-800 hover:bg-gray-300 rounded-md transition-colors" title="斜体" disabled={isPreviewMode}>I</button>
          <button className="w-6 h-6 text-xs underline text-gray-800 hover:bg-gray-300 rounded-md transition-colors" title="下線" disabled={isPreviewMode}>U</button>
          <button className="w-6 h-6 text-xs line-through text-gray-800 hover:bg-gray-300 rounded-md transition-colors" title="取り消し線" disabled={isPreviewMode}>S</button>
        </div>
        <span className="text-xs font-medium text-gray-800 min-w-max">スタイル</span>
      </div>

      {/* 背景カラー */}
      <div className="flex flex-col gap-1 h-16 bg-gray-200 rounded-md px-2 shadow-sm border-t border-gray-300 justify-between items-center py-2.5">
        <div className="flex gap-1">
          {BACKGROUND_COLORS.slice(0, 5).map(color => (
            <button
              key={color}
              className={`w-4 h-4 rounded-full border border-gray-300 hover:scale-110 transition-transform ${selectedBackgroundColor === color ? 'ring-2 ring-blue-500' : ''}`}
              style={{ backgroundColor: color }}
              title={`背景色: ${color}`}
              disabled={isPreviewMode}
              onClick={() => setSelectedBackgroundColor(color)}
            />
          ))}
        </div>
        <span className="text-xs font-medium text-gray-800 min-w-max">背景色</span>
      </div>

      {/* マーカー */}
      <div className="flex flex-col gap-1 h-16 bg-gray-200 rounded-md px-2 shadow-sm border-t border-gray-300 justify-between items-center py-2.5">
        <div className="flex gap-1">
          {MARKER_COLORS.slice(0, 5).map(color => (
            <button
              key={color}
              className={`w-4 h-4 rounded-full border border-gray-300 hover:scale-110 transition-transform relative ${selectedMarkerColor === color ? 'ring-2 ring-blue-500' : ''}`}
              style={{
                background: `linear-gradient(to bottom, transparent 0%, transparent 50%, ${color} 50%, ${color} 100%)`
              }}
              title={`マーカー: ${color}`}
              disabled={isPreviewMode}
              onClick={() => setSelectedMarkerColor(color)}
            />
          ))}
        </div>
        <span className="text-xs font-medium text-gray-800 min-w-max">マーカー</span>
      </div>

      {/* マージン設定 */}
      <div className="flex flex-col gap-1 h-16 bg-gray-200 rounded-md px-2 shadow-sm border-t border-gray-300 justify-between items-center py-2.5">
        <div className="flex gap-0.5">
          <select
            className="text-xs border-0 focus:ring-0 focus:outline-none bg-transparent text-gray-800 w-full text-center"
            disabled={isPreviewMode}
            value={marginTop}
            onChange={(e) => setMarginTop(e.target.value)}
            title="上マージン"
          >
            {MARGIN_OPTIONS.map(option => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
          <select
            className="text-xs border-0 focus:ring-0 focus:outline-none bg-transparent text-gray-800 w-full text-center"
            disabled={isPreviewMode}
            value={marginBottom}
            onChange={(e) => setMarginBottom(e.target.value)}
            title="下マージン"
          >
            {MARGIN_OPTIONS.map(option => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
          <select
            className="text-xs border-0 focus:ring-0 focus:outline-none bg-transparent text-gray-800 w-full text-center"
            disabled={isPreviewMode}
            value={marginLeft}
            onChange={(e) => setMarginLeft(e.target.value)}
            title="左マージン"
          >
            {MARGIN_OPTIONS.map(option => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
          <select
            className="text-xs border-0 focus:ring-0 focus:outline-none bg-transparent text-gray-800 w-full text-center"
            disabled={isPreviewMode}
            value={marginRight}
            onChange={(e) => setMarginRight(e.target.value)}
            title="右マージン"
          >
            {MARGIN_OPTIONS.map(option => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </div>
        <span className="text-xs font-medium text-gray-800 min-w-max">マージン</span>
      </div>
    </div>
  );
};
