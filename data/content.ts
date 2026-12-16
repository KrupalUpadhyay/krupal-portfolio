export interface Interest {
  n: string;
  title: string;
  desc: string;
  tags: string[];
}

export interface Project {
  num: string;
  name: string;
  type: string;
  desc: string;
  stack: string[];
  accent: 'violet' | 'blue' | 'cyan' | 'orange';
  href: string;
  note: string;
  media: string;
  mediaAlt: string;
  mediaSurface?: 'dark' | 'light';
  citationLabel: string;
  citationUrl?: string;
}

export interface ResearchTrack {
  id: string;
  title: string;
  status: string;
  desc: string;
  bullets: string[];
  visual: 'radar' | 'lidar';
  media: string;
  mediaAlt: string;
  citationLabel: string;
  citationUrl: string;
}

export interface EducationItem {
  period: string;
  degree: string;
  school: string;
  grade: string;
  logo?: string;
  logoAlt?: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  org: string;
  place: string;
  desc: string;
  logo?: string;
  logoAlt?: string;
}

export interface AchievementItem {
  metric: string;
  title: string;
  detail: string;
  icon: 'gate' | 'rank' | 'trophy' | 'robot';
  logo?: string;
  logoAlt?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  /** Path to certificate or badge image inside /public */
  image: string;
  /** Public verification / credential URL (e.g. Credly or Coursera) */
  url: string;
  /** Thumbnail surface tone ('light' for white-backed badges, 'dark' for photos) */
  surface?: 'light' | 'dark';
  /** Thumbnail object-fit mode ('contain' default, 'cover' for event photos) */
  fit?: 'contain' | 'cover';
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export const profile = {
  brand: 'Krupal',
  name: 'Krupal Upadhyay',
  email: 'ukrupal223@gmail.com',
  academicEmail: 'm25cps012@iitj.ac.in',
  github: 'https://github.com/KrupalUpadhyay',
  linkedin: 'https://www.linkedin.com/in/krupal-upadhyay-a947b2231/',
  phone: '+91 8469405908',
  headlineLead: 'Engineering ',
  headlineAccent: 'multimodal AI, agents',
  headlineTail: ' & retrieval systems.',
  intro:
    'M.Tech student in Cyber Physical Systems at IIT Jodhpur focused on Multimodal AI, Computer Vision, and Agentic LLM Systems. I build end-to-end production systems with PyTorch, FastAPI, vLLM, and Docker — spanning event-driven video reasoning, LangGraph + MCP investigation agents, QLoRA fine-tuning, and hybrid retrieval & ranking.',
  status: 'M.Tech CPS @ IIT Jodhpur · Multimodal AI · Agents · Retrieval',
  avatar: '/github_pp.jpg',
  affiliationLogo: '/logos/iitj.png',
  affiliationName: 'IIT Jodhpur',
};

export const interests: Interest[] = [
  {
    n: '01',
    title: 'Multimodal AI & Video Reasoning',
    desc: 'Event-driven vision-language pipelines, QLoRA fine-tuning, vLLM serving (4-bit quantization, prefix caching) and structured JSON output.',
    tags: ['Qwen2.5-VL', 'vLLM', 'QLoRA'],
  },
  {
    n: '02',
    title: 'AI Agents, MCP & Backends',
    desc: 'LangGraph multi-step agents, Model Context Protocol (MCP) tools, PostgreSQL row-level security, FastAPI services and Pydantic contracts.',
    tags: ['LangGraph', 'MCP', 'FastAPI'],
  },
  {
    n: '03',
    title: 'Computer Vision & Industrial AI',
    desc: 'YOLOv8/YOLO11 object detection, ByteTrack & DeepSORT tracking, ONNX real-time inference and OpenCV defect inspection.',
    tags: ['PyTorch', 'YOLO / ByteTrack', 'OpenCV'],
  },
  {
    n: '04',
    title: 'Retrieval, Ranking & 3D Sensing',
    desc: 'Hybrid BM25 + FAISS search with RRF & XGBoost Learning-to-Rank, alongside RADAR motion cues and neural LiDAR mapping.',
    tags: ['FAISS / LTR', 'RADAR', 'LiDAR'],
  },
];

export const projects: Project[] = [
  {
    num: '01',
    name: 'TalentGraph',
    type: 'Hybrid Retrieval & Learning-to-Rank',
    desc: 'Job-matching engine over 2,082 postings fusing BM25 lexical search and MiniLM/FAISS dense embeddings via Reciprocal Rank Fusion (RRF), re-ranked by an XGBoost Learning-to-Rank model across 8 compatibility features and served via FastAPI & Streamlit.',
    stack: ['Python', 'BM25', 'MiniLM', 'RRF', 'FAISS', 'XGBoost', 'FastAPI', 'Streamlit', 'Docker'],
    accent: 'violet',
    href: 'https://github.com/KrupalUpadhyay/TalentGraph',
    note: '2,082 postings · Hit@10 15.4% · nDCG@10 0.087 (78-pair eval)',
    media: '/artifacts/talentgraph-eval.png',
    mediaAlt: 'TalentGraph evaluation plot comparing skills label against composite score',
    mediaSurface: 'light',
    citationLabel: 'Evaluation plot · KrupalUpadhyay/TalentGraph',
  },
  {
    num: '02',
    name: 'NEXUS',
    type: 'AI inference orchestration',
    desc: 'An inference orchestration platform with semantic caching, model adapters, live REST/WebSocket observability, and explainable decision telemetry. Orion is a trained Random Forest policy evaluated in a simulated benchmark environment.',
    stack: ['Python', 'Random Forest', 'Semantic Caching', 'FastAPI', 'WebSockets', 'React'],
    accent: 'blue',
    href: 'https://github.com/KrupalUpadhyay/NEXUS-Intelligent-AI-Inference-Fabric',
    note: '91.9% held-out validation accuracy · Live telemetry dashboard',
    media: '/artifacts/nexus-dashboard.png',
    mediaAlt: 'NEXUS Control Plane overview dashboard showing live request lifecycle and telemetry',
    mediaSurface: 'dark',
    citationLabel: 'Control plane UI · KrupalUpadhyay/NEXUS',
  },
  {
    num: '03',
    name: 'OpsAction AI',
    type: 'Multi-Tenant AI Investigation Platform',
    desc: 'Multi-tenant operations platform turning business questions into evidence-backed investigation reports via a Gemini-powered LangGraph agent selecting tenant-scoped DuckDB Analytics and Documents MCP tools under PostgreSQL RLS (Supabase), Pydantic contracts, and human-approved actions.',
    stack: ['Python', 'FastAPI', 'Gemini', 'LangGraph', 'MCP', 'Supabase', 'PostgreSQL', 'DuckDB', 'AWS Lightsail'],
    accent: 'cyan',
    href: 'https://github.com/KrupalUpadhyay/OpsAction-AI',
    note: '84 backend tests · Capped 6-round / 12-call MCP agent',
    media: '/artifacts/opsaction-workspace.png',
    mediaAlt: 'OpsAction AI multi-tenant workspace overview and investigation dashboard',
    mediaSurface: 'light',
    citationLabel: 'Product UI · KrupalUpadhyay/OpsAction-AI',
  },
  {
    num: '04',
    name: 'FrameSpec',
    type: 'Event-Driven Multimodal Video Reasoning',
    desc: 'Event-driven video AI engine pairing a YOLO11s + ByteTrack edge gate (filtering 97.99% of redundant frames) with a QLoRA fine-tuned Qwen2.5-VL-7B served via vLLM (4-bit quantization, prefix caching) behind FastAPI to output Pydantic-validated JSON safety alerts.',
    stack: ['Python', 'PyTorch', 'Qwen2.5-VL-7B', 'QLoRA', 'vLLM', 'YOLO11', 'ByteTrack', 'FastAPI', 'Docker'],
    accent: 'orange',
    href: 'https://github.com/KrupalUpadhyay/FrameSpec',
    note: '10.6× faster TTFT (8.75s → 824ms) · -5.7 GB VRAM · 97.2% risk accuracy (A30)',
    media: '/artifacts/framespec-ui.png',
    mediaAlt: 'FrameSpec live event analysis UI showing keyframe bounding boxes and JSON risk output',
    mediaSurface: 'dark',
    citationLabel: 'Live engineering UI · KrupalUpadhyay/FrameSpec',
  },
];

export const research: ResearchTrack[] = [
  {
    id: 'RADAR',
    title: 'RADAR-based perception & motion understanding',
    status: 'Research exploration',
    desc: 'Exploring sparse radar representations and motion cues for understanding dynamic scenes in autonomous systems.',
    bullets: [
      'Radar point-cloud processing and Doppler information',
      'Motion segmentation, tracking and occupancy representations',
      'Top-down spatial representations and graph-based relations',
      'LiDAR-supervised learning with RADAR-only inference as an explored direction',
    ],
    visual: 'radar',
    media: '/artifacts/radar-vod.gif',
    mediaAlt: '4D imaging radar point-cloud motion filtering on View-of-Delft dataset',
    citationLabel: 'Dataset visual: Radar4Motion on View-of-Delft (Apache-2.0)',
    citationUrl: 'https://github.com/ailab-hanyang/Radar4Motion',
  },
  {
    id: 'LiDAR',
    title: 'Incremental neural LiDAR mapping',
    status: 'Primary research direction',
    desc: 'Investigating incremental neural representations for efficient 3D reconstruction and mapping in autonomous navigation.',
    bullets: [
      'Neural Distance Fields and hash-grid representations',
      'Incremental mapping and spatial representation updates',
      'Geometric accuracy, reconstruction completeness and mesh quality',
      'Efficiency, memory footprint and experimental comparison',
    ],
    visual: 'lidar',
    media: '/artifacts/lidar-shine.gif',
    mediaAlt: 'Incremental sparse hierarchical neural implicit LiDAR mapping on KITTI',
    citationLabel: 'Research visual: SHINE-Mapping on KITTI (MIT)',
    citationUrl: 'https://github.com/PRBonn/SHINE_mapping',
  },
];

export const education: EducationItem[] = [
  {
    period: '2025 — 2027',
    degree: 'M.Tech · Cyber Physical Systems',
    school: 'Indian Institute of Technology Jodhpur',
    grade: 'CGPA 8.88',
    logo: '/logos/iitj.png',
    logoAlt: 'IIT Jodhpur logo',
  },
  {
    period: '2021 — 2025',
    degree: 'B.E. · Computer Engineering',
    school: 'Saffrony Institute of Technology · GTU',
    grade: 'CGPA 9.49',
    logo: '/logos/saffrony-gtu.jpg',
    logoAlt: 'Saffrony Institute of Technology and GTU logo',
  },
  {
    period: '2021',
    degree: 'Class XII (PCM)',
    school: 'Riverdale Academy · GSEB',
    grade: '83.23%',
    logo: '/logos/gseb.png',
    logoAlt: 'Riverdale Academy and GSEB logo',
  },
];

export const experience: ExperienceItem[] = [
  {
    period: 'Jul 2025 — Present',
    role: 'Teaching Assistant',
    org: 'Indian Institute of Technology Jodhpur',
    place: 'Jodhpur, Rajasthan · Part-time',
    desc: 'Lab sessions, coursework mentoring and technical evaluation alongside M.Tech studies.',
    logo: '/logos/iitj.png',
    logoAlt: 'IIT Jodhpur logo',
  },
  {
    period: 'Jan 2025 — Apr 2025',
    role: 'Machine Learning Intern',
    org: 'Larsen & Toubro · Energy Hydrocarbon',
    place: 'Vadodara, Gujarat · On-site',
    desc: 'Fine-tuned YOLOv8 models for safety-critical PPE classes (helmets, jumpsuits, person; 0.96–0.98 normalized confusion matrix diagonal), exported to ONNX with DeepSORT multi-object tracking and frame skipping for real-time field camera inference, and built an OpenCV weld-radiograph defect pipeline (CLAHE, thresholding, Sobel edges, morphology).',
    logo: '/logos/lt.jpg',
    logoAlt: 'Larsen & Toubro logo',
  },
  {
    period: 'Jun 2024 — Jul 2024',
    role: 'Intern',
    org: 'CSRBOX · IBM SkillsBuild',
    place: 'Remote',
    desc: 'Built a conversational assistant on IBM Watson Assistant, designing intents and NLP dialogue flows integrated with backend services to automate responses to structured user requests.',
    logo: '/logos/csrbox-ibm.png',
    logoAlt: 'CSRBOX and IBM SkillsBuild logo',
  },
  {
    period: 'Jun 2026',
    role: 'Teaching Assistant · 3DVSS',
    org: 'BITS Pilani, Goa Campus',
    place: 'Academic contribution',
    desc: 'Technical mentorship and hands-on lab support for 3D Vision Summer School (3DVSS) 2026.',
    logo: '/logos/bits-pilani.png',
    logoAlt: 'BITS Pilani Goa Campus logo',
  },
];

export const achievements: AchievementItem[] = [
  {
    metric: '639',
    title: 'GATE CS/IT 2025',
    detail: 'Score 639 · All India Rank 2284',
    icon: 'gate',
  },
  {
    metric: '#1',
    title: 'M.Tech Branch Rank',
    detail: 'IIT Jodhpur',
    icon: 'rank',
    logo: '/logos/iitj.png',
    logoAlt: 'IIT Jodhpur logo',
  },
  {
    metric: '₹5L',
    title: 'RoboFest 3.0',
    detail: 'Third prize · ₹5,00,000',
    icon: 'trophy',
  },
  {
    metric: 'National',
    title: 'Robocon 2023',
    detail: 'Qualified for the national round',
    icon: 'robot',
  },
];

/**
 * Certification photos inside `/public/certifications/` and verification links (`url`).
 */
export const certifications: CertificationItem[] = [
  {
    id: '01',
    title: 'Explore Generative AI with the Vertex AI Gemini API Skill Badge',
    issuer: 'Google Cloud',
    image: '/certifications/cert-01.png',
    url: 'https://www.credly.com/badges/e4823fef-f8fe-4ec6-883c-2340cf76d0a0/public_url',
  },
  {
    id: '02',
    title: 'Using the Google Cloud Speech API',
    issuer: 'Google Cloud',
    image: '/certifications/cert-02.png',
    url: 'https://www.credly.com/badges/27d0d245-0fc4-4a83-9c00-9c043a7d3c81/public_url',
  },
  {
    id: '03',
    title: 'Store, Process, and Manage Data on Google Cloud — Console Skill Badge',
    issuer: 'Google Cloud',
    image: '/certifications/cert-03.png',
    url: 'https://www.credly.com/badges/ee887500-24ec-4fd9-a479-0fd26919a3f3/public_url',
  },
  {
    id: '04',
    title: 'Build a Website on Google Cloud Skill Badge',
    issuer: 'Google Cloud',
    image: '/certifications/cert-04.png',
    url: 'https://www.credly.com/badges/c464f090-1928-4d9e-be2d-53d7ed53992a/public_url',
  },
  {
    id: '05',
    title: 'Create Your First Gemini Enterprise Application',
    issuer: 'Google Cloud',
    image: '/certifications/cert-05.png',
    url: 'https://www.credly.com/badges/9327be63-f92e-4b73-9cab-e37c6fdca724/public_url',
  },
  {
    id: '06',
    title: 'Analyze Images with the Cloud Vision API Skill Badge',
    issuer: 'Google Cloud',
    image: '/certifications/cert-06.png',
    url: 'https://www.credly.com/badges/e6d97776-d6a7-4c7c-a223-2599037f0af8/public_url',
  },
  {
    id: '07',
    title: 'Develop AI-Powered Prototypes in Google AI Studio',
    issuer: 'Google AI Studio',
    image: '/certifications/cert-07.png',
    url: 'https://www.credly.com/badges/185581fd-43f8-4c6d-8171-23bc282cfeb8/public_url',
  },
  {
    id: '08',
    title: 'Implement Speech and Language Solutions with Pre-trained APIs',
    issuer: 'Google Cloud',
    image: '/certifications/cert-08.png',
    url: 'https://www.credly.com/badges/93b881d1-01ff-4c7c-965d-5e2f8f23ad26/public_url',
  },
  {
    id: '09',
    title: 'Configure Service Accounts and IAM Roles for Google Cloud Skill Badge',
    issuer: 'Google Cloud',
    image: '/certifications/cert-09.png',
    url: 'https://www.credly.com/badges/d1581c0f-786e-440f-9dd2-35b29240e999/public_url',
  },
  {
    id: '10',
    title: 'The Basics of Google Cloud Compute Skill Badge',
    issuer: 'Google Cloud',
    image: '/certifications/cert-10.png',
    url: 'https://www.credly.com/badges/2a5a9fc3-3667-4155-bb0a-608f2dbc721a/public_url',
  },
  {
    id: '11',
    title: 'Developing Front-End Apps with React',
    issuer: 'IBM · Coursera',
    date: 'Jun 2023',
    image: '/certifications/cert-11.png',
    url: 'https://coursera.org/verify/DE2HLSMZK7AC',
  },
  {
    id: '12',
    title: 'IBM SkillsBuild / CSRBOX Internship Certificate (AI-ML)',
    issuer: 'IBM SkillsBuild · CSRBOX',
    date: 'Jul 2024',
    image: '/certifications/cert-12.png',
    url: '',
  },
  {
    id: '13',
    title: 'GenAI Insights: Fundamentals of Large Language Models (LLMs)',
    issuer: 'University of Wollongong India',
    date: 'Sep 2024',
    image: '/certifications/wullongong.png',
    url: '',
  },
  {
    id: '14',
    title: '3D Vision Summer School (3DVSS) — Teaching Assistantship',
    issuer: 'BITS Pilani Goa · IIT Jodhpur',
    date: 'Jun 2026',
    image: '/certifications/3DVSS-Certificate.jpg',
    url: '',
    surface: 'dark',
    fit: 'contain',
  },
  {
    id: '15',
    title: 'RoboFest Gujarat 3.0 — Grand Finale (Third Prize · ₹5,00,000)',
    issuer: 'GUJCOST · Govt. of Gujarat',
    date: 'Dec 2023',
    image: '/certifications/robofest_me.jpeg',
    url: '',
    surface: 'dark',
    fit: 'cover',
  },
  {
    id: '16',
    title: 'Fine-tuning Language Models (The LLM Course)',
    issuer: 'Hugging Face',
    date: 'Dec 2026',
    image: '/certifications/HuggingFace-Fine-Tuning-LLM.webp',
    url: '',
  },
];

export const skills: SkillGroup[] = [
  { group: 'Languages', items: ['Python', 'C++', 'SQL', 'C', 'JavaScript'] },
  {
    group: 'ML & Vision',
    items: ['PyTorch', 'Transformers', 'PEFT', 'XGBoost', 'Scikit-Learn', 'OpenCV', 'YOLO', 'ByteTrack', 'Open3D'],
  },
  {
    group: 'LLM & Search',
    items: ['vLLM', 'ONNX', 'bitsandbytes', 'FAISS', 'BM25', 'LangGraph', 'MCP', 'Gemini API', 'RAG', 'Ollama'],
  },
  {
    group: 'Systems & Infra',
    items: ['FastAPI', 'Docker', 'PostgreSQL', 'Supabase', 'DuckDB', 'Pydantic', 'Linux', 'Git', 'AWS'],
  },
  { group: 'Embedded & Robotics', items: ['Arduino', 'Raspberry Pi', 'Sensor Integration'] },
];
