import React, { useState } from 'react';
import { CheckCircle2, Download, Loader2, Printer } from 'lucide-react';
import type { Lang } from '../types';
import { UI_STRINGS } from '../data/uiStrings';

interface PdfExportActionsProps {
  lang: Lang;
  onExportPdf: () => Promise<void>;
  /**
   * 'surface' fits light/dark card toolbars (SectorDetailPage);
   * 'banner' fits white/glass controls on top of the gradient hero banner (LibraryMediaPage).
   */
  variant?: 'surface' | 'banner';
}

export const PdfExportActions: React.FC<PdfExportActionsProps> = ({
  lang,
  onExportPdf,
  variant = 'surface',
}) => {
  const [isExporting, setIsExporting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);

  const showNotice = (msg: string, error = false) => {
    setFeedback(msg);
    setIsError(error);
    window.setTimeout(() => {
      setFeedback((curr) => (curr === msg ? null : curr));
    }, 5000);
  };

  const handleDownloadPdf = async (fallbackReason = false) => {
    if (isExporting) return;
    setIsExporting(true);
    setFeedback(null);
    setIsError(false);
    try {
      await onExportPdf();
      showNotice(
        fallbackReason
          ? UI_STRINGS.common.printFallbackNotice[lang]
          : UI_STRINGS.common.pdfDownloaded[lang],
        false
      );
    } catch (err) {
      console.error('PDF export failed:', err);
      showNotice(UI_STRINGS.common.pdfExportError[lang], true);
    } finally {
      setIsExporting(false);
    }
  };

  const handlePrint = async () => {
    if (isExporting) return;
    const isInIframe = typeof window !== 'undefined' && window.self !== window.top;
    const start = performance.now();
    try {
      window.print();
    } catch {
      await handleDownloadPdf(true);
      return;
    }
    const elapsed = performance.now() - start;
    // In sandboxed preview iframes, window.print() is often silently blocked and returns immediately
    if (isInIframe && elapsed < 120) {
      await handleDownloadPdf(true);
    }
  };

  const downloadBtnClass =
    variant === 'banner'
      ? 'inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#0D47A1] hover:bg-[#E3F2FD] disabled:opacity-70 font-bold text-sm shadow transition-colors cursor-pointer'
      : 'inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0D47A1] dark:bg-[#0288D1] hover:bg-[#0288D1] dark:hover:bg-[#039BE5] disabled:opacity-70 text-white font-bold text-sm shadow-sm transition-colors cursor-pointer';

  const printBtnClass =
    variant === 'banner'
      ? 'inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/40 disabled:opacity-70 font-bold text-sm transition-colors cursor-pointer'
      : 'inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#0D1E38] hover:bg-[#E3F2FD] dark:hover:bg-[#102544] text-[#0D47A1] dark:text-[#E3F2FD] border-2 border-[#B3E5FC] dark:border-[#1E3A63] disabled:opacity-70 font-bold text-sm transition-colors cursor-pointer';

  return (
    <div className="flex flex-col items-start sm:items-end gap-2 no-print">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => handleDownloadPdf(false)}
          disabled={isExporting}
          className={downloadBtnClass}
        >
          {isExporting ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Download className="w-4 h-4" />
          )}
          <span>
            {isExporting
              ? UI_STRINGS.common.generatingPdf[lang]
              : UI_STRINGS.common.downloadPdf[lang]}
          </span>
        </button>

        <button
          type="button"
          onClick={handlePrint}
          disabled={isExporting}
          className={printBtnClass}
        >
          <Printer className="w-4 h-4" />
          <span>{UI_STRINGS.common.printPage[lang]}</span>
        </button>
      </div>

      {feedback && (
        <div
          role="status"
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm ${
            isError
              ? 'bg-[#D64545] text-white'
              : variant === 'banner'
                ? 'bg-[#061F4D]/90 text-[#FFE082] border border-[#D9A441]/60'
                : 'bg-[#22A06B] text-white'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}
    </div>
  );
};
