import React from 'react';
import { Printer } from 'lucide-react';

interface HeaderProps {
  onPrint: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onPrint }) => {
  return (
    <header className="no-print sticky top-0 z-30 bg-[#FAFAFA]/95 backdrop-blur-sm border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-gray-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] rounded"
        >
          Molebogeng Malele
        </a>

        {/* Zone 2: 5 clean single-line text navigation links */}
        <nav
          aria-label="Primary sections"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600"
        >
          <a
            href="#about"
            className="hover:text-gray-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            About
          </a>
          <a
            href="#experience"
            className="hover:text-gray-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Experience
          </a>
          <a
            href="#technical"
            className="hover:text-gray-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Technical
          </a>
          <a
            href="#practical"
            className="hover:text-gray-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Practical
          </a>
          <a
            href="#evidence"
            className="hover:text-gray-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Evidence
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onPrint}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Print / Export PoE</span>
          </button>
        </div>
      </div>
    </header>
  );
};
