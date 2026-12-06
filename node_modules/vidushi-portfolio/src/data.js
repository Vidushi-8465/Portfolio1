// ALL EDITABLE CONTENT LIVES HERE. Change text, links and projects without touching components.

export const profile = {
  name: 'Vidushi Bhardwaj',
  location: 'Computer Engineering · FCRIT · Navi Mumbai, India',
  headline: ['I', 'build', 'AI', 'systems', 'that', '*actually*', 'ship.'], // *word* = serif accent
  lead: 'AI-enabled GIS, geospatial search, DevSecOps, and machine-learning applications—built end to end.',
  status: 'Graduating June 2027',
  about:
    "I'm a Computer Engineering student at FCRIT with hands-on experience building AI-enabled GIS services, secure CI/CD infrastructure, geospatial search, and ML-backed applications.",
  aboutMuted: 'I work across Python, PostGIS, Elasticsearch, cloud infrastructure, and React Native.',
  email: 'vidushibhardwaj.217051@gmail.com',
  phone: '+91 9004114709',
  resume: 'resume.pdf', // put the file in /public
  photo: 'images/updated.jpeg', // put the file in /public/images
};

export const socials = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/vidushi-bhardwaj05' },
  { label: 'GitHub', url: 'https://github.com/Vidushi-8465' },
  { label: 'LeetCode', url: 'https://leetcode.com/vidushi_8465' },
];

export const marquee = ['FastMCP', 'PostGIS', 'Geospatial Search', 'Machine Learning', 'DevSecOps', 'React Native'];

export const stats = [
  { value: '8.52', label: 'CGPA' },
  { value: '20+', label: 'MCP tools built' },
  { value: '70%', label: 'less manual provisioning' },
  { value: 'Top 5', label: 'of 546 SAMVED teams' },
];

export const skills = [
  { tag: 'Core', title: 'Backend & data', items: ['Python', 'SQL', 'FastAPI', 'PostgreSQL', 'PostGIS', 'Elasticsearch', 'Docker', 'Git'] },
  { tag: 'AI / ML', title: 'Machine learning', items: ['LangChain', 'RAG', 'LLMs', 'MCP', 'Sentence-BERT', 'Scikit-learn', 'XGBoost', 'Pandas', 'NumPy'] },
  { tag: 'DevOps', title: 'Infrastructure & delivery', items: ['Jenkins', 'SonarQube', 'Nexus', 'Gitea', 'Proxmox VE', 'Nginx', 'IIS', 'CI/CD'] },
  { tag: 'Web / Mobile', title: 'Application development', items: ['JavaScript', 'React', 'React Native', 'Expo', 'Flask'] },
  { tag: 'Familiar', title: 'Additional tools', items: ['Java', 'C++', 'Firebase', 'FAISS', 'OpenCV'] },
];

export const experience = [
  {
    role: 'Software Development Intern',
    company: 'Jio Platforms Ltd. · Mumbai',
    dates: 'June 2026 — July 2026',
    project: 'MCP Server for Network Engineering & GIS Data',
    technologies: ['Python', 'FastMCP', 'PostgreSQL / PostGIS', 'IIS'],
    highlights: [
      'Built a FastMCP server with 20+ tools, letting AI agents query network and GIS data through controlled business logic instead of direct database access.',
      'Wrote PostGIS distance, proximity, and cross-table search queries over large India and US geospatial datasets.',
      'Deployed the service on Windows Server behind an IIS reverse proxy with TLS, managed by NSSM.',
    ],
  },
  {
    role: 'Research Project Intern',
    company: 'IISER Mohali · in collaboration with Suraj Informatics',
    dates: 'June 2025 — April 2026',
    project: 'Secure DevSecOps Storage System',
    technologies: ['Proxmox VE', 'Gitea', 'Jenkins', 'Nexus', 'SonarQube', 'Docker'],
    highlights: [
      'Built a four-node private cloud on Proxmox VE with a three-tier Gitea, Jenkins, and Nexus CI/CD pipeline, cutting manual provisioning time by 70%.',
      'Added SonarQube quality gates, security scanning, and a VPN gateway to isolate development and production.',
      'Configured GlusterFS replication and PostgreSQL to improve storage availability.',
    ],
  },
];

export const projects = [
  {
    title: 'Jio Network Engineering & GIS MCP Server',
    short: 'AI-accessible network and geospatial tools for controlled GIS data querying.',
    tags: ['Python', 'FastMCP', 'PostGIS', 'IIS', 'NSSM'],
    built: 'Built a FastMCP server with 20+ tools that let AI agents access network engineering and GIS data through controlled business logic instead of direct database access. Implemented PostgreSQL/PostGIS distance, proximity, cross-table search, and geospatial workflows over large India and US datasets, then deployed the service on Windows Server behind an IIS reverse proxy with TLS.',
    links: [
      { label: 'GitHub', url: 'https://github.com/Vidushi-8465/MCP-SERVER' },
    ],
  },
  {
    title: 'IISER Mohali Secure DevSecOps Storage System',
    short: 'Private-cloud CI/CD and secure storage infrastructure for research workflows.',
    tags: ['Proxmox VE', 'Gitea', 'Jenkins', 'Nexus', 'SonarQube', 'Docker'],
    built: 'Built a four-node private cloud on Proxmox VE with Gitea, Jenkins, and Nexus as a three-tier CI/CD pipeline, reducing manual provisioning time by 70%. Added SonarQube quality gates and security scanning, isolated environments behind a VPN gateway, and configured GlusterFS replication and PostgreSQL for storage availability.',
    links: [
      { label: 'GitHub', url: 'https://github.com/Vidushi-8465/DevSecOps' },
    ],
  },
  {
    title: 'Indian Address Geocoding & Search Engine',
    short: 'Config-driven ETL and confidence-ranked search for Indian address datasets.',
    tags: ['Python', 'Elasticsearch', 'FastAPI', 'XGBoost'],
    built: 'Built an end-to-end ingestion, preprocessing, indexing, search, and ranking pipeline that standardizes Indian address CSVs into a quality-scored schema. Added config-driven ETL with fuzzy column aliases and automatic header detection, query understanding with 15+ Elasticsearch search strategies, and confidence-ranked matching using BM25 and entity-fit scoring (with optional XGBoost). Exposed it through FastAPI and a CLI, with pytest coverage.',
    links: [
      { label: 'GitHub', url: 'https://github.com/Vidushi-8465/Indian_Add_parser' },
    ],
  },
  {
    title: 'Prior Art Searching & Report Generation System',
    short: 'Automated patent novelty scoring and reporting for prior-art searches.',
    tags: ['Python', 'Sentence-BERT', 'TF-IDF', 'Matplotlib'],
    built: 'Automated patent novelty scoring with Sentence-BERT and cosine similarity, replacing manual keyword-based prior-art search. Built a seven-module Python pipeline for PDF extraction, TF-IDF keyword generation, summarization, and ranking, with similarity matrices and Matplotlib/Seaborn dashboards.',
    links: [
      { label: 'GitHub', url: 'https://github.com/Vidushi-8465/Prior-Art' },
    ],
  },
  {
    title: 'SMC LiveMonitor — Real-Time IoT Safety Monitoring',
    short: 'IoT and ML safety monitoring for 200+ municipal sewer workers.',
    tags: ['React Native', 'Expo', 'IoT', 'Machine Learning', 'Python'],
    built: 'Built a LoRa wearable data stream and React Native app for methane, CO, H2S, heart rate, and fall detection for 200+ sewer workers. Added an ML gas-risk predictor, three-tier alert escalation, and the SAMVED AI safety advisor for live briefings. Also built a dashboard using models trained on years of historical data to predict sewer lines most likely to flood next.',
    links: [
      { label: 'GitHub', url: 'https://github.com/Vidushi-8465/SMC-Livemonitor-IOTians-' },
    ],
  },
];

export const education = [
  { years: 'September 2023 — June 2027', title: 'Bachelor of Engineering in Computer Engineering', text: 'Fr. C. Rodrigues Institute of Technology (FCRIT) · Navi Mumbai · CGPA 8.52' },
];

export const credentials = [
  { type: 'Certification', title: 'OCI 2025 Generative AI Professional', issuer: 'Oracle Cloud Infrastructure' },
  { type: 'Certification', title: 'Fundamentals of Machine Learning', issuer: 'NVIDIA' },
  { type: 'Achievement', title: 'Top 5 of 546 teams · INR 50,000 consolation prize', issuer: 'SAMVED Hackathon · Solapur Municipal Corporation · 2026' },
];
