export type CompetencyCategory =
  | 'all'
  | 'hardware-cabling'
  | 'software-helpdesk'
  | 'coding-service';

export type EvidenceCategory =
  | 'all'
  | 'certificates'
  | 'workplace'
  | 'practicals';

export interface CompetencyStep {
  stepNumber: string;
  action: string;
  detail: string;
}

export interface TechnicalCompetency {
  id: string;
  index: string;
  title: string;
  category: Exclude<CompetencyCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  narrative: string;
  procedures: CompetencyStep[];
  toolsAndStandards: string[];
  imageUrl?: string;
  imageAlt?: string;
  imageCaption?: string;
  codePreview?: {
    htmlSnippet: string;
    cssSnippet: string;
    ipoNote: string;
  };
}

export interface EducationItem {
  id: string;
  period: string;
  qualification: string;
  institution: string;
  fundingOrAccreditation: string;
  description: string;
  outcomes: string[];
}

export interface WorkExperienceItem {
  id: string;
  role: string;
  employer: string;
  duration: string;
  location: string;
  overview: string;
  responsibilities: string[];
  itTransferableSkill: string;
}

export interface PracticalLink {
  id: string;
  index: string;
  context: string;
  setting: string;
  description: string;
  evidenceOutcome: string;
}

export interface EvidenceSlot {
  id: string;
  annexCode: string;
  title: string;
  category: Exclude<EvidenceCategory, 'all'>;
  categoryLabel: string;
  requiredFor: string;
  guidance: string;
}

export interface UploadedEvidence {
  slotId: string;
  fileName: string;
  fileType: string;
  dataUrl: string;
  previewUrl?: string;
  caption: string;
  dateAdded: string;
}

export interface LearnerProfileMeta {
  fullName: string;
  location: string;
  email: string;
  phone: string;
  idOrLearnerRef: string;
  trainingProvider: string;
  setaBody: string;
  qualificationTitle: string;
  assessorName: string;
  submissionDate: string;
}

export const DEFAULT_LEARNER_META: LearnerProfileMeta = {
  fullName: 'Molebogeng Malele',
  location: 'Midrand, Gauteng',
  email: 'molebogengmalele107@gmail.com',
  phone: 'To be inserted prior to submission',
  idOrLearnerRef: 'MICT SETA Learner Ref — To be inserted',
  trainingProvider: 'Talent Centric',
  setaBody: 'MICT SETA',
  qualificationTitle: 'Further Education and Training Certificate: Information Technology (Technical Support) — NQF Level 4',
  assessorName: 'Talent Centric Assessor / Moderator',
  submissionDate: 'December 2026',
};

export const ABOUT_ME_CONTENT = {
  headline: 'Dedicated to keeping users connected, productive, and supported.',
  paragraphs: [
    'My name is Molebogeng Malele, and I am a motivated and reliable Technical Support learner based in Midrand, Gauteng. I am currently completing a Technical Support Learnership Programme at NQF Level 4 through Talent Centric, funded by the Media, Information and Communication Technologies Sector Education and Training Authority (MICT SETA).',
    'Before entering the IT learnership programme, I built a strong foundation in customer service, stock control, and working accurately in fast-paced retail and forecourt environments. Those roles taught me how to stay calm under pressure, follow standard operating procedures without shortcuts, keep accurate records, and treat every customer with patience and respect.',
    'I am passionate about Information Technology and helping everyday users solve computer problems professionally. Whether I am diagnosing a desktop that fails to display, crimping and testing a Cat6 network cable, or logging a clear support ticket for resolution, I take pride in doing methodical work that leaves systems reliable and users confident.',
  ],
};

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'talent-centric-nqf4',
    period: 'In Progress · Learnership',
    qualification: 'Technical Support — NQF Level 4',
    institution: 'Talent Centric',
    fundingOrAccreditation: 'Funded by MICT SETA',
    description:
      'I am currently completing my National Certificate in Information Technology: Technical Support (NQF Level 4). Alongside technical theory and hands-on lab practicals, this qualification has sharpened my professional communication, teamwork, time management, and workplace discipline.',
    outcomes: [
      'Hardware diagnostics, preventative maintenance, and safe component replacement',
      'Operating system troubleshooting and end-user desktop support',
      'Structured network cabling (Cat5e/Cat6), RJ45 termination, and connectivity testing',
      'IT helpdesk ticket lifecycle management and foundational HTML/CSS web concepts',
    ],
  },
  {
    id: 'ivory-park-matric',
    period: 'Completed · Secondary',
    qualification: 'National Senior Certificate (Matric)',
    institution: 'Ivory Park Secondary School',
    fundingOrAccreditation: 'Gauteng Department of Education',
    description:
      'I completed my Matric at Ivory Park Secondary School, building the academic foundation, literacy, numeracy, and self-discipline that prepared me for workplace employment and further technical training in Information Technology.',
    outcomes: [
      'Demonstrated consistent attendance, exam readiness, and personal accountability',
      'Developed foundational written and verbal communication skills for professional settings',
    ],
  },
];

export const WORK_EXPERIENCE_ITEMS: WorkExperienceItem[] = [
  {
    id: 'mavis-strategic-partners',
    role: 'Technical Support Intern',
    employer: 'Mavis Strategic Partners',
    duration: 'Current',
    location: 'Gauteng',
    overview:
      'I am currently serving as a Technical Support Intern at Mavis Strategic Partners, where I apply my MICT SETA NQF Level 4 IT knowledge in a live workplace environment—supporting users, maintaining equipment, and gaining practical exposure to day-to-day IT operations.',
    responsibilities: [
      'Provide first-line technical support to staff by diagnosing desktop hardware, peripheral, and Windows software issues professionally.',
      'Log, categorise, update, and track user support requests accurately while maintaining clear communication from intake to resolution.',
      'Assist with workstation setup, Cat5e/Cat6 network cable checks, printer connectivity, and routine preventative maintenance.',
      'Maintain accurate records of IT equipment, spare components, and resolved support tasks in line with workplace procedures.',
    ],
    itTransferableSkill:
      'Bridges my classroom NQF Level 4 training with live workplace IT support—strengthening diagnostic confidence, ticket accountability, and professional end-user service.',
  },
  {
    id: 'clipa-sales',
    role: 'Stock Controller',
    employer: 'Clipa Sales',
    duration: '4 Months',
    location: 'Gauteng',
    overview:
      'As a Stock Controller at Clipa Sales, I was entrusted with maintaining inventory accuracy from goods receiving through to shelf organisation and stock-take verification.',
    responsibilities: [
      'Received incoming stock deliveries, checked quantities against delivery notes, and recorded inventory accurately.',
      'Counted stock systematically, updated stock control records, and reported shortages or damaged items promptly to management.',
      'Organised stock logically on shelves and inside the storeroom so items could be located quickly without errors.',
      'Assisted with formal stock-takes and maintained a clean, safe, and orderly storeroom environment.',
    ],
    itTransferableSkill:
      'Directly strengthened my IT asset management discipline—tracking hardware serial numbers, spare components (RAM, cables, peripherals), and documenting faults with zero missing records.',
  },
  {
    id: 'totalenergies',
    role: 'Petrol Attendant',
    employer: 'TotalEnergies Petrol Station',
    duration: '3 Months',
    location: 'Gauteng',
    overview:
      'Working on a busy forecourt at TotalEnergies taught me how to deliver fast, courteous customer service while following strict safety and payment-handling rules.',
    responsibilities: [
      'Assisted customers promptly with petrol, diesel, and related forecourt services.',
      'Handled cash and card payments accurately and safely, reconciling transactions carefully.',
      'Delivered friendly, calm, and professional customer service to diverse motorists during peak hours.',
      'Kept the forecourt clean and strictly followed all occupational health and safety procedures.',
    ],
    itTransferableSkill:
      'Built frontline service composure—greeting frustrated or hurried users professionally, verifying details before acting, and upholding strict workspace safety rules.',
  },
];

export const TECHNICAL_COMPETENCIES: TechnicalCompetency[] = [
  {
    id: 'hardware-troubleshooting',
    index: '01',
    title: 'Troubleshooting Hardware',
    category: 'hardware-cabling',
    categoryLabel: 'Hardware & Cabling',
    summary:
      'Diagnosing and resolving a desktop computer that powers on with fans spinning, shows no video display, and emits continuous POST beep codes.',
    narrative:
      'During my practical training, I learned how to approach hardware failures methodically rather than guessing. When a desktop computer powers on, shows no display on the monitor, and beeps continuously, the POST beep pattern typically signals a memory (RAM) detection or seating fault. I follow a strict safety-first diagnostic sequence from external connections down to individual RAM module isolation.',
    imageUrl: '/src/assets/images/hardware_ram_diagnostics_1796217281907.jpg',
    imageAlt: 'Technician safely reseating a DDR4 RAM stick onto a desktop motherboard',
    imageCaption: 'Figure 1.1 — Safe ESD handling and reseating of desktop RAM modules during POST troubleshooting.',
    procedures: [
      {
        stepNumber: 'Step 01',
        action: 'Verify external power and display connections',
        detail:
          'Before opening the system unit, I inspect the desktop power cable, wall outlet, monitor power indicator, and video cable (HDMI/VGA/DisplayPort) to confirm the no-display symptom is not caused by a loose cable or faulty monitor.',
      },
      {
        stepNumber: 'Step 02',
        action: 'Power down and open the chassis safely',
        detail:
          'I switch off the computer completely, unplug the power cord from the power supply, press the power button for 5 seconds to discharge residual capacitance, and ground myself against electrostatic discharge (ESD) before removing the side panel.',
      },
      {
        stepNumber: 'Step 03',
        action: 'Remove RAM and clean dust from DIMM slots',
        detail:
          'I release the retention clips on the motherboard DIMM slots, remove the RAM modules carefully by their edges, and clear accumulated dust from the slots and module contacts using compressed air or a clean anti-static brush.',
      },
      {
        stepNumber: 'Step 04',
        action: 'Reseat and test one RAM stick at a time',
        detail:
          'I align the notch on a single RAM stick with the primary DIMM slot, press firmly until both side latches click securely into place, and test booting. If needed, I swap modules and slots one by one to isolate any faulty stick or damaged slot.',
      },
      {
        stepNumber: 'Step 05',
        action: 'Confirm successful POST and normal Windows boot',
        detail:
          'Once the continuous beeping stops, I verify the single short POST beep, confirm clear video output on the monitor, check that the operating system recognises the full installed memory capacity, and close the chassis securely.',
      },
    ],
    toolsAndStandards: [
      'ESD Safety & Grounding',
      'POST Beep Code Analysis',
      'DIMM Slot Cleaning',
      'Single-Stick Isolation Testing',
      'Power & Display Verification',
    ],
  },
  {
    id: 'cabling',
    index: '02',
    title: 'Network Cabling & Termination',
    category: 'hardware-cabling',
    categoryLabel: 'Hardware & Cabling',
    summary:
      'Installing, terminating, testing, and managing Cat5e and Cat6 twisted-pair cabling across patch panels, wall outlets, and endpoint devices.',
    narrative:
      'Reliable local area networks depend on clean physical layer installation. I understand the specifications and differences between Cat5e and Cat6 unshielded twisted-pair cabling, how to terminate RJ45 connectors accurately using standard colour pinouts, and how to connect desktops, printers, and routers neatly through patch panels and wall outlets.',
    imageUrl: '/src/assets/images/network_cabling_rj45_1796217282072.jpg',
    imageAlt: 'Blue and grey Cat6 network cables connected to a patch panel with a handheld cable tester',
    imageCaption: 'Figure 1.2 — Structured Cat6 patch panel termination verified with an RJ45 continuity tester.',
    procedures: [
      {
        stepNumber: 'Step 01',
        action: 'Cable selection & jacket preparation',
        detail:
          'Select the appropriate Cat5e or Cat6 cable length, strip approximately 2.5 cm of the outer PVC jacket carefully without nicking the inner copper conductors, and untwist pairs minimally near the termination point.',
      },
      {
        stepNumber: 'Step 02',
        action: 'Pinout alignment & RJ45 crimping',
        detail:
          'Arrange the eight colour-coded wires flat in T568B order (White-Orange, Orange, White-Green, Blue, White-Blue, Green, White-Brown, Brown), trim evenly, insert fully into the RJ45 plug so the jacket sits inside the strain-relief tab, and crimp firmly.',
      },
      {
        stepNumber: 'Step 03',
        action: 'Patch panel, wall outlet & device connection',
        detail:
          'Route cables neatly with Velcro ties and trunking between wall outlets, patch panels, switches, routers, computers, and network printers, avoiding sharp bends or electromagnetic interference near power lines.',
      },
      {
        stepNumber: 'Step 04',
        action: 'Continuity & fault testing',
        detail:
          'Connect both ends of a newly crimped or suspect cable into a handheld RJ45 network cable tester and verify that pins 1 through 8 illuminate sequentially on both main and remote units, identifying any open wires, shorts, or crossed pairs.',
      },
    ],
    toolsAndStandards: [
      'Cat5e & Cat6 UTP',
      'RJ45 Connectors & Crimper',
      'T568A / T568B Pinout',
      'Patch Panels & Wall Outlets',
      'RJ45 Continuity Tester',
      'Structured Cable Management',
    ],
  },
  {
    id: 'software-troubleshooting',
    index: '03',
    title: 'Troubleshooting Software',
    category: 'software-helpdesk',
    categoryLabel: 'Software & Helpdesk',
    summary:
      'Using built-in Microsoft Windows diagnostic and accessibility utilities to restore responsiveness, resolve configuration faults, and assist users.',
    narrative:
      'Many everyday workplace support calls stem from frozen applications, display glitches, keyboard failures, or misconfigured system settings. Rather than immediately restarting or wiping a workstation, I use built-in Windows utilities to diagnose the cause, preserve the user’s unsaved work where possible, and resolve the issue cleanly.',
    procedures: [
      {
        stepNumber: 'Utility 01',
        action: 'Task Manager (Ctrl + Shift + Esc)',
        detail:
          'I open Task Manager to monitor CPU, Memory, and Disk bottlenecks, inspect Startup apps slowing down boot times, restart a frozen Windows Explorer shell, or safely end unresponsive application tasks.',
      },
      {
        stepNumber: 'Utility 02',
        action: 'Windows Settings',
        detail:
          'I navigate Windows Settings to inspect Network & Internet adapter status, adjust Display scaling and resolution, verify default printers and devices, check Windows Update status, and review Accessibility options.',
      },
      {
        stepNumber: 'Utility 03',
        action: 'On-Screen Keyboard (OSK)',
        detail:
          'When a user experiences a stuck key, faulty laptop keyboard, or physical input failure, I launch the Windows On-Screen Keyboard so they can sign in, enter passwords, and test whether the fault is hardware-based or software-based.',
      },
      {
        stepNumber: 'Utility 04',
        action: 'Refreshing Desktop & Shell Checks',
        detail:
          'I refresh the Windows Desktop to force icon cache and folder view updates after file changes or display glitches, and restart Explorer via Task Manager when taskbar items stop responding.',
      },
    ],
    toolsAndStandards: [
      'Task Manager',
      'Windows Settings',
      'On-Screen Keyboard (OSK)',
      'Desktop & Explorer Refresh',
      'Process & Resource Monitoring',
    ],
  },
  {
    id: 'helpdesk-ticket-logging',
    index: '04',
    title: 'Helpdesk & Ticket Logging',
    category: 'software-helpdesk',
    categoryLabel: 'Software & Helpdesk',
    summary:
      'Executing the full IT service desk ticket lifecycle across platforms like Freshdesk, Zendesk, and ServiceNow with accurate documentation.',
    narrative:
      'A technical fix is only half of the job in an IT support team—accurate ticket logging ensures accountability, SLA compliance, and searchable institutional knowledge. I am comfortable logging, categorising, updating, and closing user incidents in modern service desk platforms including Freshdesk, Zendesk, and ServiceNow.',
    procedures: [
      {
        stepNumber: 'Stage 01',
        action: 'Capture user details & clear problem description',
        detail:
          'Record the caller’s full name, department, contact details, asset tag, exact error message, when the issue started, and what troubleshooting steps have already been attempted.',
      },
      {
        stepNumber: 'Stage 02',
        action: 'Classify Category & Priority / Urgency',
        detail:
          'Tag the ticket accurately (e.g. Hardware, Network, Software, Access) and assign a realistic priority level (Low, Medium, High, Urgent) based on business impact and number of affected users.',
      },
      {
        stepNumber: 'Stage 03',
        action: 'Assign, investigate & document actions',
        detail:
          'Assign the ticket to myself or escalate to the appropriate Tier 2 team with complete diagnostic notes so the user never has to repeat their problem twice.',
      },
      {
        stepNumber: 'Stage 04',
        action: 'Resolve, verify with user & close with feedback',
        detail:
          'Confirm with the end user that their system works normally, document the root cause and final resolution in clear language, set the status to Resolved/Closed, and invite user satisfaction feedback.',
      },
    ],
    toolsAndStandards: [
      'Freshdesk',
      'Zendesk',
      'ServiceNow',
      'Incident Categorisation',
      'SLA Priority Triage',
      'Root-Cause Documentation',
    ],
  },
  {
    id: 'basic-coding',
    index: '05',
    title: 'Basic Coding & Web Foundations',
    category: 'coding-service',
    categoryLabel: 'Coding & Service',
    summary:
      'Understanding the Input-Process-Output (IPO) model alongside semantic HTML structure, interactive forms, and CSS visual styling.',
    narrative:
      'Learning foundational web coding helps me understand how internal portals, helpdesk intake forms, and software applications operate behind the scenes. I understand how user Input is captured, processed, and rendered as Output, and I can build clean page structures and forms in HTML styled with CSS.',
    procedures: [
      {
        stepNumber: 'Concept 01',
        action: 'Input & Output (IPO Model)',
        detail:
          'I understand how systems accept user input (keyboard entries, form fields, mouse clicks), process instructions or validation logic, and return clear output on screen or in stored records.',
      },
      {
        stepNumber: 'Concept 02',
        action: 'HTML Structure & Forms',
        detail:
          'I use semantic HTML elements (<header>, <main>, <section>, <form>, <label>, <input>, <select>, <button>) to build accessible documents and structured support intake forms.',
      },
      {
        stepNumber: 'Concept 03',
        action: 'CSS Styling & Layout',
        detail:
          'I apply CSS rules for typography, spacing, borders, alignment, and colour contrast so web pages and forms remain clean, legible, and easy for users to complete.',
      },
    ],
    toolsAndStandards: [
      'Input / Output Logic',
      'Semantic HTML5',
      'Accessible Web Forms',
      'CSS Box Model & Styling',
    ],
    codePreview: {
      ipoNote:
        'Input: User types name & issue in HTML form -> Process: Browser validates required fields -> Output: Structured support request ready for helpdesk triage.',
      htmlSnippet: `<form class="support-form">
  <label for="user-name">Full Name</label>
  <input id="user-name" type="text" required />

  <label for="issue">Problem Description</label>
  <textarea id="issue" rows="3" required></textarea>

  <button type="submit">Submit Support Ticket</button>
</form>`,
      cssSnippet: `.support-form {
  display: grid;
  gap: 0.75rem;
  padding: 1.25rem;
  border: 1px solid #e5e7eb;
  background: #ffffff;
}`,
    },
  },
  {
    id: 'customer-service-admin',
    index: '06',
    title: 'Customer Service & Administration',
    category: 'coding-service',
    categoryLabel: 'Coding & Service',
    summary:
      'Combining active listening, clear non-jargon explanations, and disciplined administrative record-keeping for every user interaction.',
    narrative:
      'Technical knowledge matters most when users feel heard and supported. My work experience at TotalEnergies and Clipa Sales shaped my ability to greet people warmly, listen patiently without interrupting, ask focused questions, explain technical steps in plain everyday English, and maintain accurate administrative logs.',
    procedures: [
      {
        stepNumber: 'Practice 01',
        action: 'Professional greeting & active listening',
        detail:
          'I let the user describe their issue fully while taking brief notes, acknowledging their frustration calmly and building immediate trust.',
      },
      {
        stepNumber: 'Practice 02',
        action: 'Targeted diagnostic questioning',
        detail:
          'I ask clear closed and open questions ("Did anything change before the error?", "Are any lights flashing on the tower?") to narrow down causes quickly.',
      },
      {
        stepNumber: 'Practice 03',
        action: 'Plain-language explanations & accurate records',
        detail:
          'I avoid confusing jargon when explaining fixes to non-technical staff and update asset registers, delivery sheets, and ticket histories immediately after completion.',
      },
    ],
    toolsAndStandards: [
      'Active Listening',
      'Plain-Language Communication',
      'Diagnostic Questioning',
      'Accurate Record-Keeping',
      'Workplace Professionalism',
    ],
  },
];

export const PRACTICAL_EXPERIENCE_ITEMS: PracticalLink[] = [
  {
    id: 'practical-hardware-stock',
    index: '01',
    context: 'Class Hardware Lab ↔ Clipa Sales Stock Control',
    setting: 'Talent Centric Lab & Storeroom Operations',
    description:
      'During hardware practicals at Talent Centric, I disassemble desktop units carefully, track every screw, RAM module, and cable removed, inspect for physical damage, and reassemble cleanly. This builds directly on my 4 months as a Stock Controller at Clipa Sales, where checking deliveries, counting stock accurately, reporting shortages or damages, and keeping shelves neat were daily habits.',
    evidenceOutcome:
      'Zero misplaced components during RAM isolation labs and accurate hardware checklist sign-off.',
  },
  {
    id: 'practical-helpdesk-forecourt',
    index: '02',
    context: 'Helpdesk Simulations ↔ TotalEnergies Frontline Service',
    setting: 'Freshdesk / Zendesk / ServiceNow & Forecourt Operations',
    description:
      'In simulated helpdesk practicals, users arrive stressed when their computer stops working before a deadline. My 3 months as a Petrol Attendant at TotalEnergies prepared me to handle busy queues calmly, verify details accurately (just like verifying fuel grade and cash/card payments), follow safety protocols strictly, and keep every interaction polite and reassuring.',
    evidenceOutcome:
      'Complete, high-clarity ticket logs with verified user details, accurate priority tags, and polite closure notes.',
  },
  {
    id: 'practical-cabling-discipline',
    index: '03',
    context: 'Cabling & Windows Practicals ↔ Workplace Discipline',
    setting: 'Network Lab & Administrative Documentation',
    description:
      'Crimping Cat5e/Cat6 cables, testing continuity at patch panels, resolving Windows faults via Task Manager and Settings, and building structured HTML/CSS intake forms all require patience and attention to detail. My NQF Level 4 learnership training strengthened my time management and teamwork so every practical task is completed safely, neatly, and on schedule.',
    evidenceOutcome:
      'Pass-verified RJ45 patch leads, cleanly documented Windows troubleshooting steps, and valid HTML/CSS output.',
  },
];

export const CAREER_GOAL_CONTENT = {
  heading: 'Becoming a Qualified Technical Support / IT Support Technician',
  statement:
    'My goal is to complete my MICT SETA Technical Support NQF Level 4 qualification with distinction and step into a full-time role as a qualified Technical Support Technician or IT Support Technician. In the IT industry, I aim to combine my hands-on hardware, networking, and helpdesk capabilities with the real-world reliability I gained in customer service and stock control—supporting organisations with dependable systems, accurate asset administration, and empathetic end-user care while continuing to grow toward senior systems and network administration.',
  milestones: [
    {
      phase: 'Immediate',
      title: 'Complete NQF Level 4 PoE & Assessment',
      detail: 'Submit complete Portfolio of Evidence through Talent Centric for MICT SETA moderation.',
    },
    {
      phase: 'Near Term',
      title: 'Junior Technical / IT Support Technician',
      detail: 'Support desktop users, manage service desk tickets, maintain hardware assets, and troubleshoot LAN cabling.',
    },
    {
      phase: 'Long Term',
      title: 'Senior IT Support & Infrastructure Growth',
      detail: 'Advance into systems administration, cloud support, and IT asset & service management.',
    },
  ],
};

export const INITIAL_EVIDENCE_SLOTS: EvidenceSlot[] = [
  {
    id: 'ev-certified-id',
    annexCode: 'Annex A1',
    title: 'Certified South African ID Copy',
    category: 'certificates',
    categoryLabel: 'Certificates & ID',
    requiredFor: 'Section 1 · Learner Identification & MICT SETA Registration',
    guidance: 'Click or drop a clear photo or PDF scan of your certified South African ID.',
  },
  {
    id: 'ev-matric-certificate',
    annexCode: 'Annex A2',
    title: 'Matric Certificate (National Senior Certificate)',
    category: 'certificates',
    categoryLabel: 'Certificates & ID',
    requiredFor: 'Section 2 · Education (Ivory Park Secondary School)',
    guidance: 'Click or drop a clear photo or PDF scan of your certified Matric Certificate.',
  },
];

export const DEFAULT_ATTACHED_EVIDENCE: Record<string, UploadedEvidence> = {
  'ev-certified-id': {
    slotId: 'ev-certified-id',
    fileName: 'ID_c242b99d.pdf',
    fileType: 'application/pdf',
    dataUrl: '/assets/aistudio/ID_c242b99d.pdf',
    previewUrl: '/assets/aistudio/ID_c242b99d_preview.jpg',
    caption: 'Certified South African National Identity Card (SAPS Ivory Park, 2026-05-27)',
    dateAdded: '03 Dec 2026',
  },
  'ev-matric-certificate': {
    slotId: 'ev-matric-certificate',
    fileName: 'Matric_Certificate_5722cb58.pdf',
    fileType: 'application/pdf',
    dataUrl: '/assets/aistudio/Matric_Certificate_5722cb58.pdf',
    previewUrl: '/assets/aistudio/Matric_Certificate_5722cb58_preview.jpg',
    caption: 'Certified National Senior Certificate — UMALUSI (SAPS Ivory Park, 2026-05-27)',
    dateAdded: '03 Dec 2026',
  },
};

