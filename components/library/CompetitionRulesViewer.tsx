'use client'

import * as React from 'react'
import { createPortal } from 'react-dom'
import {
  FileText,
  Download,
  ExternalLink,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  Printer,
  Scale,
  Award,
  AlertTriangle,
  CheckCircle2,
  Shield,
  Search,
  BookOpen,
  X,
  Flame,
  Zap,
} from 'lucide-react'
import { competitionRulesItems } from '@/data/library/rules/competitionRules'
import { ruleDocumentFileName, ruleDocuments } from '@/data/library/rules/ruleDocuments'
import { useLanguage } from '@/context/LanguageContext'
import { useDialog } from '@/lib/a11y'

interface CompetitionRulesViewerProps {
  onSelectRule?: (ruleId: string) => void
}

export function CompetitionRulesViewer({ onSelectRule }: CompetitionRulesViewerProps) {
  const { language } = useLanguage()
  const [activeRuleType, setActiveRuleType] = React.useState<'kyorugi' | 'poomsae'>('kyorugi')
  const [isPdfModalOpen, setIsPdfModalOpen] = React.useState(false)
  const pdfDialogRef = React.useRef<HTMLDivElement>(null)
  const pdfFrameRef = React.useRef<HTMLIFrameElement>(null)
  useDialog(isPdfModalOpen, pdfDialogRef, () => setIsPdfModalOpen(false))
  const [pdfZoom, setPdfZoom] = React.useState(100)
  const [activeRuleModal, setActiveRuleModal] = React.useState<any | null>(null)

  // Rulebook metadata and PDF paths live in data/library/rules/ruleDocuments.ts.
  const currentPdf = ruleDocuments[activeRuleType]

  return (
    <div className="space-y-8">
      {/* -------------------------------------------------------------------- */}
      {/* HEADER & RULEBOOK SELECTOR BAR (14px radius) */}
      {/* -------------------------------------------------------------------- */}
      <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-red">
                World Taekwondo Sanctioned
              </span>
              <span className="text-zinc-400">&bull;</span>
              <span className="text-[11px] text-zinc-500">{currentPdf.edition}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black uppercase text-zinc-900 dark:text-white tracking-tight">
              Competition Rulebook &amp; Scoring Matrix
            </h3>
            <p className="text-[13px] sm:text-sm text-zinc-500 mt-1 max-w-2xl">
              Official scoring standards, Gam-jeom penalty codes, sensor thresholds, and PDF document reader for World Kyorugi &amp; World Poomsae.
            </p>
          </div>

          {/* Quick PDF actions (only when the rulebook PDF is in public/docs) */}
          {currentPdf.file && (
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                onClick={() => setIsPdfModalOpen(true)}
                className="px-4 py-2.5 rounded-xl bg-brand-red hover:bg-zinc-900 text-white text-xs font-bold uppercase tracking-wider transition-all inline-flex items-center gap-2 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" /> Open PDF Reader Mode
              </button>

              <a
                href={currentPdf.file}
                download={ruleDocumentFileName(currentPdf)}
                className="px-3.5 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-2 border border-zinc-200 dark:border-zinc-700"
              >
                <Download className="w-3.5 h-3.5" /> Download PDF
              </a>
            </div>
          )}
        </div>

        {/* Category Switcher Tabs */}
        <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-zinc-100 dark:border-zinc-800">
          <button
            onClick={() => setActiveRuleType('kyorugi')}
            aria-pressed={activeRuleType === 'kyorugi'}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
              activeRuleType === 'kyorugi'
                ? 'bg-zinc-900 text-white dark:bg-white dark:text-black'
                : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400'
            }`}
          >
            <Zap className="w-3.5 h-3.5 text-brand-red" /> World Kyorugi (Sparring) Rules
          </button>

          <button
            onClick={() => setActiveRuleType('poomsae')}
            aria-pressed={activeRuleType === 'poomsae'}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
              activeRuleType === 'poomsae'
                ? 'bg-zinc-900 text-white dark:bg-white dark:text-black'
                : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400'
            }`}
          >
            <Award className="w-3.5 h-3.5 text-zinc-500" /> World Poomsae (Forms) Scoring Rules
          </button>
        </div>
      </div>

      {/* -------------------------------------------------------------------- */}
      {/* SCORING CHEAT SHEETS (KYORUGI VS POOMSAE) */}
      {/* -------------------------------------------------------------------- */}
      {activeRuleType === 'kyorugi' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Point Values Card */}
          <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 shadow-sm">
            <span className="text-[11px] font-bold uppercase tracking-wider text-brand-red block mb-2">
              WT points
            </span>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center p-2 rounded-lg bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800">
                <span className="text-zinc-600 dark:text-zinc-300">Punch to Body</span>
                <span className="font-bold text-zinc-900 dark:text-white">1 Point</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800">
                <span className="text-zinc-600 dark:text-zinc-300">Direct Body Kick (Hogu)</span>
                <span className="font-bold text-zinc-900 dark:text-white">2 Points</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800">
                <span className="text-zinc-600 dark:text-zinc-300">Direct Head Kick</span>
                <span className="font-bold text-zinc-900 dark:text-white">3 Points</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800">
                <span className="text-zinc-600 dark:text-zinc-300">Turning Kick to Body</span>
                <span className="font-bold text-brand-red">4 Points (Doubled)</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800">
                <span className="text-zinc-600 dark:text-zinc-300">Turning Kick to Head</span>
                <span className="font-bold text-brand-red">6 Points (Doubled)</span>
              </div>
            </div>
          </div>

          {/* Gam-Jeom Penalties Card */}
          <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 shadow-sm">
            <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 block mb-2">
              Gam-Jeom Infraction Codes
            </span>
            <ul className="space-y-1.5 text-[13px] text-zinc-600 dark:text-zinc-400">
              <li className="flex items-start gap-1.5">
                <span className="text-zinc-500 font-bold">&bull;</span>
                <span>Crossing the boundary line with any part of a foot.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-zinc-500 font-bold">&bull;</span>
                <span>Falling down to evade attack.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-zinc-500 font-bold">&bull;</span>
                <span>Holding, grabbing, or pushing opponent.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-zinc-500 font-bold">&bull;</span>
                <span>Lifting leg for &gt;3s without kicking (cut-kick stalling).</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-zinc-500 font-bold">&bull;</span>
                <strong className="text-zinc-800 dark:text-zinc-200">5 Gam-Jeoms in 1 round = Round Forfeit.</strong>
              </li>
            </ul>
          </div>

          {/* Best-of-3 & IVR Card */}
          <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 shadow-sm">
            <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 block mb-2">
              Best-of-3 &amp; IVR Quota
            </span>
            <div className="space-y-2 text-[13px] text-zinc-600 dark:text-zinc-400">
              <p>
                Matches are contested in <strong>3 independent 2-minute rounds</strong>. The first athlete to win 2 rounds claims victory immediately.
              </p>
              <div className="p-2.5 rounded-lg bg-zinc-500/10 border border-zinc-500/20 text-zinc-600 dark:text-zinc-400 text-xs">
                <strong>IVR Video Card:</strong> Each coach has 1 card per match. It is kept if the request succeeds and lost if it is rejected. With electronic headgear, only the referee can ask for a replay of a head kick.
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Accuracy Card */}
          <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 shadow-sm">
            <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 block mb-2">
              Accuracy Scoring (4.0 Max Base)
            </span>
            <div className="space-y-2 text-xs">
              <div className="p-2 rounded-lg bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800">
                <strong className="text-zinc-900 dark:text-white block mb-0.5">-0.1 Minor Deduction</strong>
                <span className="text-zinc-500">Slight tremor, incorrect eye focus, improper hand chambering.</span>
              </div>
              <div className="p-2 rounded-lg bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800">
                <strong className="text-zinc-900 dark:text-white block mb-0.5">-0.3 Major Deduction</strong>
                <span className="text-zinc-500">Wrong stance length (Ap-kubi/Dwit-kubi), missed movement, loud breathing.</span>
              </div>
            </div>
          </div>

          {/* Presentation Card */}
          <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 shadow-sm">
            <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 block mb-2">
              Presentation Scoring (6.0 Max Base)
            </span>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center p-2 rounded-lg bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800">
                <span className="text-zinc-700 dark:text-zinc-300">Speed &amp; Power</span>
                <span className="font-bold text-zinc-900 dark:text-white">2.0 Points Max</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800">
                <span className="text-zinc-700 dark:text-zinc-300">Rhythm &amp; Tempo Control</span>
                <span className="font-bold text-zinc-900 dark:text-white">2.0 Points Max</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800">
                <span className="text-zinc-700 dark:text-zinc-300">Expression of Energy &amp; Kihap</span>
                <span className="font-bold text-zinc-900 dark:text-white">2.0 Points Max</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------------------- */}
      {/* PDF VIEWER MODAL (Full Online Read, Download, Zoom & Print) */}
      {/* -------------------------------------------------------------------- */}
      {/* At the end of the page, see HistoryChronicleReader. */}
      {isPdfModalOpen && currentPdf.file && createPortal(
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 animate-fade-in"
          onClick={() => setIsPdfModalOpen(false)}
          ref={pdfDialogRef}
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          aria-labelledby="rules-viewer-title"
        >
          <div className="absolute inset-0 bg-black/80 backdrop-blur-2xl" />

          <div
            className="dark relative w-full max-w-5xl bg-zinc-900 text-white shadow-2xl rounded-2xl border border-zinc-800 overflow-hidden h-[92dvh] flex flex-col z-10 animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* PDF Viewer Control Bar */}
            <div className="p-3 sm:p-4 bg-zinc-950 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <FileText className="w-4 h-4 text-brand-red shrink-0" />
                <div className="min-w-0">
                  <h4 id="rules-viewer-title" className="text-xs sm:text-sm font-bold min-w-0 break-words max-w-xs sm:max-w-md">
                    {currentPdf.title}
                  </h4>
                  <span className="text-[11px] text-zinc-400 block">
                    {currentPdf.edition} &bull; {currentPdf.pages} Pages &bull; {currentPdf.inForceDate}
                  </span>
                </div>
              </div>

              {/* Viewer Controls */}
              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  onClick={() => setPdfZoom((z) => Math.max(50, z - 15))}
                  className="coarse:min-h-[44px] coarse:min-w-[44px] inline-flex items-center justify-center p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs"
                  title="Zoom Out"
                  aria-label="Zoom out"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <span className="text-xs px-2 text-zinc-400">{pdfZoom}%</span>
                <button
                  onClick={() => setPdfZoom((z) => Math.min(200, z + 15))}
                  className="coarse:min-h-[44px] coarse:min-w-[44px] inline-flex items-center justify-center p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs"
                  title="Zoom In"
                  aria-label="Zoom in"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>

                <div className="h-4 w-px bg-zinc-800 mx-1" />

                <a
                  href={currentPdf.file}
                  download={ruleDocumentFileName(currentPdf)}
                  className="px-3 py-1.5 rounded-lg bg-brand-red text-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 shadow-sm coarse:min-h-[44px]"
                >
                  <Download className="w-3.5 h-3.5" /> Download
                </a>

                <button
                  onClick={() => {
                    // The document, not the page behind this window; a browser that cannot print the frame opens the file.
                    try {
                      pdfFrameRef.current?.contentWindow?.focus()
                      pdfFrameRef.current?.contentWindow?.print()
                    } catch {
                      window.open(currentPdf.file, '_blank', 'noopener')
                    }
                  }}
                  className="coarse:min-h-[44px] coarse:min-w-[44px] inline-flex items-center justify-center p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs"
                  title="Print"
                  aria-label="Print"
                >
                  <Printer className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => setIsPdfModalOpen(false)}
                  className="dark flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg bg-zinc-900 hover:bg-red-600 text-white text-xs transition-colors sm:ml-1"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Embedded PDF Frame / Fallback Viewer */}
            <div className="flex-1 bg-zinc-950 overflow-auto p-4 sm:p-8 flex items-center justify-center">
              <div
                className="w-full h-full bg-white rounded-lg shadow-xl overflow-hidden transition-transform duration-200 relative flex flex-col"
                style={{ transform: `scale(${pdfZoom / 100})`, transformOrigin: 'top center' }}
              >
                {/* Iframe with fallback placeholder */}
                <iframe
                  ref={pdfFrameRef}
                  src={`${currentPdf.file}#toolbar=0&navpanes=0`}
                  title={currentPdf.title}
                  className="w-full h-full border-0 min-h-[500px]"
                />
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  )
}
