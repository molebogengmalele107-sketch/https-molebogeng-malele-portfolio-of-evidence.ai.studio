import React, { useEffect, useRef, useState } from 'react';
import {
  Download,
  Eye,
  FileText,
  ImagePlus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { EVIDENCE_SLOTS_FALLBACK_NOTE } from './evidenceConstants';
import {
  EvidenceSlot,
  INITIAL_EVIDENCE_SLOTS,
  UploadedEvidence,
} from '../data/portfolioData';

interface EvidenceVaultProps {
  uploads: Record<string, UploadedEvidence>;
  onUpload: (item: UploadedEvidence) => void;
  onRemove: (slotId: string) => void;
  onUpdateCaption: (slotId: string, caption: string) => void;
}

const MAX_PDF_BYTES = 3 * 1024 * 1024;
const MAX_IMAGE_DIM = 1600;

function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const src = typeof reader.result === 'string' ? reader.result : '';
      if (!src) {
        reject(new Error('Empty image data'));
        return;
      }
      if (file.size <= 900 * 1024) {
        resolve(src);
        return;
      }
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > MAX_IMAGE_DIM || height > MAX_IMAGE_DIM) {
          const ratio = Math.min(MAX_IMAGE_DIM / width, MAX_IMAGE_DIM / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(src);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.onerror = () => reject(new Error('Could not process image'));
      img.src = src;
    };
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.readAsDataURL(file);
  });
}

export const EvidenceVault: React.FC<EvidenceVaultProps> = ({
  uploads,
  onUpload,
  onRemove,
  onUpdateCaption,
}) => {
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [dragSlotId, setDragSlotId] = useState<string | null>(null);
  const [lightboxItem, setLightboxItem] = useState<{
    slot: EvidenceSlot;
    evidence: UploadedEvidence;
  } | null>(null);

  const fileInputsRef = useRef<Record<string, HTMLInputElement | null>>({});

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleFileChange = async (slot: EvidenceSlot, file: File | undefined) => {
    if (!file) return;
    setErrorMsg(null);

    const isImage = file.type.startsWith('image/');
    const isPdf = file.type === 'application/pdf';

    if (!isImage && !isPdf) {
      setErrorMsg(
        `Unsupported file format for ${slot.annexCode}. Please attach a JPG, PNG, WebP photo or PDF document.`
      );
      return;
    }

    const today = new Date().toLocaleDateString('en-ZA', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });

    if (isImage) {
      try {
        const dataUrl = await compressImageFile(file);
        onUpload({
          slotId: slot.id,
          fileName: file.name,
          fileType: 'image/jpeg',
          dataUrl,
          caption: `${slot.title} — verified copy attached by Molebogeng Malele`,
          dateAdded: today,
        });
      } catch {
        setErrorMsg(`Could not process "${file.name}". Please try another photo.`);
      }
      return;
    }

    if (file.size > MAX_PDF_BYTES) {
      setErrorMsg(
        `PDF "${file.name}" exceeds 3 MB. Please compress the PDF or upload a clear photo/scan instead.`
      );
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) return;
      onUpload({
        slotId: slot.id,
        fileName: file.name,
        fileType: file.type,
        dataUrl: result,
        caption: `${slot.title} — verified PDF attached by Molebogeng Malele`,
        dateAdded: today,
      });
    };
    reader.onerror = () => {
      setErrorMsg(`Could not read "${file.name}". Please try another file.`);
    };
    reader.readAsDataURL(file);
  };

  const attachedTotal = INITIAL_EVIDENCE_SLOTS.filter((s) =>
    Boolean(uploads[s.id])
  ).length;

  return (
    <section id="evidence" className="py-14 md:py-16 border-b border-gray-200 print-page-break">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-8">
          <p className="text-xs font-medium text-gray-500 mb-2">
            Section 07 · Certified Supporting Documents ({attachedTotal} of{' '}
            {INITIAL_EVIDENCE_SLOTS.length} attached)
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-gray-900 text-balance">
            Evidence Annexes &amp; Certificates
          </h2>
          <p className="text-[15px] text-gray-600 mt-2 max-w-3xl leading-relaxed">
            {EVIDENCE_SLOTS_FALLBACK_NOTE}
          </p>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="mb-6 p-4 rounded-lg border border-red-200 bg-red-50 text-sm text-red-800 flex items-start justify-between gap-4"
          >
            <span>{errorMsg}</span>
            <button
              type="button"
              onClick={() => setErrorMsg(null)}
              aria-label="Dismiss error"
              className="text-red-700 hover:text-red-900 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* 2-Column Evidence Grid for Annex A1 & Annex A2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {INITIAL_EVIDENCE_SLOTS.map((slot) => {
            const attached = uploads[slot.id];
            const visualSrc = attached?.previewUrl || (attached?.fileType.startsWith('image/') ? attached.dataUrl : undefined);
            const isDragging = dragSlotId === slot.id;

            return (
              <div
                key={slot.id}
                className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col justify-between print-break-inside-avoid"
              >
                <div>
                  {/* Quiet Metadata Header */}
                  <div className="flex items-center justify-between gap-2 text-xs text-gray-500 mb-2">
                    <span className="font-mono font-semibold text-[#1D4ED8]">
                      {slot.annexCode}
                    </span>
                    <span>
                      {slot.categoryLabel} · {attached ? 'Attached' : 'Space Reserved'}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-gray-900">
                    {slot.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 mb-4">{slot.requiredFor}</p>

                  {/* Visible Attached Document Frame */}
                  {attached ? (
                    <div className="border border-gray-200 rounded-lg overflow-hidden bg-white mb-4">
                      {visualSrc ? (
                        <div className="w-full bg-gray-50 overflow-hidden relative border-b border-gray-200">
                          <img
                            src={visualSrc}
                            alt={attached.caption || slot.title}
                            referrerPolicy="no-referrer"
                            className="w-full aspect-[3/4] object-contain bg-white"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setLightboxItem({ slot, evidence: attached })
                            }
                            className="no-print absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white/95 text-gray-900 rounded-md border border-gray-300 hover:bg-white shadow-sm cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Inspect Full Document</span>
                          </button>
                        </div>
                      ) : (
                        <div className="w-full aspect-[3/4] bg-gray-100 overflow-hidden relative border-b border-gray-200 no-print">
                          <iframe
                            src={`${attached.dataUrl}#toolbar=0&navpanes=0`}
                            title={slot.title}
                            className="w-full h-full bg-white"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setLightboxItem({ slot, evidence: attached })
                            }
                            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white/95 text-gray-900 rounded-md border border-gray-300 hover:bg-white shadow-sm cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Inspect PDF</span>
                          </button>
                        </div>
                      )}

                      <div className="px-4 py-3 flex items-center justify-between gap-3 bg-gray-50/70 border-b border-gray-200">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <FileText
                            className="w-4 h-4 text-[#1D4ED8] shrink-0"
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-medium text-gray-900 truncate">
                              {attached.fileName}
                            </p>
                            <p className="text-[11px] text-gray-500">
                              Attached {attached.dateAdded}
                            </p>
                          </div>
                        </div>

                        <a
                          href={attached.dataUrl}
                          download={attached.fileName}
                          className="no-print inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-gray-700 bg-white border border-gray-200 rounded-md hover:bg-gray-100 whitespace-nowrap shrink-0"
                        >
                          <Download className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Download PDF</span>
                        </a>
                      </div>

                      {/* Editable Caption */}
                      <div className="p-3 bg-white">
                        <label
                          htmlFor={`caption-${slot.id}`}
                          className="sr-only"
                        >
                          Evidence caption for {slot.title}
                        </label>
                        <input
                          id={`caption-${slot.id}`}
                          type="text"
                          value={attached.caption}
                          onChange={(e) =>
                            onUpdateCaption(slot.id, e.target.value)
                          }
                          className="w-full text-xs text-gray-700 bg-transparent border-0 focus:outline-none focus:ring-0 p-0"
                          placeholder="Add photo or certificate caption..."
                        />
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => fileInputsRef.current[slot.id]?.click()}
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDragSlotId(slot.id);
                      }}
                      onDragLeave={() => setDragSlotId(null)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setDragSlotId(null);
                        void handleFileChange(slot, e.dataTransfer.files?.[0]);
                      }}
                      className={`w-full border border-dashed rounded-lg p-6 text-center mb-4 min-h-[240px] flex flex-col items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                        isDragging
                          ? 'border-[#1D4ED8] bg-blue-50/70'
                          : 'border-gray-300 bg-gray-50/70 hover:border-gray-400 hover:bg-gray-100/70'
                      }`}
                    >
                      <ImagePlus
                        className="w-7 h-7 text-gray-400 mb-2.5 no-print"
                        aria-hidden="true"
                      />
                      <span className="text-xs font-medium text-gray-700 max-w-xs leading-relaxed">
                        {slot.guidance}
                      </span>
                      <span className="hidden print-only text-[11px] font-mono text-gray-500 mt-4 pt-4 border-t border-dashed border-gray-300 w-full">
                        [ Space reserved for physical certified copy · Assessor Initials: ______ ]
                      </span>
                    </button>
                  )}
                </div>

                {/* Actions Row */}
                <div className="no-print flex items-center justify-between gap-3 pt-2 border-t border-gray-100">
                  <input
                    ref={(el) => {
                      fileInputsRef.current[slot.id] = el;
                    }}
                    type="file"
                    accept="image/*,application/pdf"
                    className="hidden"
                    onChange={(e) => {
                      void handleFileChange(slot, e.target.files?.[0]);
                      e.target.value = '';
                    }}
                  />

                  <button
                    type="button"
                    onClick={() => fileInputsRef.current[slot.id]?.click()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-gray-800 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                  >
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{attached ? 'Replace File' : 'Attach Photo / PDF'}</span>
                  </button>

                  {attached ? (
                    <button
                      type="button"
                      onClick={() => onRemove(slot.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-red-700 hover:bg-red-50 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  ) : (
                    <span className="text-[11px] text-gray-400 font-mono">
                      Photos auto-sized · PDF &le; 3 MB
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.slot.title}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-gray-200">
              <div>
                <p className="text-xs font-mono text-[#1D4ED8] font-semibold">
                  {lightboxItem.slot.annexCode} · {lightboxItem.evidence.dateAdded}
                </p>
                <h4 className="font-display text-base font-semibold text-gray-900">
                  {lightboxItem.slot.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close evidence preview"
                className="p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-gray-950 flex items-center justify-center max-h-[75vh] overflow-auto">
              {lightboxItem.evidence.previewUrl ||
              lightboxItem.evidence.fileType.startsWith('image/') ? (
                <img
                  src={
                    lightboxItem.evidence.previewUrl ||
                    lightboxItem.evidence.dataUrl
                  }
                  alt={lightboxItem.evidence.caption}
                  className="max-w-full max-h-[75vh] object-contain bg-white"
                />
              ) : (
                <iframe
                  src={lightboxItem.evidence.dataUrl}
                  title={lightboxItem.slot.title}
                  className="w-full h-[75vh] bg-white"
                />
              )}
            </div>
            <div className="px-5 py-3 bg-white border-t border-gray-200 text-xs text-gray-600 flex items-center justify-between gap-4">
              <span>{lightboxItem.evidence.caption}</span>
              <a
                href={lightboxItem.evidence.dataUrl}
                download={lightboxItem.evidence.fileName}
                className="inline-flex items-center gap-1.5 text-[#1D4ED8] font-medium hover:underline whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
