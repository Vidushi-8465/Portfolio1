// ALL EDITABLE CONTENT LIVES HERE. Change text, links and projects without touching components.

export const profile = {
  name: 'Vidushi Bhardwaj',
  location: 'Computer Engineering · FCRIT · Navi Mumbai, India',
  headline: ['Vidushi', 'Bhardwaj'],
  lead: "I'm a Computer Engineering student who builds LLM-powered apps from first prototype to production. My work spans RAG pipelines, agentic workflows, and the CI/CD that keeps them reliable.",
  status: 'Graduating June 2027',
  about:
    "I'm a Computer Engineering student who enjoys turning tricky technical problems into tools people can actually use. So far, that has meant building GIS services, search systems, and safer ways to ship software.",
  aboutMuted: 'Most days, you’ll find me working with Python, PostGIS, Elasticsearch, or React Native.',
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
  { value: '20+', label: 'tools for network and GIS data' },
  { value: '70%', label: 'less time spent on manual setup' },
  { value: 'Top 5', label: 'at SAMVED, among 546 teams' },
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
      'Built 20+ FastMCP tools so AI agents could look up network and GIS data without connecting directly to the database.',
      'Wrote PostGIS queries for distance, nearby locations, and searches across large datasets in India and the US.',
      'Deployed the service on Windows Server, with IIS handling the secure connection and NSSM keeping it running.',
    ],
  },
  {
    role: 'Research Project Intern',
    company: 'IISER Mohali · in collaboration with Suraj Informatics',
    dates: 'June 2025 — April 2026',
    project: 'Secure DevSecOps Storage System',
    technologies: ['Proxmox VE', 'Gitea', 'Jenkins', 'Nexus', 'SonarQube', 'Docker'],
    highlights: [
      'Set up a four-node Proxmox private cloud and connected Gitea, Jenkins, and Nexus into a CI/CD pipeline, reducing manual setup time by 70%.',
      'Added SonarQube checks and security scanning, and used a VPN gateway to keep development and production separate.',
      'Configured GlusterFS replication and PostgreSQL to make project storage more resilient.',
    ],
  },
];

export const projects = [
  {
    title: 'Jio Network Engineering & GIS MCP Server',
    short: 'A set of tools for exploring network and map data without giving an AI direct database access.',
    tags: ['Python', 'FastMCP', 'PostGIS', 'IIS', 'NSSM'],
    built: 'I built more than 20 FastMCP tools for common network and GIS lookups, including nearby-location and cross-table searches over large India and US datasets. The tools sit between AI agents and the database, so queries go through defined business logic. I also deployed the service on Windows Server behind IIS with TLS.',
    links: [
      { label: 'GitHub', url: 'https://github.com/Vidushi-8465/MCP-SERVER' },
    ],
  },
  {
    title: 'IISER Mohali Secure DevSecOps Storage System',
    short: 'A private cloud and build pipeline that made research projects easier to deploy and maintain.',
    tags: ['Proxmox VE', 'Gitea', 'Jenkins', 'Nexus', 'SonarQube', 'Docker'],
    built: 'I set up a four-node Proxmox cloud and brought Gitea, Jenkins, and Nexus together into a CI/CD pipeline. That cut manual provisioning time by 70%. I also added SonarQube checks, security scanning, a VPN gateway to separate environments, and replicated storage with GlusterFS.',
    links: [
      { label: 'GitHub', url: 'https://github.com/Vidushi-8465/DevSecOps' },
    ],
  },
  {
    title: 'Indian Address Geocoding & Search Engine',
    short: 'A search pipeline that cleans up Indian address data and ranks likely matches.',
    tags: ['Python', 'Elasticsearch', 'FastAPI', 'XGBoost'],
    built: 'I made a pipeline that takes address CSVs from messy headers through to searchable, standardized records. It handles different column names, tries more than 15 Elasticsearch search strategies, and ranks matches using BM25 and entity-fit scores, with optional XGBoost. You can use it through a FastAPI service or the command line.',
    links: [
      { label: 'GitHub', url: 'https://github.com/Vidushi-8465/Indian_Add_parser' },
    ],
  },
  {
    title: 'Prior Art Searching & Report Generation System',
    short: 'A tool for comparing patent documents and making prior-art research less manual.',
    tags: ['Python', 'Sentence-BERT', 'TF-IDF', 'Matplotlib'],
    built: 'I built a seven-part Python workflow to extract text from patent PDFs, find useful keywords, create summaries, and rank related documents. Sentence-BERT and cosine similarity help compare the patents, while charts make the results easier to scan.',
    links: [
      { label: 'GitHub', url: 'https://github.com/Vidushi-8465/Prior-Art' },
    ],
  },
  {
    title: 'SMC LiveMonitor — Real-Time IoT Safety Monitoring',
    short: 'A wearable and mobile app that helps monitor safety risks for municipal sewer workers.',
    tags: ['React Native', 'Expo', 'IoT', 'Machine Learning', 'Python'],
    built: 'I worked on the wearable data flow and React Native app, which track methane, CO, H2S, heart rate, and falls for more than 200 workers. The project also includes a gas-risk predictor, escalating alerts, and a dashboard that uses historical data to flag sewer lines at risk of flooding.',
    links: [
      { label: 'GitHub', url: 'https://github.com/Vidushi-8465/SMC-Livemonitor-IOTians-' },
    ],
  },
];

export const education = [
  { years: 'September 2023 — June 2027', title: 'Bachelor of Engineering in Computer Engineering', text: 'Fr. C. Rodrigues Institute of Technology (FCRIT) · Navi Mumbai · CGPA: 8.52' },
];

export const credentials = [
  { type: 'Certification', title: 'OCI 2025 Generative AI Professional', issuer: 'Oracle Cloud Infrastructure' },
  { type: 'Certification', title: 'Fundamentals of Machine Learning', issuer: 'NVIDIA' },
  { type: 'Achievement', title: 'Top 5 out of 546 teams', issuer: 'SAMVED Hackathon · Solapur Municipal Corporation · 2026 · INR 50,000 consolation prize' },
];
