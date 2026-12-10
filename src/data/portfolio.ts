export interface ExperienceItem {
  tag: string;
  company: string;
  period: string;
  role: string;
  current?: boolean;
  summary: string;
  highlightPhrase?: string;
  bullets: string[];
  chips: string[];
}

export interface ProjectItem {
  index: string;
  title: string;
  tag: string;
  description: string;
  stack: string[];
  repoUrl: string;
  repoLabel: string;
}

export interface StackEntry {
  key: string;
  category: string;
  tier: 'hands-on' | 'learning' | 'foundation';
  items: string[];
}

export interface StackCardItem {
  kicker: string;
  title: string;
  description: string;
  keys: string[];
}

export interface CertificationItem {
  issuer: string;
  name: string;
  domain: string;
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  years: string;
}

export const PROFILE = {
  fullName: 'Sai Abbhiram Valupadasu',
  firstName: 'SAI ABBHIRAM',
  lastName: 'VALUPADASU',
  initials: 'SA',
  uid: 'saiabbhiram',
  role: 'DevOps & Cloud Engineer',
  brandRole: 'DevOps & Cloud',
  region: 'ap-south-1 / Hyderabad',
  location: 'Hyderabad, Telangana, India',
  shortLocation: 'Hyderabad, India',
  coordinates: {
    label: '17.3850° N · 78.4867° E',
    lat: 17.385,
    lon: 78.4867,
    mapsUrl: 'https://www.google.com/maps?q=Hyderabad,Telangana,India',
  },
  timezone: 'IST · UTC+05:30',
  availability: 'Open to Entry-Level DevOps / Cloud Engineer opportunities.',
  shortStatus: 'open to work',
  tagline: 'Automating infrastructure. Streamlining deployments. Building reliable cloud systems.',
  headline: 'Building reliable infrastructure. Automating deployments. Simplifying operations.',
  heroIntro:
    "I'm an aspiring DevOps and Cloud Engineer passionate about cloud infrastructure, CI/CD automation, containerization, and infrastructure as code — building scalable deployment workflows that make software delivery faster, reliable, and repeatable.",
  website: 'https://saiabbhiram.github.io/portfolio',
  email: 'saiabbhiram@gmail.com',
  github: 'https://github.com/saiabbhiram',
  linkedin: 'https://www.linkedin.com/in/sai-abbhiram-valupadasu-5ba262443/',
  photo: '/portfolio/images/profile.png',
} as const;

export const MARQUEE_ITEMS: string[] = [
  'AWS',
  'EC2 · S3 · IAM · VPC · Lambda · RDS',
  'Linux',
  'Ubuntu',
  'Linux Mint',
  'Jenkins',
  'GitHub Webhooks',
  'Git & GitHub',
  'Docker',
  'Kubernetes',
  'Helm',
  'Terraform',
  'Ansible',
  'Nginx',
  'Prometheus',
  'Grafana',
  'Maven',
  'npm',
  'Python',
  'Java',
  'Bash',
  'TCP/IP · DNS · DHCP',
  'Active Directory',
  'MySQL',
  'React',
];

export const PRINCIPLES = [
  {
    num: '01',
    title: 'Automate pipelines',
    description:
      'Hands-on CI/CD with Jenkins, GitHub Webhooks, and Nginx so builds and deployments are repeatable.',
  },
  {
    num: '02',
    title: 'Containerize & provision',
    description:
      'Packaging services with Docker on AWS EC2 while advancing in Kubernetes, Helm, Terraform, and Ansible.',
  },
  {
    num: '03',
    title: 'Operate & observe',
    description:
      'Strong Linux fundamentals paired with Prometheus and Grafana monitoring for reliable cloud systems.',
  },
] as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    tag: 'release/training — HEAD',
    company: '10000 Coders',
    period: 'Multi-Cloud DevOps Program · Present',
    role: 'Multi-Cloud DevOps Trainee',
    current: true,
    summary:
      'Strengthening practical engineering skills across cloud infrastructure, Linux administration, CI/CD automation, container orchestration, and Infrastructure as Code.',
    highlightPhrase: 'practical DevOps & Multi-Cloud engineering',
    bullets: [
      'Hands-on projects: Jenkins CI/CD pipelines, GitHub Webhooks, Docker containers, AWS EC2/S3/IAM, Linux, and Nginx.',
      'Currently learning & practicing: Kubernetes, Helm, Terraform, Ansible, Prometheus, and Grafana.',
    ],
    chips: ['AWS', 'Linux', 'Jenkins', 'Docker', 'Kubernetes', 'Terraform', 'Ansible'],
  },
  {
    tag: 'release/projects',
    company: 'Hands-On DevOps & Cloud',
    period: '2025 → present · Independent Lab',
    role: 'DevOps & Cloud Engineer (Projects)',
    current: true,
    summary:
      'Built real-world deployment pipelines, containerized backend & frontend workloads, configured reverse proxies on Linux servers, and troubleshot cloud infrastructure challenges.',
    highlightPhrase: 'real-world CI/CD & cloud deployments',
    bullets: [
      'Automated React, Spring Boot, and Django builds, linting, testing, and deployments via Jenkins.',
      'Configured AWS EC2 instances, Nginx virtual hosts, Dockerized Node.js/MySQL services, and Linux server setups.',
    ],
    chips: ['Jenkins', 'GitHub Webhooks', 'AWS EC2', 'Docker', 'Nginx', 'Maven', 'Bash'],
  },
  {
    tag: 'release/operations',
    company: 'Writer Corporation',
    period: 'Client: Axis Bank · Auto Loan Department',
    role: 'Data Operations Associate',
    current: false,
    summary:
      'Worked with Excel and internal CRM systems for high-volume data operations, processing and maintaining customer and loan-related records with strict operational accuracy.',
    highlightPhrase: '98%+ operational data accuracy',
    bullets: [
      'Processed and maintained customer and automobile loan records across Excel and internal CRM systems.',
      'Focused on data accuracy, validation, and operational efficiency, consistently maintaining over 98% accuracy.',
    ],
    chips: ['Data Operations', '98%+ Accuracy', 'Excel', 'Internal CRM', 'Axis Bank Process'],
  },
];

export const IMPACT_STATS = [
  { value: '6', suffix: '+', label: 'DevOps, cloud & AI projects shipped' },
  { value: '7', suffix: '', label: 'Cloud, Linux & security certifications' },
  { value: '98', suffix: '%+', label: 'Operational data accuracy maintained' },
  { value: '12', suffix: '', label: 'Core infrastructure & DevOps domains' },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    index: '01',
    title: 'EduPulse – React CI/CD Pipeline Automation',
    tag: 'CI/CD · Web Delivery',
    description:
      'Automated React application build and deployment pipeline using Jenkins, GitHub, Linux, and Nginx.',
    stack: ['Jenkins', 'GitHub', 'Node.js', 'Nginx'],
    repoUrl: 'https://github.com/saiabbhiram/edupulse',
    repoLabel: 'GitHub repo',
  },
  {
    index: '02',
    title: 'Railway Ticket Reservation – CI/CD',
    tag: 'AWS · Automation',
    description:
      'Implemented Jenkins CI/CD automation for a React application deployed onto AWS EC2 with Nginx.',
    stack: ['AWS', 'Jenkins', 'React', 'Linux', 'Nginx'],
    repoUrl: 'https://github.com/saiabbhiram/railway-ticket-reservation-system',
    repoLabel: 'GitHub repo',
  },
  {
    index: '03',
    title: 'Spring Boot CI/CD Demo',
    tag: 'Containers · Java',
    description:
      'Containerized a Spring Boot application and implemented automated build and deployment workflows.',
    stack: ['Java', 'Maven', 'Docker', 'Jenkins'],
    repoUrl: 'https://github.com/saiabbhiram/springboot-demo',
    repoLabel: 'GitHub repo',
  },
  {
    index: '04',
    title: 'Django CI/CD Demo',
    tag: 'Python · Pipeline',
    description:
      'Automated Python application validation, dependency setup, linting, and database migrations through Jenkins.',
    stack: ['Python', 'Django', 'Jenkins', 'Linux'],
    repoUrl: 'https://github.com/saiabbhiram/django-CI-CD-demo',
    repoLabel: 'GitHub repo',
  },
  {
    index: '05',
    title: 'CineBook – Movie Ticket Booking',
    tag: 'Docker · Full-Stack',
    description:
      'Full-stack movie ticket booking application backed by a MySQL database and Docker-based deployment work.',
    stack: ['Node.js', 'MySQL', 'Docker', 'AWS'],
    repoUrl: 'https://github.com/saiabbhiram/movie-ticket-booking-app',
    repoLabel: 'GitHub repo',
  },
  {
    index: '06',
    title: 'LibraMindAI – Semantic Book Search',
    tag: 'AI · Vector Search',
    description:
      'Built a semantic book search system powered by local Ollama embeddings and ChromaDB vector storage.',
    stack: ['Python', 'Ollama', 'ChromaDB', 'Embeddings'],
    repoUrl: 'https://github.com/saiabbhiram',
    repoLabel: 'GitHub profile',
  },
];

export const STACK_YAML: StackEntry[] = [
  { key: 'cloud', category: 'Cloud', tier: 'hands-on', items: ['aws', 'ec2', 's3', 'iam', 'vpc', 'lambda', 'rds'] },
  { key: 'os', category: 'Operating Systems', tier: 'hands-on', items: ['linux', 'ubuntu', 'linux-mint'] },
  { key: 'cicd', category: 'CI/CD', tier: 'hands-on', items: ['jenkins', 'github', 'git', 'github-webhooks'] },
  { key: 'containers', category: 'Containers', tier: 'learning', items: ['docker', 'kubernetes', 'helm'] },
  { key: 'iac', category: 'Infrastructure as Code', tier: 'learning', items: ['terraform', 'ansible'] },
  { key: 'web_servers', category: 'Web Servers', tier: 'hands-on', items: ['nginx'] },
  { key: 'monitoring', category: 'Monitoring', tier: 'learning', items: ['prometheus', 'grafana'] },
  { key: 'build_tools', category: 'Build Tools', tier: 'hands-on', items: ['maven', 'npm'] },
  { key: 'programming', category: 'Programming', tier: 'foundation', items: ['python', 'java', 'bash'] },
  { key: 'networking', category: 'Networking', tier: 'foundation', items: ['tcp-ip', 'dns', 'dhcp', 'active-directory'] },
  { key: 'databases', category: 'Databases', tier: 'hands-on', items: ['mysql'] },
  { key: 'development', category: 'Development', tier: 'foundation', items: ['html', 'css', 'javascript', 'react'] },
];

export const STACK_CARDS: StackCardItem[] = [
  {
    kicker: 'hands-on · projects',
    title: 'Cloud, CI/CD & Linux',
    description: 'AWS (EC2, S3, IAM, VPC, Lambda, RDS), Jenkins, GitHub Webhooks, Docker, Linux, Nginx, MySQL',
    keys: ['cloud', 'os', 'cicd', 'web_servers', 'databases'],
  },
  {
    kicker: 'learning · multi-cloud lab',
    title: 'Orchestration, IaC & Monitoring',
    description: 'Kubernetes, Helm, Terraform, Ansible, Prometheus, Grafana',
    keys: ['containers', 'iac', 'monitoring'],
  },
  {
    kicker: 'build · scripting · net',
    title: 'Build, Code & Networking',
    description: 'Maven, npm, Python, Java, Bash, TCP/IP, DNS, DHCP, Active Directory, React',
    keys: ['build_tools', 'programming', 'networking', 'development'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { issuer: 'AWS Academy', name: 'Cloud Foundations', domain: 'Cloud' },
  { issuer: 'AWS Academy', name: 'Machine Learning Foundations', domain: 'Cloud & ML' },
  { issuer: 'Cisco', name: 'Networking Essentials', domain: 'Networking' },
  { issuer: 'Cisco · Python', name: 'PCAP – Programming Essentials in Python', domain: 'Programming' },
  { issuer: 'NDG', name: 'Linux Unhatched', domain: 'Linux' },
  { issuer: 'TryHackMe', name: 'Cyber Security 101', domain: 'Security' },
  { issuer: 'TryHackMe', name: 'Pre Security', domain: 'Security' },
];

export const INTERESTS: string[] = [
  'Cloud Infrastructure & AWS',
  'DevOps Automation',
  'CI/CD Pipeline Engineering',
  'Kubernetes & Container Orchestration',
  'Infrastructure as Code',
  'Linux System Administration',
  'Monitoring & Observability',
  'Cloud Security',
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Computer Science and Business Systems · 7.8 CGPA',
    institution: 'Vignana Bharathi Institute of Technology (VBIT)',
    years: '2021 → 2024',
  },
  {
    degree: 'Diploma',
    field: 'Automation & Robotics Engineering · 7.7 CGPA',
    institution: 'Central Institute of Tool Design (CITD), Balanagar',
    years: '2019 → 2021',
  },
  {
    degree: 'Additional Training',
    field: 'Multi-Cloud DevOps Program (AWS, Linux, CI/CD, Docker, K8s, Terraform)',
    institution: '10000 Coders',
    years: 'Post-Grad',
  },
  {
    degree: 'Schooling',
    field: 'Secondary School Education',
    institution: 'Greenwood High School, Warangal',
    years: '2017 → 2018',
  },
];
