import React from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from 'docx';
import { jsPDF as jsPDFType } from 'jspdf';

/** -------------------
 * ユーティリティ関数
 -----------------*/
export const mmToPx = (mm: number) => mm * 3.78;

export const DEFAULT_MARGIN_MM = 20;

/** 小項目 コンテンツページネート関数 */
export const paginateContent = async (
  editorRef: React.RefObject<HTMLDivElement | null>,
  heightPx: number,
  widthPx: number,
  marginPx: number,
  setPageImages: React.Dispatch<React.SetStateAction<string[]>>,
  setCurrentPageIndex: React.Dispatch<React.SetStateAction<number>>
) => {
  if (!editorRef.current) return;
  const contentDiv = editorRef.current;
  const originalHeight = contentDiv.scrollHeight;
  const paperHeightPx = heightPx;
  const tempImages: string[] = [];

  const contentWrapper = document.createElement('div');
  contentWrapper.style.position = 'absolute';
  contentWrapper.style.top = '0';
  contentWrapper.style.left = '0';
  contentWrapper.style.width = `${widthPx}px`;
  contentWrapper.style.height = `${originalHeight}px`;
  contentWrapper.style.boxSizing = 'border-box';
  contentWrapper.style.padding = `${marginPx}px`;
  contentWrapper.style.overflow = 'hidden';
  contentWrapper.innerHTML = contentDiv.innerHTML;

  document.body.appendChild(contentWrapper);

  let currentScroll = 0;
  while (currentScroll < originalHeight) {
    const canvas = await html2canvas(contentWrapper, {
      scale: 2,
      backgroundColor: '#ffffff',
      useCORS: true,
      allowTaint: false,
      y: currentScroll,
      height: paperHeightPx,
    });

    tempImages.push(canvas.toDataURL('image/png'));
    currentScroll += paperHeightPx;
  }

  document.body.removeChild(contentWrapper);
  setPageImages(tempImages);
  setCurrentPageIndex(0);
};

/** 小項目 PDF保存関数 */
export const saveToPDF = async (
  pageImages: string[],
  widthMm: number,
  heightMm: number,
  documentTitle: string,
  paginateContent: () => Promise<void>
) => {
  if (pageImages.length === 0) {
    await paginateContent();
  }

  const pdf = new jsPDF({
    orientation: widthMm > heightMm ? 'landscape' : 'portrait',
    unit: 'mm',
    format: [widthMm, heightMm]
  }) as jsPDFType;

  pageImages.forEach((imgData, index) => {
    if (index > 0) {
      pdf.addPage();
    }
    const imgWidth = widthMm;
    const imgHeight = heightMm;
    pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
  });

  const fileName = documentTitle ? `${documentTitle}.pdf` : `文書_${new Date().toLocaleDateString()}.pdf`;
  pdf.save(fileName);
};

/** 小項目 Word保存関数 */
export const saveToWord = async (
  content: string,
  documentTitle: string,
  widthMm: number,
  heightMm: number
) => {
  try {
    // HTMLを解析してParagraphを作成
    const parser = new DOMParser();
    const doc = parser.parseFromString(content, 'text/html');
    const paragraphs: Paragraph[] = [];

    const processNode = (node: Node): void => {
      if (node.nodeType === Node.TEXT_NODE && node.textContent?.trim()) {
        paragraphs.push(new Paragraph({
          children: [new TextRun(node.textContent.trim())],
          spacing: { line: 360 }
        }));
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        const el = node as Element;
        const text = el.textContent || '';
        if (text.trim()) {
          let heading: "Heading1" | "Heading2" | "Heading3" | "Heading4" | "Heading5" | "Heading6" | undefined;
          switch (el.tagName) {
            case 'H1': heading = HeadingLevel.HEADING_1; break;
            case 'H2': heading = HeadingLevel.HEADING_2; break;
            case 'H3': heading = HeadingLevel.HEADING_3; break;
            case 'H4': heading = HeadingLevel.HEADING_4; break;
            case 'H5': heading = HeadingLevel.HEADING_5; break;
            case 'H6': heading = HeadingLevel.HEADING_6; break;
          }
          paragraphs.push(new Paragraph({
            heading,
            children: [new TextRun(text)],
            spacing: { line: 360 }
          }));
        }
      }
    };

    // bodyの子要素を処理
    Array.from(doc.body.childNodes).forEach(processNode);

    // 空の場合のフォールバック
    if (paragraphs.length === 0) {
      paragraphs.push(new Paragraph({
        children: [new TextRun(' ')],
        spacing: { line: 360 }
      }));
    }

    const widthTwips = Math.round(widthMm * 56.7);
    const heightTwips = Math.round(heightMm * 56.7);
    const marginTwips = Math.round(DEFAULT_MARGIN_MM * 56.7);

    const wordDoc = new Document({
      sections: [{
        properties: {
          page: {
            size: {
              width: widthTwips,
              height: heightTwips,
            },
            margin: {
              top: marginTwips,
              right: marginTwips,
              bottom: marginTwips,
              left: marginTwips,
            },
          },
        },
        children: paragraphs,
      }],
    });

    const blob = await Packer.toBlob(wordDoc);
    const fileName = documentTitle ? `${documentTitle}.docx` : `文書_${new Date().toLocaleDateString()}.docx`;

    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(link.href);
  } catch (error) {
    console.error('Word保存エラー:', error);
    alert('Word保存に失敗しました');
  }
};

/** 小項目 プレビューハンドラ関数 */
export const handlePreview = async (
  content: string,
  paginateContent: () => Promise<void>,
  setIsPreviewMode: React.Dispatch<React.SetStateAction<boolean>>
) => {
  if (!content.trim()) {
    alert('コンテンツが空のため、プレビューできません。');
    return;
  }
  // 非同期処理である paginateContent() の完了を待ってから、プレビューモードに移行
  await paginateContent();
  setIsPreviewMode(true);
};
