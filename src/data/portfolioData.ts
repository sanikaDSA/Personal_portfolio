export const RESUME_PDF_PATH = '/assets/aistudio/Sanika_Gurav_CV_fb4a68b0.pdf';
export const PROFILE_PHOTO_PATH = '/assets/aistudio/sanikaimage_d812d4ad.jpeg';
export const IBM_PYTHON_CERT_PATH = '/assets/aistudio/Sanika_IBM_certificate_13917431.pdf';
export const PICK_AND_PLACE_DEMO_VIDEO = '/assets/aistudio/FinalDemo__1__3de2072a.mp4';
export const ABOUT_LAPTOP_IMAGE = '/src/assets/images/about_ai_laptop_1796794693151.jpg';

export interface ProfileInfo {
  name: string;
  fullName: string;
  shortTitle: string;
  heroRoleLine: string;
  location: string;
  phone: string;
  email: string;
  linkedinDisplay: string;
  linkedinUrl: string;
  githubDisplay: string;
  githubUrl: string;
  heroLead: string;
  aboutBio: string;
  summary: string;
  seekingRole: string;
}

export const PROFILE: ProfileInfo = {
  name: 'Sanika Gurav',
  fullName: 'Sanika Dadaso Gurav',
  shortTitle: 'AI / GenAI Developer',
  heroRoleLine: 'AI / GENAI INTERN  |  PYTHON & SOFTWARE DEVELOPER',
  location: 'Kolhapur, Maharashtra',
  phone: '+91 8698653015',
  email: 'sanikagurav6530@gmail.com',
  linkedinDisplay: 'linkedin.com/in/sanika-gurav20',
  linkedinUrl: 'https://www.linkedin.com/in/sanika-gurav20/',
  githubDisplay: 'github.com/sanikaDSA',
  githubUrl: 'https://github.com/sanikaDSA',
  heroLead:
    'Building intelligent solutions with Python, Generative AI and modern technologies to create a smarter tomorrow.',
  aboutBio:
    'I am a passionate AI enthusiast and a software developer, currently pursuing MCA. I love exploring new technologies, building innovative projects, and solving real-world problems using AI, Machine Learning and Full Stack Development.',
  summary:
    'MCA student and AI/GenAI Intern with hands-on experience in Python, Generative AI, NLP, Speech-to-Text, speaker diarization, LLM-based applications, FastAPI, and AI automation. Currently contributing to real-world AI solutions including an offline Doctor–Patient Clinical Summary system and the Diabetic Dost voice-based diabetes pre-screening assistant.',
  seekingRole: 'Seeking an AI Engineer, GenAI Developer, or Python AI role.',
};

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export interface SkillCardItem {
  id: string;
  title: string;
  summary: string;
  iconKey: 'brain' | 'code' | 'react' | 'analytics' | 'cube' | 'cloud';
}

export const SKILL_CARDS: SkillCardItem[] = [
  {
    id: 'ai-genai',
    title: 'AI / GenAI',
    summary: 'LLMs, NLP, LangChain, Prompt Engineering',
    iconKey: 'brain',
  },
  {
    id: 'programming',
    title: 'Programming',
    summary: 'Python, FastAPI, JavaScript',
    iconKey: 'code',
  },
  {
    id: 'frontend-tools',
    title: 'Frontend & Tools',
    summary: 'React.js, Git/GitHub, REST APIs',
    iconKey: 'react',
  },
  {
    id: 'data-analytics',
    title: 'Data & Analytics',
    summary: 'SQL, Pandas, NumPy, Data Analysis',
    iconKey: 'analytics',
  },
  {
    id: 'other-tech',
    title: 'Other Tech',
    summary: 'OpenCV, Docker, NVIDIA Omniverse',
    iconKey: 'cube',
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps',
    summary: 'AWS (Learning), Linux',
    iconKey: 'cloud',
  },
];

export type ProjectFilter =
  | 'All'
  | 'Conversational AI'
  | 'Speech & Voice AI'
  | 'Mobile & Analytics'
  | 'Digital Twin & Robotics';

export interface PipelineStage {
  step: string;
  title: string;
  detail: string;
}

export interface LifecycleStage {
  phase: 'Research' | 'Prototype' | 'Evaluation' | 'Deployment';
  status: 'completed' | 'in_progress' | 'upcoming';
  milestone: string;
  evidence: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortTech: string;
  context: string;
  category: Exclude<ProjectFilter, 'All'>;
  featuredOnRow: boolean;
  thumbnail: string;
  githubUrl?: string;
  summary: string;
  architectureNote: string;
  tools: string[];
  videoSrc?: string;
  videoCaption?: string;
  lifecycle: LifecycleStage[];
  pipeline: PipelineStage[];
  deliverables: string[];
  sampleArtifact: {
    label: string;
    format: string;
    content: string;
  };
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ai-admission-chatbot',
    index: '01',
    title: 'AI Admission Chatbot',
    shortTech: 'FastAPI + React + Gemini',
    context: 'Full-Stack GenAI Application',
    category: 'Conversational AI',
    featuredOnRow: true,
    thumbnail: '/src/assets/images/project_ai_chatbot_1796794692656.jpg',
    githubUrl: 'https://github.com/sanikaDSA',
    summary:
      'Developed an AI-powered chatbot to answer admission-related queries using LLMs and REST APIs, with a responsive React interface and FastAPI backend integration.',
    architectureNote:
      'Combines a React user interface, FastAPI REST backend, MongoDB persistence, and LangChain orchestration with the Gemini API.',
    tools: ['Python', 'FastAPI', 'React', 'MongoDB', 'LangChain', 'Gemini API'],
    lifecycle: [
      {
        phase: 'Research',
        status: 'completed',
        milestone:
          'Structured prospective student FAQ categories, eligibility rules, and prompt guardrails.',
        evidence: 'Domain Query Taxonomy',
      },
      {
        phase: 'Prototype',
        status: 'completed',
        milestone:
          'Connected React UI to FastAPI REST endpoints backed by LangChain, Gemini API, and MongoDB.',
        evidence: 'Full-Stack Chatbot Build',
      },
      {
        phase: 'Evaluation',
        status: 'completed',
        milestone:
          'Tested response clarity, edge-case admission questions, and API validation handling.',
        evidence: 'Prompt & API QA Pass',
      },
      {
        phase: 'Deployment',
        status: 'completed',
        milestone:
          'Shipped complete end-to-end web application with persistent MongoDB conversation logs.',
        evidence: 'Production-Ready App',
      },
    ],
    pipeline: [
      {
        step: '01',
        title: 'Responsive React Interface',
        detail:
          'Provides prospective students with instant access to course, eligibility, and admission guidance.',
      },
      {
        step: '02',
        title: 'FastAPI REST Layer',
        detail: 'Handles request routing, query validation, and session communication cleanly.',
      },
      {
        step: '03',
        title: 'LangChain & Gemini API',
        detail:
          'Orchestrates structured prompts and domain-grounded responses for admission queries.',
      },
      {
        step: '04',
        title: 'MongoDB Storage',
        detail: 'Persists conversation records and structured admission reference data.',
      },
    ],
    deliverables: [
      'End-to-end LLM chatbot built with LangChain and Gemini API',
      'FastAPI REST API backend connected to MongoDB',
      'Responsive React frontend for interactive student query resolution',
      'Prompt tuning and testing for clear, accurate admission responses',
    ],
    sampleArtifact: {
      label: 'Application Architecture Path',
      format: 'Flow',
      content: `React UI  -->  FastAPI (/api/chat)  -->  LangChain Prompt Pipeline
                                                |
                   MongoDB (Logs/FAQ)  <--------+-->  Gemini API Response`,
    },
  },
  {
    id: 'ai-voice-notes-android',
    index: '02',
    title: 'AI Voice Notes Android App',
    shortTech: 'Whisper + Gemini',
    context: 'Mobile & Speech AI Application',
    category: 'Speech & Voice AI',
    featuredOnRow: true,
    thumbnail: '/src/assets/images/project_voice_notes_1796794694386.jpg',
    githubUrl: 'https://github.com/sanikaDSA',
    summary:
      'Developed an Android application that converts voice recordings to text using Whisper and generates AI-powered summaries via Gemini, backed by FastAPI and MongoDB.',
    architectureNote:
      'Native Java/XML Android client paired with a Python FastAPI service utilizing Whisper API for transcription and Gemini API for concise note summarization.',
    tools: ['Java', 'XML', 'Python', 'FastAPI', 'MongoDB', 'Whisper API', 'Gemini API'],
    lifecycle: [
      {
        phase: 'Research',
        status: 'completed',
        milestone:
          'Designed Android audio capture formats and Whisper-to-Gemini summarization workflow.',
        evidence: 'Mobile Audio Spec',
      },
      {
        phase: 'Prototype',
        status: 'completed',
        milestone:
          'Built native Java/XML Android recording interface and FastAPI audio upload endpoint.',
        evidence: 'Android + FastAPI Sync',
      },
      {
        phase: 'Evaluation',
        status: 'completed',
        milestone:
          'Verified transcription fidelity, concise summary formatting, and MongoDB retrieval latency.',
        evidence: 'End-to-End Device Testing',
      },
      {
        phase: 'Deployment',
        status: 'completed',
        milestone:
          'Completed full Android client and backend integration for instant voice note generation.',
        evidence: 'Completed Mobile Release',
      },
    ],
    pipeline: [
      {
        step: '01',
        title: 'Android Audio Capture',
        detail: 'Records spoken notes cleanly through a native Java and XML Android interface.',
      },
      {
        step: '02',
        title: 'Whisper API Transcription',
        detail: 'Uploads audio to FastAPI and converts recordings into clean text transcripts.',
      },
      {
        step: '03',
        title: 'Gemini API Summarization',
        detail: 'Distills raw transcripts into structured, readable voice note summaries.',
      },
      {
        step: '04',
        title: 'MongoDB Note Archive',
        detail: 'Stores transcripts and generated summaries for fast retrieval on device.',
      },
    ],
    deliverables: [
      'Native Android app developed using Java and XML layouts',
      'FastAPI backend orchestrating Whisper API speech-to-text and Gemini summarization',
      'MongoDB storage layer for voice transcripts and structured summaries',
      'End-to-end audio upload, processing, and display workflow',
    ],
    sampleArtifact: {
      label: 'Mobile-to-AI Processing Sequence',
      format: 'Flow',
      content: `Android (Java/XML) Recording
   -> FastAPI Audio Endpoint
   -> Whisper API (Speech-to-Text Transcript)
   -> Gemini API (Structured Summary)
   -> MongoDB Persistence -> Mobile Summary View`,
    },
  },
  {
    id: 'stock-market-ai-dashboard',
    index: '03',
    title: 'Stock Market AI Dashboard',
    shortTech: 'Flutter + APIs',
    context: 'Cross-Platform Analytics App',
    category: 'Mobile & Analytics',
    featuredOnRow: true,
    thumbnail: '/src/assets/images/project_stock_dashboard_1796794694090.jpg',
    githubUrl: 'https://github.com/sanikaDSA',
    summary:
      'Built a cross-platform Flutter stock analytics dashboard integrating real-time market APIs, technical trend indicators, and AI-assisted market commentary.',
    architectureNote:
      'Flutter client consuming financial REST endpoints for live price series, sector trend charts, and concise AI sentiment digests.',
    tools: ['Flutter', 'Dart', 'REST APIs', 'Python', 'Data Visualization', 'AI Insights'],
    lifecycle: [
      {
        phase: 'Research',
        status: 'completed',
        milestone:
          'Evaluated financial data feeds, OHLC candlestick intervals, and portfolio watchlist UX.',
        evidence: 'Market Data Spec',
      },
      {
        phase: 'Prototype',
        status: 'completed',
        milestone:
          'Implemented Flutter chart widgets, ticker search, and asynchronous market API client.',
        evidence: 'Interactive Dashboard Build',
      },
      {
        phase: 'Evaluation',
        status: 'completed',
        milestone:
          'Tested chart responsiveness, rate-limit caching, and real-time quote refresh stability.',
        evidence: 'API & UI Verification',
      },
      {
        phase: 'Deployment',
        status: 'completed',
        milestone:
          'Packaged cross-platform mobile dashboard with live watchlist and trend insights.',
        evidence: 'Cross-Platform Release',
      },
    ],
    pipeline: [
      {
        step: '01',
        title: 'Live Market API Sync',
        detail: 'Fetches real-time ticker prices, intraday candles, and historical trend series.',
      },
      {
        step: '02',
        title: 'Technical Indicator Layer',
        detail: 'Computes moving averages, volume shifts, and daily percentage movers.',
      },
      {
        step: '03',
        title: 'AI Market Commentary',
        detail: 'Generates concise summaries explaining key price movements and news sentiment.',
      },
      {
        step: '04',
        title: 'Flutter Responsive Charts',
        detail: 'Renders smooth interactive trend views across mobile screen sizes.',
      },
    ],
    deliverables: [
      'Cross-platform Flutter dashboard with interactive trend charts',
      'Real-time market data integration via REST APIs',
      'Watchlist tracking with automated AI movement summaries',
      'Clean state caching for smooth multi-ticker navigation',
    ],
    sampleArtifact: {
      label: 'Market Feed & Insight Pipeline',
      format: 'Flow',
      content: `Market REST API  -->  Indicator Engine (SMA / Volume)
                                |
Flutter Dashboard  <--  AI Summary Layer (Trend Digest)`,
    },
  },
  {
    id: 'diabetic-dost',
    index: '04',
    title: 'Diabetic Dost',
    shortTech: 'Voice Pre-Screener',
    context: 'Internship Project · AI India Innovations',
    category: 'Speech & Voice AI',
    featuredOnRow: true,
    thumbnail: '/src/assets/images/project_diabetic_dost_1796794694054.jpg',
    githubUrl: 'https://github.com/sanikaDSA',
    summary:
      'Working on a voice-based assistant for diabetes pre-screening that collects patient history through conversational questions before a doctor visit.',
    architectureNote:
      'Designed specifically for Hindi, Marathi, and English code-switching with contextual patient memory and a doctor-oriented pre-visit summary workflow.',
    tools: ['Python', 'FastAPI', 'ASR', 'LLM / Conversational AI', 'NLP'],
    lifecycle: [
      {
        phase: 'Research',
        status: 'completed',
        milestone:
          'Mapped pre-visit diabetes screening questionnaires and Hindi/Marathi/English code-switching patterns.',
        evidence: 'Clinical Intake Flow Spec',
      },
      {
        phase: 'Prototype',
        status: 'completed',
        milestone:
          'Implemented multi-turn conversational intake with contextual patient memory via FastAPI.',
        evidence: 'Voice Screening Prototype',
      },
      {
        phase: 'Evaluation',
        status: 'in_progress',
        milestone:
          'Validating multilingual ASR understanding and doctor-oriented pre-visit summary completeness.',
        evidence: 'Code-Switch Test Cases',
      },
      {
        phase: 'Deployment',
        status: 'upcoming',
        milestone:
          'Integrating end-to-end voice handoff into pre-consultation screening workflows.',
        evidence: 'Pre-Visit Handoff Release',
      },
    ],
    pipeline: [
      {
        step: '01',
        title: 'Multilingual Voice Capture',
        detail:
          'Accepts natural spoken responses across Hindi, Marathi, and English code-switched utterances.',
      },
      {
        step: '02',
        title: 'Contextual Questioning',
        detail:
          'Guides patients through structured diabetes risk and symptom history questions before consultation.',
      },
      {
        step: '03',
        title: 'NLP Structuring',
        detail: 'Normalizes multilingual answers into clean clinical context fields.',
      },
      {
        step: '04',
        title: 'Doctor Pre-Visit Brief',
        detail: 'Generates an actionable summary so clinicians review key history immediately.',
      },
    ],
    deliverables: [
      'Voice-first pre-screening conversational flow for pre-consultation intake',
      'Hindi, Marathi, and English code-switching ASR and NLP integration',
      'Contextual patient history tracking across multi-turn dialogue',
      'Doctor-oriented summary output ready for clinical handoff',
    ],
    sampleArtifact: {
      label: 'Illustrative Code-Switching Dialogue Flow',
      format: 'Flow',
      content: `Patient (MR/EN): "Mala don mahinyapasun khup tahan lagte ani sugar check kela navhta."
Assistant (Normalized Context):
  - Reported symptom: Increased thirst (polydipsia)
  - Duration: ~2 months
  - Recent blood glucose test: None recorded
  - Next follow-up prompt: Ask about family history & urination frequency`,
    },
  },
  {
    id: 'hospital-bed-management-dt',
    index: '05',
    title: 'Hospital Bed Management DT',
    shortTech: 'Digital Twin',
    context: 'Spatial Simulation · NVIDIA Omniverse',
    category: 'Digital Twin & Robotics',
    featuredOnRow: true,
    thumbnail: '/src/assets/images/project_hospital_dt_1796794694772.jpg',
    githubUrl: 'https://github.com/sanikaDSA',
    summary:
      'Designed an interactive Hospital Bed Management Digital Twin modeling ward occupancy, patient allocation, turnaround status, and real-time operational readiness.',
    architectureNote:
      'Synchronizes ward telemetry state with 3D spatial asset representations and Python backend logic to optimize ICU and general ward bed turnover.',
    tools: ['Python', 'NVIDIA Omniverse', 'OpenUSD', 'FastAPI', 'Digital Twin', 'Data Analytics'],
    lifecycle: [
      {
        phase: 'Research',
        status: 'completed',
        milestone:
          'Modeled hospital ward workflows, bed turnaround stages, and spatial USD scene hierarchy.',
        evidence: 'Ward Capacity Architecture',
      },
      {
        phase: 'Prototype',
        status: 'completed',
        milestone:
          'Built live bed status simulation state sync linking Python telemetry APIs to 3D ward views.',
        evidence: 'Omniverse Scene Prototype',
      },
      {
        phase: 'Evaluation',
        status: 'completed',
        milestone:
          'Simulated surge-capacity admissions and verified bottleneck alerting across ward zones.',
        evidence: 'Occupancy Stress Scenarios',
      },
      {
        phase: 'Deployment',
        status: 'in_progress',
        milestone:
          'Refining automated patient-to-bed allocation recommendations and live telemetry dashboards.',
        evidence: 'Digital Twin Showcase',
      },
    ],
    pipeline: [
      {
        step: '01',
        title: 'Ward Telemetry Ingestion',
        detail: 'Tracks real-time bed status: occupied, sanitation in progress, or available.',
      },
      {
        step: '02',
        title: '3D Digital Twin Sync',
        detail: 'Maps live operational status onto interactive ward layouts for rapid visual oversight.',
      },
      {
        step: '03',
        title: 'Allocation Optimizer',
        detail: 'Recommends optimal ward placement based on urgency and isolation criteria.',
      },
      {
        step: '04',
        title: 'Turnaround Analytics',
        detail: 'Monitors discharge-to-ready cycle time to reduce emergency waiting delays.',
      },
    ],
    deliverables: [
      'Real-time hospital ward and bed occupancy digital twin model',
      'Python state-synchronization engine for live admission and discharge events',
      'Automated bottleneck alerts for ICU and general ward capacity planning',
      'Operational dashboard metrics for turnaround and utilization tracking',
    ],
    sampleArtifact: {
      label: 'Ward Telemetry State Schema',
      format: 'JSON',
      content: `{
  "ward": "ICU-North-02",
  "total_beds": 24,
  "occupied": 19,
  "sanitizing": 2,
  "available": 3,
  "avg_turnaround_min": 22.5,
  "next_recommended_bed": "BED-N2-14"
}`,
    },
  },
  {
    id: 'vision-guided-pick-and-place',
    index: '06',
    title: 'Vision-Guided Pick & Place Simulation',
    shortTech: 'NVIDIA Isaac Sim + IK',
    context: 'Robotics Simulation · NVIDIA Isaac Sim 6.2.0',
    category: 'Digital Twin & Robotics',
    featuredOnRow: false,
    thumbnail: '/src/assets/images/project_hospital_dt_1796794694772.jpg',
    githubUrl: 'https://github.com/sanikaDSA',
    videoSrc: PICK_AND_PLACE_DEMO_VIDEO,
    videoCaption:
      'Sequential cross-rack shelf placement demo — 4/4 tasks completed with 100.0% pick & placement success.',
    summary:
      'Built an autonomous parts sorting and cross-rack pick-and-place simulation in NVIDIA Isaac Sim using a Franka Panda robotic arm, overhead RTX Replicator vision perception, and an 11-state FSM controller.',
    architectureNote:
      'Pairs overhead RTX pinhole 3D pose estimation and shelf-height constraints with inverse kinematics reachability checks, cross-corridor motion planning, and real-time KPI export (JSON & CSV).',
    tools: [
      'Python',
      'NVIDIA Isaac Sim',
      'RTX Replicator',
      'Franka Panda',
      'Inverse Kinematics',
      'FSM Control',
      'JSON / CSV',
    ],
    lifecycle: [
      {
        phase: 'Research',
        status: 'completed',
        milestone:
          'Defined cross-rack shelf geometry, corridor clearance targets (>= 30.0 mm), and Franka Panda IK envelopes.',
        evidence: 'Kinematics & Shelf Spec',
      },
      {
        phase: 'Prototype',
        status: 'completed',
        milestone:
          'Implemented overhead RTX Replicator pose perception and the 11-state FSM pick-transfer-deposit loop.',
        evidence: 'Isaac Sim 6.2.0 Controller',
      },
      {
        phase: 'Evaluation',
        status: 'completed',
        milestone:
          'Verified 4/4 sequential multi-object tasks (cubes, cylinder, cone) at 100.0% pick & placement success with 30.5 mm clearance.',
        evidence: '4/4 Tasks Verified',
      },
      {
        phase: 'Deployment',
        status: 'completed',
        milestone:
          'Delivered standalone multi-movement simulation runner with live telemetry HUD and JSON/CSV metrics export.',
        evidence: 'Recorded Simulation Demo',
      },
    ],
    pipeline: [
      {
        step: '01',
        title: 'Overhead RTX Vision',
        detail:
          'Estimates 3D object pose and planar yaw via RTX Pinhole camera and shelf height constraints (Z = 0.560 m).',
      },
      {
        step: '02',
        title: 'IK & Grasp Planning',
        detail:
          'Verifies reachability, approaches standoff pose, executes linear grasp, and confirms closure proximity.',
      },
      {
        step: '03',
        title: 'Cross-Corridor Transfer',
        detail:
          'Lifts payload with 40 mm vertical clearance and transits safely across racks with 30.5 mm corridor margin.',
      },
      {
        step: '04',
        title: 'Deposit & Telemetry',
        detail:
          'Places parts on destination shelf, retracts to home pose, and exports standardized JSON & CSV KPI reports.',
      },
    ],
    deliverables: [
      '11-state Finite State Machine controller (APPROACH_STANDOFF through COMPLETE)',
      'Overhead RTX Replicator vision perception with 3D pose & IK reachability checks',
      'Sequential cross-rack placement across 4 object geometries (100.0% success rate)',
      'Live Isaac Sim telemetry panel with standardized JSON & CSV report export',
    ],
    sampleArtifact: {
      label: 'Recorded Sequential Shelf Placement Report',
      format: 'Telemetry',
      content: `Task  | Object                 | Status  | Frames | Time (s)
------+------------------------+---------+--------+---------
T001  | Small Cube Cross-Rack  | SUCCESS | 754    | 24.49
T002  | Wide Cylinder Cross-Rk | SUCCESS | 777    | 24.53
T003  | Cone Cross-Rack        | SUCCESS | 754    | 21.87
T005  | Medium Cube Cross-Rack | SUCCESS | 1154   | 14.41

Completed Cycles: 4 | Pick & Placement Success: 100.0% | Corridor Margin: 30.5 mm`,
    },
  },
  {
    id: 'doctor-patient-clinical-summary',
    index: '07',
    title: 'Doctor–Patient Clinical Summary System',
    shortTech: 'FastAPI + NVIDIA NeMo',
    context: 'Internship Project · AI India Innovations',
    category: 'Speech & Voice AI',
    featuredOnRow: false,
    thumbnail: '/src/assets/images/project_diabetic_dost_1796794694054.jpg',
    githubUrl: 'https://github.com/sanikaDSA',
    summary:
      'Developing an offline OPD conversation processing system that converts doctor–patient audio into labelled conversation and structured clinical summaries.',
    architectureNote:
      'End-to-end offline speech pipeline combining transcription, NVIDIA NeMo speaker diarization, role identification, conversation processing, and facts-only structured JSON extraction.',
    tools: ['Python', 'FastAPI', 'Speech-to-Text', 'NVIDIA NeMo', 'Speaker Diarization', 'NLP'],
    lifecycle: [
      {
        phase: 'Research',
        status: 'completed',
        milestone:
          'Evaluated offline ASR and diarization models for clinical audio privacy and Indian OPD acoustics.',
        evidence: 'ASR & NeMo Feasibility Study',
      },
      {
        phase: 'Prototype',
        status: 'completed',
        milestone:
          'Built Python + FastAPI audio ingestion, NeMo speaker diarization, and Doctor/Patient role attribution.',
        evidence: 'Working Offline Pipeline',
      },
      {
        phase: 'Evaluation',
        status: 'in_progress',
        milestone:
          'Testing transcription reliability, turn-labelling accuracy, and facts-only seven-field JSON extraction.',
        evidence: 'Iterative QA & Debugging',
      },
      {
        phase: 'Deployment',
        status: 'upcoming',
        milestone:
          'Packaging local clinical inference runtime for reliable clinic-side OPD execution.',
        evidence: 'Target Clinic Integration',
      },
    ],
    pipeline: [
      {
        step: '01',
        title: 'Offline Audio Ingestion',
        detail:
          'Processes local OPD consultation audio without external cloud dependency for clinical privacy.',
      },
      {
        step: '02',
        title: 'ASR & Speaker Diarization',
        detail: 'Transcribes speech and separates speaker segments using NVIDIA NeMo diarization models.',
      },
      {
        step: '03',
        title: 'Role Identification',
        detail: 'Attributes labelled conversation turns accurately between Doctor and Patient roles.',
      },
      {
        step: '04',
        title: 'Facts-Only Clinical JSON',
        detail:
          'Extracts grounded fields without speculation: chief complaint, symptoms, diagnosis, history, investigations, treatment plan, and medications.',
      },
    ],
    deliverables: [
      'Offline OPD audio-to-transcript workflow built with Python and FastAPI',
      'Speaker diarization and Doctor/Patient turn attribution pipeline',
      'Structured, facts-only clinical summary schema covering seven core OPD fields',
      'Iterative debugging and reliability improvements for real-world clinical speech',
    ],
    sampleArtifact: {
      label: 'Illustrative Structured OPD Output Schema',
      format: 'JSON',
      content: `{
  "chief_complaint": "Persistent fatigue and dry cough for 5 days",
  "symptoms": ["Mild fever in evenings", "Dry cough", "Reduced appetite"],
  "medical_history": "No known drug allergies; normotensive",
  "investigations": ["CBC", "Chest X-Ray PA view"],
  "diagnosis": "Suspected upper respiratory tract infection",
  "treatment_plan": "Hydration, rest, review after lab reports",
  "medications": ["Paracetamol 500mg SOS", "Cough suppressant syrup"]
}`,
    },
  },
];

export interface ExperienceEntry {
  title: string;
  company: string;
  period: string;
  location: string;
  overview: string;
  highlights: string[];
  stack: string[];
}

export const EXPERIENCE: ExperienceEntry = {
  title: 'AI/GenAI Intern',
  company: 'AI India Innovations',
  period: '15 Jul 2026 – 15 Jun 2027',
  location: 'Pune, India',
  overview:
    'Contributing to production-oriented Speech-to-Text, NLP, LLM, and Digital Twin systems with emphasis on offline clinical workflows and multilingual voice screening.',
  highlights: [
    'Working on real-world AI/GenAI solutions involving Speech-to-Text, NLP, LLMs, and model integration.',
    'Developing an offline Doctor–Patient Clinical Summary system with NVIDIA NeMo speaker diarization and structured clinical JSON output.',
    'Engineering Diabetic Dost for Hindi, Marathi, and English conversational voice pre-screening.',
    'Integrating Python, FastAPI, Hugging Face, NVIDIA NeMo, REST APIs, and Digital Twin technologies.',
  ],
  stack: [
    'Python',
    'FastAPI',
    'NVIDIA NeMo',
    'Hugging Face',
    'Speech-to-Text',
    'LLMs & NLP',
    'Digital Twin',
    'Git / GitHub',
  ],
};

export interface CertificationItem {
  id: string;
  label: string;
  title: string;
  issuer: string;
  detail: string;
  date?: string;
  credentialCode?: string;
  providerNote?: string;
  certificatePdf?: string;
  verificationUrl?: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ibm-python',
    label: 'IBM Python',
    title: 'Python',
    issuer: 'IBM',
    detail: 'Core Python programming, data structures, and applied scripting certification.',
    date: 'July 4, 2026',
    credentialCode: 'CEPYT1IN',
    providerNote: 'IBM Developer Skills Network · Etrain Education',
    certificatePdf: IBM_PYTHON_CERT_PATH,
    verificationUrl:
      'https://courses.etrain.skillsnetwork.site/certificates/781f828ec54b4c94924b0a1300ae28bc',
  },
  {
    id: 'cisco-cyber',
    label: 'Cisco Cyber Security',
    title: 'Cyber Security',
    issuer: 'Cisco',
    detail: 'Foundational cybersecurity principles, network defense, and threat awareness.',
  },
  {
    id: 'outskill-genai',
    label: 'Generative AI Mastermind (Outskill)',
    title: 'Generative AI Mastermind',
    issuer: 'Outskill',
    detail: 'Applied Generative AI workflows, prompt engineering, and LLM application design.',
  },
  {
    id: 'novitech-analytics',
    label: 'Data Analytics (NoviTech R&D)',
    title: 'Data Analytics',
    issuer: 'NoviTech R&D Pvt. Ltd.',
    detail: 'Data cleaning, exploratory analysis, SQL querying, and actionable insights.',
  },
];

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  grade?: string;
}

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'D.Y. Patil Agriculture and Technology University, Talsande',
    period: 'Expected completion: June 2027',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Dattajiro Kadam Arts, Science and Commerce College, Ichalkaranji',
    period: 'Completed in 2025',
    grade: '71.51% – First Class with Distinction',
  },
];

export interface JourneyMilestone {
  step: string;
  title: string;
  subtitle?: string;
  details: string[];
  tag: string;
}

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    step: '01',
    title: 'Academic Foundation',
    subtitle: 'BCA – Bachelor of Computer Applications',
    details: [
      'Completed in 2025.',
      '71.51% – First Class with Distinction.',
    ],
    tag: '2022 – 2025',
  },
  {
    step: '02',
    title: 'MCA Journey',
    subtitle: 'Master of Computer Applications',
    details: [
      'D.Y. Patil Agriculture and Technology University, Talsande.',
      'Expected completion: June 2027.',
    ],
    tag: '2025 – 2027',
  },
  {
    step: '03',
    title: 'Exploring Artificial Intelligence',
    details: [
      'Started developing skills in Python, Machine Learning, NLP, Generative AI and software development.',
    ],
    tag: 'Core AI Skills',
  },
  {
    step: '04',
    title: 'Building Real-World Projects',
    details: [
      'Developed AI Admission Chatbot, AI Voice Notes Android App, Stock Market AI Dashboard, Diabetic Dost and other technical projects.',
    ],
    tag: 'Applied Engineering',
  },
  {
    step: '05',
    title: 'Professional Experience',
    subtitle: 'AI/GenAI Intern – AI India Innovations',
    details: [
      '15 July 2026 – 15 June 2027.',
      'Working with AI applications, LLMs, STT, NLP and digital twin technologies.',
    ],
    tag: 'Industry Internship',
  },
  {
    step: '06',
    title: 'Future Vision',
    details: [
      'Advancing toward architecting scalable, reliable AI, Speech, and Generative AI solutions that empower healthcare, robotics, and everyday human experiences.',
    ],
    tag: 'Looking Ahead',
  },
];

