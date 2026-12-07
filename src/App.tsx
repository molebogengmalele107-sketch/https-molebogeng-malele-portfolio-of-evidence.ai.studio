import { useEffect, useState } from 'react';
import { Printer } from 'lucide-react';
import { DeclarationModal } from './components/DeclarationModal';
import { EvidenceVault } from './components/EvidenceVault';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TechnicalCompetencies } from './components/TechnicalCompetencies';
import {
  ABOUT_ME_CONTENT,
  CAREER_GOAL_CONTENT,
  DEFAULT_ATTACHED_EVIDENCE,
  DEFAULT_LEARNER_META,
  EDUCATION_ITEMS,
  INITIAL_EVIDENCE_SLOTS,
  LearnerProfileMeta,
  PRACTICAL_EXPERIENCE_ITEMS,
  UploadedEvidence,
  WORK_EXPERIENCE_ITEMS,
} from './data/portfolioData';

const STORAGE_EVIDENCE_KEY = 'molebogeng_poe_evidence_v1';
const STORAGE_DISMISSED_DEFAULTS_KEY = 'molebogeng_poe_dismissed_defaults_v1';
const STORAGE_META_KEY = 'molebogeng_poe_meta_v1';

export default function App() {
  const [dismissedDefaults, setDismissedDefaults] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_DISMISSED_DEFAULTS_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [uploads, setUploads] = useState<Record<string, UploadedEvidence>>(() => {
    let savedUploads: Record<string, UploadedEvidence> = {};
    try {
      const saved = localStorage.getItem(STORAGE_EVIDENCE_KEY);
      savedUploads = saved ? (JSON.parse(saved) as Record<string, UploadedEvidence>) : {};
    } catch {
      savedUploads = {};
    }
    let dismissed: string[] = [];
    try {
      const savedDismissed = localStorage.getItem(STORAGE_DISMISSED_DEFAULTS_KEY);
      dismissed = savedDismissed ? (JSON.parse(savedDismissed) as string[]) : [];
    } catch {
      dismissed = [];
    }
    const merged: Record<string, UploadedEvidence> = { ...savedUploads };
    for (const [slotId, evidence] of Object.entries(DEFAULT_ATTACHED_EVIDENCE)) {
      if (!merged[slotId] && !dismissed.includes(slotId)) {
        merged[slotId] = evidence;
      } else if (
        merged[slotId] &&
        merged[slotId].dataUrl === evidence.dataUrl &&
        !merged[slotId].previewUrl &&
        evidence.previewUrl
      ) {
        merged[slotId] = { ...merged[slotId], previewUrl: evidence.previewUrl };
      }
    }
    return merged;
  });

  const [learnerMeta, setLearnerMeta] = useState<LearnerProfileMeta>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_META_KEY);
      return saved ? (JSON.parse(saved) as LearnerProfileMeta) : DEFAULT_LEARNER_META;
    } catch {
      return DEFAULT_LEARNER_META;
    }
  });

  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_EVIDENCE_KEY, JSON.stringify(uploads));
    } catch {
      // Ignore quota exceeded gracefully
    }
  }, [uploads]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_META_KEY, JSON.stringify(learnerMeta));
    } catch {
      // Ignore storage error gracefully
    }
  }, [learnerMeta]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_DISMISSED_DEFAULTS_KEY,
        JSON.stringify(dismissedDefaults)
      );
    } catch {
      // Ignore storage error gracefully
    }
  }, [dismissedDefaults]);

  const handleUpload = (item: UploadedEvidence) => {
    setDismissedDefaults((prev) => prev.filter((id) => id !== item.slotId));
    setUploads((prev) => ({ ...prev, [item.slotId]: item }));
  };

  const handleRemove = (slotId: string) => {
    if (DEFAULT_ATTACHED_EVIDENCE[slotId]) {
      setDismissedDefaults((prev) =>
        prev.includes(slotId) ? prev : [...prev, slotId]
      );
    }
    setUploads((prev) => {
      const next = { ...prev };
      delete next[slotId];
      return next;
    });
  };

  const handleUpdateCaption = (slotId: string, caption: string) => {
    setUploads((prev) => {
      const existing = prev[slotId];
      if (!existing) return prev;
      return {
        ...prev,
        [slotId]: { ...existing, caption },
      };
    });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="relative min-h-screen bg-[#FAFAFA] text-[#111827]">
      {/* Fixed Liverpool flared-serif background typography layer */}
      <div
        aria-hidden="true"
        className="no-print fixed inset-0 pointer-events-none z-0 overflow-hidden select-none flex flex-col justify-between py-6 opacity-[0.065]"
      >
        {Array.from({ length: 7 }).map((_, rowIdx) => (
          <div
            key={rowIdx}
            className="flex items-center justify-around whitespace-nowrap -rotate-12 scale-110"
          >
            {Array.from({ length: 4 }).map((__, colIdx) => (
              <span
                key={colIdx}
                className="font-liverpool text-4xl sm:text-5xl font-bold tracking-[0.22em] text-[#C8102E] px-10"
              >
                LIVERPOOL
              </span>
            ))}
          </div>
        ))}
      </div>

      <div className="relative z-10">
        <Header onPrint={handlePrint} />

        <main>
        <HeroSection
          learnerMeta={learnerMeta}
          uploadedCount={INITIAL_EVIDENCE_SLOTS.filter((s) => Boolean(uploads[s.id])).length}
          totalSlots={INITIAL_EVIDENCE_SLOTS.length}
          onEditDetails={() => setIsModalOpen(true)}
        />

        {/* Section 01: About Me */}
        <section id="about" className="py-14 md:py-16 border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-medium text-gray-500 mb-2">
                  Section 01 · Personal Introduction
                </p>
                <h2 className="font-display text-3xl font-bold tracking-tight text-gray-900 text-balance">
                  About Me
                </h2>
                <dl className="mt-6 border-t border-gray-200 divide-y divide-gray-200 text-sm">
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-gray-500">Full Name</dt>
                    <dd className="font-medium text-gray-900 text-right">
                      {learnerMeta.fullName}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-gray-500">Location</dt>
                    <dd className="font-medium text-gray-900 text-right">
                      {learnerMeta.location}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-gray-500">Email</dt>
                    <dd className="font-medium text-gray-900 text-right break-all">
                      {learnerMeta.email}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-gray-500">Phone</dt>
                    <dd className="font-medium text-gray-900 text-right">
                      {learnerMeta.phone}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-gray-500">SETA / Provider</dt>
                    <dd className="font-medium text-gray-900 text-right">
                      {learnerMeta.setaBody} · {learnerMeta.trainingProvider}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="lg:col-span-8">
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-gray-900 mb-5 text-balance">
                  {ABOUT_ME_CONTENT.headline}
                </h3>
                <div className="space-y-4 text-[15px] sm:text-base text-gray-700 leading-[1.75]">
                  {ABOUT_ME_CONTENT.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 02: Education */}
        <section id="education" className="py-14 md:py-16 border-b border-gray-200 bg-white/60">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-8">
              <p className="text-xs font-medium text-gray-500 mb-2">
                Section 02 · Academic &amp; Learnership Training
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-gray-900 text-balance">
                Education
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {EDUCATION_ITEMS.map((edu) => (
                <article
                  key={edu.id}
                  className="bg-white border border-gray-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between print-break-inside-avoid"
                >
                  <div>
                    <p className="text-xs font-medium text-gray-500 mb-2 flex items-center gap-2">
                      <span>{edu.period}</span>
                      <span aria-hidden="true">·</span>
                      <span>{edu.fundingOrAccreditation}</span>
                    </p>
                    <h3 className="font-display text-xl font-semibold text-gray-900">
                      {edu.qualification}
                    </h3>
                    <p className="text-sm font-medium text-[#1D4ED8] mt-1">
                      {edu.institution}
                    </p>
                    <p className="text-[15px] text-gray-700 leading-relaxed mt-4">
                      {edu.description}
                    </p>
                  </div>

                  <ul className="mt-5 pt-5 border-t border-gray-200 space-y-2 text-sm text-gray-700">
                    {edu.outcomes.map((outcome, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          className="font-mono text-xs text-gray-400 mt-0.5 shrink-0"
                          aria-hidden="true"
                        >
                          —
                        </span>
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 03: Work Experience */}
        <section id="experience" className="py-14 md:py-16 border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-8">
              <p className="text-xs font-medium text-gray-500 mb-2">
                Section 03 · Employment History
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-gray-900 text-balance">
                Work Experience
              </h2>
              <p className="text-[15px] text-gray-600 mt-2 max-w-2xl leading-relaxed">
                I am currently gaining hands-on IT workplace experience as a Technical Support Intern at Mavis Strategic Partners, building on my prior roles in stock control and frontline customer service.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {WORK_EXPERIENCE_ITEMS.map((job) => (
                <article
                  key={job.id}
                  className={`bg-white border border-gray-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between print-break-inside-avoid ${
                    job.duration === 'Current' ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500 mb-2">
                      <span>{job.employer}</span>
                      <span className="font-mono tabular-nums font-medium text-gray-700">
                        {job.duration === 'Current' ? 'Status: Current Role' : `Duration: ${job.duration}`}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-gray-900">
                      {job.role}
                    </h3>
                    <p className="text-[15px] text-gray-700 leading-relaxed mt-3">
                      {job.overview}
                    </p>

                    <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mt-6 mb-3">
                      Key Duties Performed
                    </h4>
                    <ul className="space-y-2.5 text-sm text-gray-700 leading-relaxed">
                      {job.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span
                            className="font-mono text-xs text-[#1D4ED8] mt-0.5 shrink-0"
                            aria-hidden="true"
                          >
                            0{idx + 1}.
                          </span>
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-5 border-t border-gray-100">
                    <p className="text-xs font-semibold text-gray-900 mb-1">
                      How this supports IT Technical Support
                    </p>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {job.itTransferableSkill}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 04: Technical Abilities */}
        <TechnicalCompetencies />

        {/* Section 05: Practical Experience */}
        <section id="practical" className="py-14 md:py-16 border-b border-gray-200 bg-white/60">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-8">
              <p className="text-xs font-medium text-gray-500 mb-2">
                Section 05 · Bridging Theory &amp; Workplace Practice
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-gray-900 text-balance">
                Practical Experience
              </h2>
              <p className="text-[15px] text-gray-600 mt-2 max-w-3xl leading-relaxed">
                I have applied my technical abilities directly in classroom practicals at Talent Centric while drawing on the discipline, customer care, stock accuracy, and safe payment-handling habits built at Clipa Sales and TotalEnergies.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {PRACTICAL_EXPERIENCE_ITEMS.map((item) => (
                <article
                  key={item.id}
                  className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col justify-between print-break-inside-avoid"
                >
                  <div>
                    <p className="text-xs font-medium text-gray-500 mb-2 flex items-center gap-2">
                      <span className="font-mono font-semibold text-[#1D4ED8]">
                        {item.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.setting}</span>
                    </p>
                    <h3 className="font-display text-lg font-semibold text-gray-900 mb-3">
                      {item.context}
                    </h3>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-gray-200">
                    <p className="text-xs font-semibold text-gray-900 mb-1">
                      Demonstrated Practical Outcome
                    </p>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {item.evidenceOutcome}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 06: Career Goal */}
        <section id="goal" className="py-14 md:py-16 border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium text-gray-500 mb-2">
                  Section 06 · Career Direction
                </p>
                <h2 className="font-display text-3xl font-bold tracking-tight text-gray-900 text-balance">
                  Career Goal
                </h2>
                <p className="text-sm font-medium text-[#1D4ED8] mt-3">
                  {CAREER_GOAL_CONTENT.heading}
                </p>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <p className="text-base text-gray-700 leading-[1.75]">
                  {CAREER_GOAL_CONTENT.statement}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  {CAREER_GOAL_CONTENT.milestones.map((m) => (
                    <div
                      key={m.phase}
                      className="bg-white border border-gray-200 rounded-lg p-4 print-break-inside-avoid"
                    >
                      <p className="text-xs font-mono font-semibold text-[#1D4ED8] mb-1">
                        {m.phase}
                      </p>
                      <p className="text-sm font-semibold text-gray-900">
                        {m.title}
                      </p>
                      <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
                        {m.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 07: Interactive Evidence, Photos & Certificates Vault */}
        <EvidenceVault
          uploads={uploads}
          onUpload={handleUpload}
          onRemove={handleRemove}
          onUpdateCaption={handleUpdateCaption}
        />

        {/* Section 08: Declaration of Authenticity & Sign-Off */}
        <section id="declaration" className="py-14 md:py-16 bg-white/60">
          <div className="max-w-6xl mx-auto px-6">
            <div className="border border-gray-200 rounded-xl p-6 sm:p-10 bg-white print-break-inside-avoid">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-200">
                <div>
                  <p className="text-xs font-medium text-gray-500 mb-1">
                    Section 08 · MICT SETA PoE Submission Sign-Off
                  </p>
                  <h2 className="font-display text-2xl font-bold text-gray-900">
                    Learner Declaration of Authenticity
                  </h2>
                </div>

                <div className="no-print flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="px-3.5 py-2 text-xs font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer"
                  >
                    Edit Details
                  </button>
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E40AF] cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Print Complete PoE</span>
                  </button>
                </div>
              </div>

              <p className="text-sm sm:text-[15px] text-gray-700 leading-relaxed mt-6">
                I, <strong className="text-gray-900">{learnerMeta.fullName}</strong> (Ref:{' '}
                <span className="font-mono text-xs text-gray-800">
                  {learnerMeta.idOrLearnerRef}
                </span>
                ), hereby declare that the work, practical reflections, and supporting evidence presented in this Portfolio of Evidence for the{' '}
                <strong className="text-gray-900">{learnerMeta.qualificationTitle}</strong> at{' '}
                <strong className="text-gray-900">{learnerMeta.trainingProvider}</strong> ({learnerMeta.setaBody}) are a true and authentic record of my own learning, workplace history, and competence.
              </p>

              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-gray-200">
                <div>
                  <p className="text-xs font-medium text-gray-500 mb-8">
                    Learner Signature &amp; Date
                  </p>
                  <div className="border-b border-gray-400 pb-1.5 flex items-baseline justify-between text-xs text-gray-700">
                    <span>{learnerMeta.fullName}</span>
                    <span className="font-mono">{learnerMeta.submissionDate}</span>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium text-gray-500 mb-8">
                    Assessor / Moderator Verification &amp; Date
                  </p>
                  <div className="border-b border-gray-400 pb-1.5 flex items-baseline justify-between text-xs text-gray-700">
                    <span>{learnerMeta.assessorName}</span>
                    <span className="font-mono">Date: ____ / ____ / 202_</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="no-print border-t border-gray-200 bg-[#FAFAFA]/85 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-gray-500">
          <p>
            {learnerMeta.fullName} · Technical Support NQF Level 4 Portfolio of Evidence ·{' '}
            {learnerMeta.location}
          </p>
          <div className="flex items-center gap-5">
            <a href="#top" className="hover:text-gray-900 transition-colors">
              Back to top
            </a>
            <a href="#evidence" className="hover:text-gray-900 transition-colors">
              Evidence Annexes
            </a>
          </div>
        </div>
      </footer>

      <DeclarationModal
        isOpen={isModalOpen}
        meta={learnerMeta}
        onClose={() => setIsModalOpen(false)}
        onSave={setLearnerMeta}
      />
      </div>
    </div>
  );
}
