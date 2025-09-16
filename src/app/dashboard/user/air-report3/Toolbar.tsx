import React, { useState, useRef, useEffect } from 'react';
import { PaperSize, PRESET_SIZES } from './types/types';
import { FONT_FAMILIES, FONT_SIZES } from './constants/fontConstants';
import { HEADING_LEVELS } from './constants/headingConstants';
import { TEXT_ALIGN_OPTIONS } from './constants/textConstants';
import { BACKGROUND_COLORS, MARKER_COLORS } from './constants/colorConstants';
import { PageMargins } from './constants/marginConstants';
import { PreviewSaveModal } from './toolbar-components/PreviewSaveModal';
import { PageLayoutTab } from './toolbar-components/PageLayoutTab';
import { FormattingTab } from './toolbar-components/FormattingTab';
import { InsertTab } from './toolbar-components/InsertTab';

/** -------------------
 * 定数定義
 -----------------*/

/** -------------------
 * インターフェース定義
 -----------------*/
interface ToolbarProps {
  content: string;
  isPreviewMode: boolean;
  widthPx: number;
  heightPx: number;
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  onInsertPageBreak?: () => void;
  onDeletePage?: () => void;
  isPageBreakEnabled?: boolean;
  onPaperSizeChange?: (paperSize: PaperSize) => void;
  pageMargins: PageMargins;
  setPageMargins: (margins: PageMargins) => void;
}

/** -------------------
 * ツールバーコンポーネント
 -----------------*/
export const Toolbar: React.FC<ToolbarProps> = ({
  content,
  isPreviewMode,
  // widthPx, heightPx removed because unused
  currentPage = 1,
  totalPages = 1,
  // onPageChange removed because unused
  onInsertPageBreak = () => {},
  onDeletePage = () => {},
  isPageBreakEnabled = false,
  onPaperSizeChange = () => {},
  pageMargins,
  setPageMargins,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('ページ・レイアウト');
  const [selectedPaperSize, setSelectedPaperSize] = useState<PaperSize>(PRESET_SIZES[0]);

  // マージン設定用のステート
  const [marginTop, setMarginTop] = useState('0px');
  const [marginBottom, setMarginBottom] = useState('0px');
  const [marginLeft, setMarginLeft] = useState('0px');
  const [marginRight, setMarginRight] = useState('0px');
  const [selectedFontFamily, setSelectedFontFamily] = useState(FONT_FAMILIES[0].value);
  const [selectedFontSize, setSelectedFontSize] = useState(FONT_SIZES[4].value); // 12pt
  const [selectedHeadingLevel, setSelectedHeadingLevel] = useState(HEADING_LEVELS[0].value);
  const [selectedTextAlign, setSelectedTextAlign] = useState(TEXT_ALIGN_OPTIONS[0].value);
  const [selectedBackgroundColor, setSelectedBackgroundColor] = useState(BACKGROUND_COLORS[0]);
  const [selectedMarkerColor, setSelectedMarkerColor] = useState(MARKER_COLORS[0]);
  const [selectedIndentLevel, setSelectedIndentLevel] = useState(0);

  useEffect(() => {
    console.log("Toolbar: Selected paper size changed to", selectedPaperSize);
  }, [selectedPaperSize]);

  const tabs = [
    { name: 'ページ・レイアウト', content: (
      <PageLayoutTab
        isPreviewMode={isPreviewMode}
        selectedPaperSize={selectedPaperSize}
        setSelectedPaperSize={setSelectedPaperSize}
        onPaperSizeChange={onPaperSizeChange}
        pageMargins={pageMargins}
        setPageMargins={setPageMargins}
      />
    )},
    { name: '書式設定', content: (
      <FormattingTab
        isPreviewMode={isPreviewMode}
        selectedHeadingLevel={selectedHeadingLevel}
        setSelectedHeadingLevel={setSelectedHeadingLevel}
        selectedFontFamily={selectedFontFamily}
        setSelectedFontFamily={setSelectedFontFamily}
        selectedFontSize={selectedFontSize}
        setSelectedFontSize={setSelectedFontSize}
        selectedBackgroundColor={selectedBackgroundColor}
        setSelectedBackgroundColor={setSelectedBackgroundColor}
        selectedMarkerColor={selectedMarkerColor}
        setSelectedMarkerColor={setSelectedMarkerColor}
        selectedTextAlign={selectedTextAlign}
        setSelectedTextAlign={setSelectedTextAlign}
        selectedIndentLevel={selectedIndentLevel}
        setSelectedIndentLevel={setSelectedIndentLevel}
        marginTop={marginTop}
        setMarginTop={setMarginTop}
        marginBottom={marginBottom}
        setMarginBottom={setMarginBottom}
        marginLeft={marginLeft}
        setMarginLeft={setMarginLeft}
        marginRight={marginRight}
        setMarginRight={setMarginRight}
      />
    )},
    { name: '挿入', content: (
      <InsertTab
        isPreviewMode={isPreviewMode}
        isPageBreakEnabled={isPageBreakEnabled}
        onInsertPageBreak={onInsertPageBreak}
        totalPages={totalPages}
        currentPage={currentPage}
        onDeletePage={onDeletePage}
      />
    )}
  ];

  const activeTabObj = tabs.find(t => t.name === activeTab) || tabs[0];
  const toolbarRef = useRef<HTMLDivElement>(null);

  return (
    <>
      {/* ツールバー全体を sticky にする */}
      <div
        ref={toolbarRef}
        className="sticky top-0 z-50 bg-white shadow-sm flex flex-col"
      >
        <div className="flex space-x-2 p-2">
          {tabs.map(t => (
            <button
              key={t.name}
              onClick={() => setActiveTab(t.name)}
              className={`px-3 py-1 text-xs rounded hover:bg-gray-200 ${t.name === activeTab ? 'bg-gray-200' : 'bg-transparent'}`}
              style={{ fontSize: '12px' }}
            >
              {t.name}
            </button>
          ))}
        </div>
        <div className="border-t" />
        <div className="p-2">{activeTabObj.content}</div>
      </div>

      <PreviewSaveModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} content={content} />
    </>
  );
};