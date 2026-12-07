import React, { useState } from 'react';
import { FileEdit, FolderCheck, MonitorCheck } from 'lucide-react';
import { LearnerProfileMeta } from '../data/portfolioData';

interface HeroSectionProps {
  learnerMeta: LearnerProfileMeta;
  uploadedCount: number;
  totalSlots: number;
  onEditDetails: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  learnerMeta,
  uploadedCount,
  totalSlots,
  onEditDetails,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="top" className="pt-10 pb-12 md:pt-14 md:pb-16 border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-6">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Typographic hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-between py-1">
            <div>
              <p className="font-display text-[20pt] leading-tight font-bold tracking-tight text-gray-900 mb-2">
                {learnerMeta.fullName}
              </p>

              <p className="text-xs font-medium text-gray-500 flex flex-wrap items-center gap-2 mb-4">
                <span>Technical Support Learnership</span>
                <span aria-hidden="true">·</span>
                <span>MICT SETA Funded</span>
                <span aria-hidden="true">·</span>
                <span>{learnerMeta.location}</span>
              </p>

              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 text-balance leading-[1.1] mb-5">
                Portfolio of Evidence
              </h1>

              <p className="text-base sm:text-lg text-gray-700 leading-relaxed max-w-2xl mb-4">
                I am <strong className="font-bold text-gray-900">{learnerMeta.fullName}</strong>, submitting this Portfolio of Evidence as formal proof of competence toward the{' '}
                <span className="text-gray-900 font-medium">{learnerMeta.qualificationTitle}</span> at{' '}
                <span className="text-gray-900 font-medium">{learnerMeta.trainingProvider}</span>.
              </p>

              <p className="text-[15px] text-gray-600 leading-relaxed max-w-2xl">
                This dossier documents my personal background, academic progression, workplace experience in stock control and customer service, detailed technical support capabilities, and verified evidence annexes.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 no-print">
              <a
                href="#evidence"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                <FolderCheck className="w-4 h-4" aria-hidden="true" />
                <span>
                  {uploadedCount === totalSlots ? 'View Evidence' : 'Attach Evidence'} ({uploadedCount}/{totalSlots})
                </span>
              </a>

              <button
                type="button"
                onClick={onEditDetails}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:text-gray-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                <FileEdit className="w-4 h-4" aria-hidden="true" />
                <span>Personalize Cover Details</span>
              </button>
            </div>
          </div>

          {/* Right Column: Editorial Workbench Photography */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative w-full h-72 sm:h-80 lg:h-full min-h-[280px] rounded-xl overflow-hidden border border-gray-200 bg-gray-100">
              {!imgFailed ? (
                <img
                  src="/src/assets/images/hero_tech_workbench_1796217281452.jpg"
                  alt="Technical support workbench with open desktop tower, precision tools, and Cat6 cabling"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-100 to-slate-200 text-slate-600">
                  <MonitorCheck className="w-10 h-10 mb-3 text-slate-500" aria-hidden="true" />
                  <p className="text-sm font-medium text-slate-800">Technical Support Workbench</p>
                  <p className="text-xs text-slate-500 mt-1">Hardware, Cabling &amp; Desktop Diagnostics</p>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-4">
                <p className="text-xs font-medium text-white/95">
                  Midrand, Gauteng · Hardware, Cabling &amp; End-User Desktop Support
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Summary Strip below Hero Split */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border border-gray-200 rounded-xl bg-white divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
          <div className="p-5">
            <p className="text-xs font-medium text-gray-500 mb-1">Qualification Level</p>
            <p className="font-display text-lg font-semibold text-gray-900 tabular-nums">
              NQF Level 4
            </p>
            <p className="text-xs text-gray-500 mt-0.5">IT Technical Support</p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-gray-500 mb-1">Training Provider</p>
            <p className="font-display text-lg font-semibold text-gray-900">
              {learnerMeta.trainingProvider}
            </p>
            <p className="text-xs text-gray-500 mt-0.5">Accredited Learnership</p>
          </div>
          <div className="p-5 border-t lg:border-t-0 border-gray-200">
            <p className="text-xs font-medium text-gray-500 mb-1">Funding SETA</p>
            <p className="font-display text-lg font-semibold text-gray-900">
              {learnerMeta.setaBody}
            </p>
            <p className="text-xs text-gray-500 mt-0.5">South Africa</p>
          </div>
          <div className="p-5 border-t lg:border-t-0 border-gray-200">
            <p className="text-xs font-medium text-gray-500 mb-1">Current Role</p>
            <p className="font-display text-lg font-semibold text-gray-900">
              Technical Support Intern
            </p>
            <p className="text-xs text-gray-500 mt-0.5">Mavis Strategic Partners</p>
          </div>
        </div>
      </div>
    </section>
  );
};
