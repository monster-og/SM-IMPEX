/**
 * Central configuration file for SM IMPEX.
 * Update placeholder contact details, verified services, and client
 * relationship permissions here before publishing to production.
 */

export const SITE_CONFIG = {
  brandName: 'SM IMPEX',
  tagline: 'Building Workforce. Supporting Growth.',
  subtitle: 'Manpower Supply • Contract Staffing • Construction Workforce',
  summary:
    'SM IMPEX delivers structured manpower supply, contract-based staffing, and project workforce coordination tailored for corporate businesses and construction operations.',
  contact: {
    phoneDisplay: '+91 90000 00000 (Placeholder)',
    phoneHref: 'tel:+919000000000',
    whatsappNumber: '919000000000', // Replace with official WhatsApp number (digits only with country code)
    whatsappPrefill:
      'Hello SM IMPEX, I would like to enquire about manpower supply / contract staffing services.',
    email: 'contact@smimpex.example',
    privacyEmail: 'privacy@smimpex.example',
    address: 'Office Address To Be Confirmed — City, State, India',
    hours: 'Monday – Saturday, 9:30 AM – 6:30 PM IST (To be confirmed)',
    isPlaceholder: true,
  },
  social: {
    linkedin: '#',
    facebook: '#',
    instagram: '#',
  },
  domain: 'https://smimpex.example',
};

export const SERVICES = [
  {
    id: 'manpower-supply',
    icon: 'Users',
    title: 'Manpower Supply',
    shortDescription:
      'Structured sourcing and deployment of project-ready personnel matched to operational role requirements and timelines.',
    fullDescription:
      'We assist organisations in sourcing reliable personnel across operational, site-support, and project categories. Each deployment begins with a clear understanding of role expectations, shift patterns, and site location.',
    highlights: [
      'Requirement scoping and role alignment',
      'Coordinated onboarding and mobilisation',
      'Clear communication with site coordinators',
    ],
    category: 'General Manpower Supply',
  },
  {
    id: 'contract-staffing',
    icon: 'FileText',
    title: 'Contract Staffing',
    shortDescription:
      'Flexible contract-based staffing support enabling businesses to scale teams according to workload and project duration.',
    fullDescription:
      'For short-term assignments, seasonal demand, or defined contract terms, SM IMPEX supports structured contract staffing arrangements designed to align with your operational schedule.',
    highlights: [
      'Project-duration and term-based staffing',
      'Documented onboarding workflows',
      'Responsive point of contact for replacements',
    ],
    category: 'Contract Staffing',
  },
  {
    id: 'construction-workforce',
    icon: 'HardHat',
    title: 'Construction Workforce Support',
    shortDescription:
      'On-ground workforce supply supporting civil, structural, MEP, and infrastructure construction project teams.',
    fullDescription:
      'Construction timelines depend on dependable manpower coordination. We coordinate skilled, semi-skilled, and general support workers according to confirmed project briefs and safety orientation requirements.',
    highlights: [
      'Support for commercial and infrastructure sites',
      'Alignment with site safety briefings',
      'Flexible deployment across project phases',
    ],
    category: 'Construction Workforce',
  },
  {
    id: 'recruitment-coordination',
    icon: 'Briefcase',
    title: 'Recruitment & Screening Support',
    shortDescription:
      'Targeted candidate sourcing, basic eligibility screening, and interview coordination for client-defined roles.',
    fullDescription:
      'When your organisation needs to evaluate candidates directly, we streamline initial sourcing, collect structured applications, and coordinate schedules between candidates and hiring supervisors.',
    highlights: [
      'Role-based candidate shortlisting',
      'Structured resume and profile intake',
      'Interview scheduling and follow-up support',
    ],
    category: 'Recruitment Support',
  },
  {
    id: 'workforce-coordination',
    icon: 'ClipboardCheck',
    title: 'Workforce Coordination',
    shortDescription:
      'Day-to-day attendance communication, shift coordination, and structured reporting between management and teams.',
    fullDescription:
      'Smooth execution requires clear accountability after deployment. We maintain direct coordination channels to address scheduling updates, workforce queries, and operational feedback promptly.',
    highlights: [
      'Single point of contact for escalations',
      'Shift and roster coordination support',
      'Regular check-ins with project supervisors',
    ],
    category: 'Workforce Coordination',
  },
  {
    id: 'industrial-support',
    icon: 'Building2',
    title: 'Industrial & Facility Support',
    shortDescription:
      'Workforce support for warehouses, maintenance teams, utilities, and commercial facility operations.',
    fullDescription:
      'Beyond construction, we can support ongoing industrial and facility operations where consistent staffing, clear role definitions, and dependable attendance communication are essential.',
    highlights: [
      'Warehouse and logistics support personnel',
      'Routine facility and utility helpers',
      'Custom scoping based on confirmed site needs',
    ],
    category: 'Industrial / Facility Support',
  },
];

export const PILLARS = [
  {
    icon: 'Compass',
    title: 'Structured Coordination',
    description: 'Clear requirement intake and organised deployment steps.',
  },
  {
    icon: 'MessageSquare',
    title: 'Responsive Communication',
    description: 'Accessible channels for both corporate clients and candidates.',
  },
  {
    icon: 'Target',
    title: 'Project-Focused Support',
    description: 'Staffing aligned around confirmed roles, shifts, and timelines.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Transparent Approach',
    description: 'Clear scope with no unverified claims or hidden guarantees.',
  },
];

export const WHY_CHOOSE_US = [
  {
    icon: 'Users',
    title: 'Dedicated Workforce Coordination',
    description:
      'We focus on aligning manpower deployment closely with site supervisors so expectations, roles, and reporting lines stay clear.',
  },
  {
    icon: 'Clock',
    title: 'Responsive Communication',
    description:
      'Businesses and job seekers receive direct enquiry routes through structured forms, phone, email, and WhatsApp.',
  },
  {
    icon: 'Layers',
    title: 'Project-Ready Flexibility',
    description:
      'Whether supporting a short-duration site requirement or ongoing contract staffing, requirements are scoped around your schedule.',
  },
  {
    icon: 'FileCheck',
    title: 'Privacy & Data Care',
    description:
      'Candidate details and resumes are collected strictly for recruitment purposes with restricted admin access and consent notices.',
  },
  {
    icon: 'Handshake',
    title: 'Honest Representation',
    description:
      'Licences, certifications, client permissions, and experience details are published strictly once verified and approved.',
  },
  {
    icon: 'TrendingUp',
    title: 'Support for Growth',
    description:
      'Our focus is straightforward: help businesses manage workforce needs responsibly while offering applicants clear role information.',
  },
];

export const OPERATING_STEPS = [
  {
    step: '01',
    title: 'Requirement Discussion',
    description:
      'We review your manpower category, approximate headcount, work location, shifts, and target timeline.',
  },
  {
    step: '02',
    title: 'Sourcing & Screening',
    description:
      'Candidates are sourced and reviewed against confirmed eligibility, experience, and site requirements.',
  },
  {
    step: '03',
    title: 'Deployment & Onboarding',
    description:
      'Selected personnel are coordinated for joining, documentation handover, and site orientation.',
  },
  {
    step: '04',
    title: 'Ongoing Coordination',
    description:
      'We stay reachable for attendance updates, communication with supervisors, and future requirement adjustments.',
  },
];

export const CORE_VALUES = [
  {
    title: 'Integrity',
    description:
      'Communicating accurately about roles, timelines, eligibility, and business capabilities without inflated claims.',
  },
  {
    title: 'Reliability',
    description:
      'Following through on enquiries, coordinating schedules systematically, and keeping stakeholders informed.',
  },
  {
    title: 'Respect for People',
    description:
      'Treating both client teams and job applicants with clarity, fairness, and respect for personal privacy.',
  },
  {
    title: 'Operational Focus',
    description:
      'Prioritising practical workforce coordination that directly supports project continuity and site discipline.',
  },
];

/**
 * Organisations referenced in the project brief.
 * NOTE: Exact relationship labels and logo usage permissions must be
 * verified and approved by SM IMPEX prior to public launch.
 */
export const ASSOCIATED_ORGANISATIONS = [
  {
    id: 'adani',
    name: 'Adani',
    relationshipLabel: 'Associated Organisation',
    statusNote: 'Relationship & logo permission pending verification',
    verified: false,
  },
  {
    id: 'writer',
    name: 'Writer',
    relationshipLabel: 'Associated Organisation',
    statusNote: 'Relationship & logo permission pending verification',
    verified: false,
  },
  {
    id: 'railtel',
    name: 'RailTel',
    relationshipLabel: 'Associated Organisation',
    statusNote: 'Relationship & logo permission pending verification',
    verified: false,
  },
  {
    id: 'paymatrix',
    name: 'Paymatrix',
    relationshipLabel: 'Associated Organisation',
    statusNote: 'Relationship & logo permission pending verification',
    verified: false,
  },
  {
    id: 'cms',
    name: 'CMS',
    relationshipLabel: 'Associated Organisation',
    statusNote: 'Relationship & logo permission pending verification',
    verified: false,
  },
  {
    id: 'bbg',
    name: 'BBG',
    relationshipLabel: 'Associated Organisation',
    statusNote: 'Relationship & logo permission pending verification',
    verified: false,
  },
];

export const MANPOWER_CATEGORIES = [
  'General Manpower Supply',
  'Contract Staffing',
  'Construction Workforce',
  'Skilled Technical Personnel',
  'Site Supervision & Coordination',
  'Industrial / Facility Support',
  'Recruitment Support',
  'Other Requirement',
];

/**
 * Sample vacancies for demonstration & admin workflow testing.
 * Replace or manage directly inside the /admin dashboard.
 */
export const INITIAL_JOBS = [
  {
    id: 'job-site-supervisor',
    title: 'Site Supervisor — Civil Works',
    category: 'Construction Workforce',
    location: 'Location To Be Confirmed',
    employmentType: 'Contract',
    experience: '2–5 years (Indicative)',
    eligibility: 'Diploma / relevant site supervision experience; familiarity with safety briefs.',
    summary:
      'Coordinate daily workforce attendance, task allocations, and communication between site engineers and project teams.',
    instructions:
      'Submit your updated CV online or contact SM IMPEX through the official enquiry details once confirmed.',
    status: 'Published',
    postedDate: '2026-12-10',
    isSample: true,
  },
  {
    id: 'job-skilled-electrician',
    title: 'Industrial Electrician',
    category: 'Skilled Technical Personnel',
    location: 'Location To Be Confirmed',
    employmentType: 'Contract',
    experience: '1–3 years (Indicative)',
    eligibility: 'ITI / relevant trade experience in site wiring, panels, and safety compliance.',
    summary:
      'Support electrical installation, inspection, and routine maintenance work at commercial and industrial project sites.',
    instructions:
      'Apply via the online form with your resume highlighting relevant trade training and prior site exposure.',
    status: 'Published',
    postedDate: '2026-12-12',
    isSample: true,
  },
  {
    id: 'job-workforce-coordinator',
    title: 'Workforce Coordinator',
    category: 'Workforce Coordination',
    location: 'Location To Be Confirmed',
    employmentType: 'Full-Time / Contract',
    experience: '1–4 years (Indicative)',
    eligibility: 'Graduate preferred; strong coordination, documentation, and communication skills.',
    summary:
      'Assist with candidate onboarding records, shift scheduling updates, and responsive communication across active sites.',
    instructions:
      'Please share your contact details, current location, and resume in PDF, DOC, or DOCX format.',
    status: 'Published',
    postedDate: '2026-12-15',
    isSample: true,
  },
  {
    id: 'job-general-helper',
    title: 'Project Site Support Helper',
    category: 'General Manpower Supply',
    location: 'Location To Be Confirmed',
    employmentType: 'Project-Based',
    experience: 'Freshers / Experienced',
    eligibility: 'Basic site readiness and willingness to follow supervisor and safety instructions.',
    summary:
      'Assist skilled teams with material movement, housekeeping, and day-to-day site support tasks as assigned.',
    instructions:
      'Fill in your name, phone number, and preferred location. A resume is optional for support roles.',
    status: 'Draft',
    postedDate: '2026-12-16',
    isSample: true,
  },
];

export const INITIAL_APPLICATIONS = [
  {
    id: 'app-sample-1',
    name: 'Sample Candidate (Demo)',
    phone: '+91 90000 00001',
    email: 'candidate.demo@example.com',
    location: 'Mumbai (Sample)',
    jobId: 'job-site-supervisor',
    roleTitle: 'Site Supervisor — Civil Works',
    experience: '3 years in commercial site coordination (Demo entry)',
    message: 'This is a sample record demonstrating how candidate applications appear in the admin panel.',
    resumeName: 'sample_resume_demo.pdf',
    resumeSize: 184320,
    resumeType: 'application/pdf',
    resumeDataUrl: null,
    consentGiven: true,
    status: 'New',
    submittedAt: '2026-12-17T09:30:00.000Z',
    isSample: true,
  },
];

export const INITIAL_ENQUIRIES = [
  {
    id: 'enq-sample-1',
    companyName: 'Example Infrastructure Pvt. Ltd. (Demo)',
    contactPerson: 'Sample Contact Person',
    phone: '+91 90000 00002',
    email: 'enquiries.demo@example.com',
    category: 'Construction Workforce',
    workerCount: '25',
    location: 'Pune (Sample)',
    timeline: 'Within 30 days',
    message: 'Sample corporate enquiry demonstrating lead tracking and status management in the admin dashboard.',
    consentGiven: true,
    status: 'New',
    submittedAt: '2026-12-18T11:15:00.000Z',
    isSample: true,
  },
];
