export interface NavItem {
  id: string;
  label: string;
}

export interface ProfileFact {
  label: string;
  value: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: 'code' | 'cpu' | 'brain' | 'globe' | 'database' | 'wrench';
  filterKey: TechFilterKey;
  skills: string[];
}

export type TechFilterKey =
  | 'all'
  | 'languages'
  | 'ai-ml'
  | 'web'
  | 'databases'
  | 'tools';

export interface TechShowcaseItem {
  name: string;
  category: Exclude<TechFilterKey, 'all'>;
  categoryLabel: string;
  badge: string;
  accent: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  problem: string;
  approach: string;
  contributions: string[];
  techStack: string[];
  metrics?: ProjectMetric[];
  featured?: boolean;
  recognition?: string;
  pipelineSteps?: { label: string; detail: string }[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface Achievement {
  id: string;
  title: string;
  rank: string;
  event: string;
  project: string;
  summary: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer?: string;
  status: 'in-progress' | 'listed';
  note?: string;
  category: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  duration: string;
  score: string;
  scoreLabel: string;
  location?: string;
  current?: boolean;
}

export const SITE_INFO = {
  name: 'Pavin M',
  wordmark: 'PAVIN M',
  roleLine:
    'B.Tech Artificial Intelligence and Machine Learning Student | Full-Stack Developer | AI/ML Enthusiast',
  greeting: "HELLO, I'M PAVIN M",
  heroHeading: 'Building Intelligent Solutions Through Code.',
  rotatingRoles: [
    'AI/ML Enthusiast',
    'Full-Stack Developer',
    'Software Developer',
    'Problem Solver',
  ],
  heroDescription:
    "I'm a third-year Artificial Intelligence and Machine Learning student at Kongu Engineering College, passionate about building practical software, intelligent applications, and full-stack systems.",
  heroHighlights: [
    'Java',
    'Python',
    'React.js',
    'Machine Learning',
    'Node.js',
    'FastAPI',
  ],
  heroMetrics: [
    { value: '7.97', label: 'CGPA' },
    { value: '4', label: 'Featured Projects' },
    { value: '2', label: 'Hackathon First Prizes' },
  ],
  email: 'mpavin528@gmail.com',
  phone: '+91 9361355077',
  phoneHref: 'tel:+919361355077',
  location: 'Perundurai, Tamil Nadu, India',
  resumePath: '/resume.pdf',
  resumeDownloadName: 'Pavin_M_Resume.pdf',
  socials: {
    github: 'https://github.com/PavinM',
    linkedin: 'https://linkedin.com/in/pavin-m-490284358',
    leetcode: 'https://leetcode.com/u/PavinM',
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_PARAGRAPHS = [
  "I'm a third-year B.Tech Artificial Intelligence and Machine Learning student at Kongu Engineering College with hands-on experience in software development, full-stack web development, and machine learning.",
  'I enjoy transforming ideas into practical applications, building intelligent systems, and solving real-world problems through technology.',
  'My experience includes IoT-based smart agriculture, machine learning applications, data drift monitoring, and MERN stack development. Currently seeking software development internship opportunities.',
];

export const PROFILE_FACTS: ProfileFact[] = [
  { label: 'Name', value: 'Pavin M' },
  {
    label: 'Degree',
    value: 'B.Tech Artificial Intelligence and Machine Learning',
  },
  { label: 'Institution', value: 'Kongu Engineering College' },
  { label: 'Duration', value: '2024–2028' },
  { label: 'CGPA', value: '7.97' },
  { label: 'Location', value: 'Perundurai, Tamil Nadu, India' },
];

export const TECH_FILTER_TABS: { key: TechFilterKey; label: string }[] = [
  { key: 'all', label: 'All Technologies' },
  { key: 'languages', label: 'Languages' },
  { key: 'ai-ml', label: 'AI / ML' },
  { key: 'web', label: 'Web' },
  { key: 'databases', label: 'Databases' },
  { key: 'tools', label: 'Tools' },
];

export const TECH_SHOWCASE: TechShowcaseItem[] = [
  { name: 'Java', category: 'languages', categoryLabel: 'Language', badge: 'Jv', accent: '#E11D48' },
  { name: 'Python', category: 'languages', categoryLabel: 'Language', badge: 'Py', accent: '#2563EB' },
  { name: 'C', category: 'languages', categoryLabel: 'Language', badge: 'C', accent: '#475569' },
  { name: 'JavaScript', category: 'languages', categoryLabel: 'Language', badge: 'JS', accent: '#CA8A04' },
  { name: 'SQL', category: 'languages', categoryLabel: 'Language', badge: 'SQL', accent: '#0284C7' },
  { name: 'React.js', category: 'web', categoryLabel: 'Web', badge: 'Re', accent: '#0284C7' },
  { name: 'Node.js', category: 'web', categoryLabel: 'Web', badge: 'No', accent: '#059669' },
  { name: 'Express.js', category: 'web', categoryLabel: 'Web', badge: 'Ex', accent: '#334155' },
  { name: 'MongoDB', category: 'databases', categoryLabel: 'Database', badge: 'Mg', accent: '#059669' },
  { name: 'MySQL', category: 'databases', categoryLabel: 'Database', badge: 'My', accent: '#0369A1' },
  { name: 'FastAPI', category: 'tools', categoryLabel: 'Framework', badge: 'FA', accent: '#0D9488' },
  { name: 'TensorFlow', category: 'ai-ml', categoryLabel: 'AI / ML', badge: 'TF', accent: '#EA580C' },
  { name: 'Scikit-learn', category: 'ai-ml', categoryLabel: 'AI / ML', badge: 'SK', accent: '#2563EB' },
  { name: 'NumPy', category: 'ai-ml', categoryLabel: 'AI / ML', badge: 'NP', accent: '#1D4ED8' },
  { name: 'Pandas', category: 'ai-ml', categoryLabel: 'AI / ML', badge: 'Pd', accent: '#334155' },
  { name: 'ONNX', category: 'ai-ml', categoryLabel: 'AI / ML', badge: 'OX', accent: '#0F172A' },
  { name: 'Git', category: 'tools', categoryLabel: 'Tool', badge: 'Gt', accent: '#DC2626' },
  { name: 'GitHub', category: 'tools', categoryLabel: 'Tool', badge: 'GH', accent: '#0F172A' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages for problem-solving and application development.',
    icon: 'code',
    filterKey: 'languages',
    skills: ['Java', 'Python', 'C', 'JavaScript', 'SQL'],
  },
  {
    id: 'core-cs',
    title: 'Core Computer Science',
    subtitle: 'Foundational concepts supporting reliable software design.',
    icon: 'cpu',
    filterKey: 'languages',
    skills: [
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'Database Management Systems',
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI / Machine Learning',
    subtitle: 'Model training, computer vision, and deployment workflows.',
    icon: 'brain',
    filterKey: 'ai-ml',
    skills: [
      'Machine Learning',
      'Deep Learning',
      'Convolutional Neural Networks',
      'Random Forest',
      'Scikit-learn',
      'TensorFlow',
      'NumPy',
      'Pandas',
      'ONNX',
    ],
  },
  {
    id: 'web',
    title: 'Web Development',
    subtitle: 'Frontend interfaces, backend APIs, and full-stack architecture.',
    icon: 'globe',
    filterKey: 'web',
    skills: [
      'HTML',
      'CSS',
      'React.js',
      'Node.js',
      'Express.js',
      'REST APIs',
      'MERN Stack',
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational and document data modeling and querying.',
    icon: 'database',
    filterKey: 'databases',
    skills: ['MySQL', 'MongoDB'],
  },
  {
    id: 'tools',
    title: 'Tools and Frameworks',
    subtitle: 'API serving, version control, and ML experimentation tools.',
    icon: 'wrench',
    filterKey: 'tools',
    skills: [
      'FastAPI',
      'Git',
      'GitHub',
      'Jupyter Notebook',
      'Google Colab',
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'agrosense-ai',
    index: '01',
    title: 'AgroSense AI',
    category: 'AI / ML · IoT · Smart Agriculture',
    summary:
      'Developed an IoT-enabled smart agriculture system with an ESP32 sensor network and web dashboard for monitoring soil conditions and crop health.',
    problem:
      'Monitoring crop health and soil conditions manually makes early detection of turmeric leaf diseases and timely soil assessment difficult and inconsistent.',
    approach:
      'Combined an ESP32 sensor network with FastAPI REST APIs, a four-class CNN deployed via ONNX for turmeric leaf disease detection, and a Random Forest model for soil condition prediction inside a unified web dashboard.',
    contributions: [
      'Developed a turmeric leaf disease detection system using a four-class Convolutional Neural Network.',
      'Deployed the trained CNN model using ONNX.',
      'Achieved 93.28% accuracy in leaf disease detection.',
      'Integrated a Random Forest soil condition prediction model trained on 1,200 samples.',
      'Connected machine learning inference through FastAPI REST APIs.',
      'Built a unified approach for monitoring crop and soil conditions.',
    ],
    techStack: [
      'Python',
      'FastAPI',
      'CNN',
      'ONNX',
      'Random Forest',
      'ESP32',
      'IoT',
    ],
    metrics: [
      { value: '93.28%', label: 'Leaf Disease Detection Accuracy' },
      { value: '1,200', label: 'Soil Training Samples' },
      { value: '4', label: 'Leaf Classification Categories' },
    ],
    pipelineSteps: [
      { label: 'ESP32 Network', detail: 'Soil & field telemetry' },
      { label: 'FastAPI Layer', detail: 'REST inference APIs' },
      { label: 'ML Models', detail: 'ONNX CNN · Random Forest' },
      { label: 'Web Dashboard', detail: 'Unified crop monitoring' },
    ],
    featured: true,
  },
  {
    id: 'adaptiq',
    index: '02',
    title: 'AdaptIQ',
    category: 'Machine Learning · Data Monitoring',
    summary:
      'Developed a data drift monitoring system that tracks incoming data distributions and monitors model performance.',
    problem:
      'Machine learning models lose reliability over time when real-world input distributions shift away from training data without clear visibility.',
    approach:
      'Designed a structured monitoring workflow focused on model reliability—observing shifts in incoming data distributions, tracking ongoing model performance, and surfacing actionable guidance.',
    contributions: [
      'Tracks changes in incoming data distributions.',
      'Monitors machine learning model performance.',
      'Provides recommendations for monitoring, investigation, or model retraining.',
    ],
    techStack: ['Machine Learning', 'Web Development', 'Data Monitoring'],
  },
  {
    id: 'placement-feedback-portal',
    index: '03',
    title: 'Placement Drive Feedback Management Portal',
    category: 'Full-Stack Development · MERN Stack',
    summary:
      'Developed a centralized full-stack placement feedback management portal with dedicated student and administrator workflows.',
    problem:
      'Collecting and organizing placement drive feedback across scattered channels makes structured review difficult for both students and administrators in a college environment.',
    approach:
      'Built a centralized MERN stack portal separating student feedback submission flows from administrator review workflows for clean, organized feedback management.',
    contributions: [
      'Implemented student feedback submission workflows.',
      'Created centralized feedback organization.',
      'Developed administrator workflows to review placement feedback.',
      'Built the application using the MERN stack.',
    ],
    techStack: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    recognition: '1st Prize · Hackavate',
  },
  {
    id: 'rework-ledger',
    index: '04',
    title: 'ReworkLedger',
    category: 'Web Development · Database Applications',
    summary:
      'Developed a digital ledger application designed to organize and manage rework records.',
    problem:
      'Tracking rework records manually or without structured storage makes record retrieval, organization, and ongoing management error-prone.',
    approach:
      'Created a database-backed digital ledger with a centralized record-management workflow emphasizing structured data organization.',
    contributions: [
      'Organized rework-related records digitally.',
      'Developed a centralized record-management workflow.',
      'Focused on structured data management.',
    ],
    techStack: ['Web Development', 'Database'],
    recognition: '1st Prize · Madathon',
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'hackavate',
    title: 'Hackathon First Prize',
    rank: 'First Prize',
    event: 'Hackavate',
    project: 'Placement Drive Feedback Management Portal',
    summary:
      'Awarded First Prize for developing a centralized full-stack MERN portal supporting student feedback submission and administrator review workflows.',
  },
  {
    id: 'madathon',
    title: 'Hackathon First Prize',
    rank: 'First Prize',
    event: 'Madathon',
    project: 'ReworkLedger',
    summary:
      'Awarded First Prize for building a digital ledger application focused on organizing and managing rework records through structured workflows.',
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'aws-sa',
    title: 'AWS – Certified Solutions Architect',
    status: 'in-progress',
    note: 'Exam preparation in progress (not yet completed).',
    category: 'Cloud Architecture',
  },
  {
    id: 'infosys-python',
    title: 'Python Programming',
    issuer: 'Infosys',
    status: 'listed',
    category: 'Programming',
  },
  {
    id: 'infosys-js',
    title: 'JavaScript',
    issuer: 'Infosys',
    status: 'listed',
    category: 'Web Development',
  },
  {
    id: 'hcl-genai',
    title: 'Generative AI',
    issuer: 'HCL',
    status: 'listed',
    category: 'Artificial Intelligence',
  },
  {
    id: 'hcl-dl',
    title: 'Deep Learning',
    issuer: 'HCL',
    status: 'listed',
    category: 'Artificial Intelligence',
  },
  {
    id: 'hcl-c',
    title: 'Advanced C',
    status: 'listed',
    category: 'Programming',
  },
  {
    id: 'java-fundamentals',
    title: 'Java Programming Fundamentals',
    status: 'listed',
    category: 'Programming',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech',
    degree: 'B.Tech — Artificial Intelligence and Machine Learning',
    institution: 'Kongu Engineering College',
    duration: '2024–2028',
    score: '7.97',
    scoreLabel: 'CGPA',
    location: 'Perundurai, Tamil Nadu',
    current: true,
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Education',
    institution: 'Sri Ram Matric Hr. Sec. School',
    duration: '2023–2024',
    score: '87%',
    scoreLabel: 'Score',
  },
  {
    id: 'sslc',
    degree: 'SSLC',
    institution: 'Sri Ram Matric Hr. Sec. School',
    duration: '2021–2022',
    score: '77.6%',
    scoreLabel: 'Score',
  },
];

export const SOFT_SKILLS = [
  {
    title: 'Problem Solving',
    description: 'Breaking down complex requirements into clear, testable steps.',
  },
  {
    title: 'Team Collaboration',
    description: 'Working effectively across hackathon and academic project teams.',
  },
  {
    title: 'Creativity',
    description: 'Approaching practical engineering challenges from fresh angles.',
  },
  {
    title: 'Logical Thinking',
    description: 'Applying structured reasoning to algorithms and system workflows.',
  },
];

export const ACTIVITIES = [
  {
    title: 'Competitive Programming',
    tag: 'Practice',
  },
  {
    title: 'Hackatronics Hackathon',
    tag: 'Hackathon',
  },
  {
    title: 'Exodia Hackathon',
    tag: 'Hackathon',
  },
  {
    title: 'NSS Community Service',
    tag: 'Community',
  },
];
