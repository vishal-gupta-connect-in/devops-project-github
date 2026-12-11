import React, { useState, useEffect, useRef } from 'react';
import '../stylesheets/header.css';
import {Home,Layers,Cloud,Infinity as InfinityIcon,Users,Info,Search,ChevronDown,Menu,X,Terminal,Copy,Check,Sun,Moon,User,Settings,LogOut,FolderGit2,} from 'lucide-react';

/* ── Custom Multi-Color Brand SVGs ───────────────────────────────────────── */
function ReactAtomLogo({ className = 'w-9 h-9' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className}>
      <circle cx="32" cy="32" r="5" fill="#38bdf8" />
      <ellipse cx="32" cy="32" rx="25" ry="10" stroke="#38bdf8" strokeWidth="2.8" />
      <ellipse
        cx="32"
        cy="32"
        rx="25"
        ry="10"
        stroke="#60a5fa"
        strokeWidth="2.8"
        transform="rotate(60 32 32)"
      />
      <ellipse
        cx="32"
        cy="32"
        rx="25"
        ry="10"
        stroke="#a855f7"
        strokeWidth="2.8"
        transform="rotate(120 32 32)"
      />
    </svg>
  );
}

function TechIcon({ id }) {
  switch (id) {
    case 'aws':
      return (
        <svg viewBox="0 0 40 28" className="w-7 h-5 shrink-0">
          <text x="4" y="16" fill="currentColor" fontSize="13" fontWeight="800" fontFamily="sans-serif">
            aws
          </text>
          <path d="M5 20.5Q20 27 34 20.5" stroke="#FF9900" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d="M31 18.5L35 20.5L32.5 24" stroke="#FF9900" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 36 26" className="w-6 h-5 shrink-0">
          <rect x="6" y="8" width="4.5" height="4" rx="0.6" fill="#0db7ed" />
          <rect x="11.5" y="8" width="4.5" height="4" rx="0.6" fill="#0db7ed" />
          <rect x="17" y="8" width="4.5" height="4" rx="0.6" fill="#0db7ed" />
          <rect x="11.5" y="3" width="4.5" height="4" rx="0.6" fill="#38bdf8" />
          <rect x="17" y="3" width="4.5" height="4" rx="0.6" fill="#38bdf8" />
          <path d="M2 14h24c1.5-2.5 4.2-2.5 5.5-1.5-1 3.8-4 8.5-12.5 8.5C9 21 3.5 18.5 2 14z" fill="#0db7ed" />
          <circle cx="22" cy="16.5" r="1" fill="#0f172a" />
        </svg>
      );
    case 'k8s':
      return (
        <svg viewBox="0 0 32 32" className="w-5 h-5 shrink-0">
          <polygon points="16,2 28,9 28,23 16,30 4,23 4,9" fill="#326CE5" />
          <circle cx="16" cy="16" r="5.5" stroke="#fff" strokeWidth="1.8" fill="none" />
          <path d="M16 7v4M16 21v4M8 12l3.5 2M20.5 18l3.5 2M8 20l3.5-2M20.5 14l3.5-2" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'ec2':
      return (
        <svg viewBox="0 0 32 32" className="w-5 h-5 shrink-0">
          <rect x="7" y="7" width="18" height="18" rx="3" fill="#ED7100" />
          <rect x="11" y="11" width="10" height="10" rx="1.5" fill="#FBBF24" />
          <path d="M12 3v4M20 3v4M12 25v4M20 25v4M3 12h4M3 20h4M25 12h4M25 20h4" stroke="#FB923C" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'eks':
      return (
        <svg viewBox="0 0 32 32" className="w-5 h-5 shrink-0">
          <polygon points="16,2 28,9 28,23 16,30 4,23 4,9" fill="#1D4ED8" stroke="#60A5FA" strokeWidth="1.5" />
          <text x="16" y="20.5" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800" fontFamily="sans-serif">
            K
          </text>
        </svg>
      );
    case 'ecs':
      return (
        <svg viewBox="0 0 32 32" className="w-5 h-5 shrink-0">
          <polygon points="16,2 28,9 28,23 16,30 4,23 4,9" fill="#EA580C" />
          <rect x="10.5" y="10.5" width="11" height="11" rx="2" stroke="#fff" strokeWidth="2" fill="none" />
          <circle cx="16" cy="16" r="2.2" fill="#FDE047" />
        </svg>
      );
    case 'ecr':
      return (
        <svg viewBox="0 0 32 32" className="w-5 h-5 shrink-0">
          <polygon points="16,3 28,9.5 16,16 4,9.5" fill="#FB923C" />
          <polygon points="4,9.5 16,16 16,29 4,22.5" fill="#EA580C" />
          <polygon points="28,9.5 16,16 16,29 28,22.5" fill="#C2410C" />
        </svg>
      );
    case 'jenkins':
      return (
        <svg viewBox="0 0 32 32" className="w-5 h-5 shrink-0">
          <circle cx="16" cy="16" r="13" fill="#D33833" />
          <circle cx="16" cy="13" r="5" fill="#FDE68A" />
          <path d="M9 25c1.5-4.5 12.5-4.5 14 0" fill="#1E293B" />
          <polygon points="13,20 19,20 16,23" fill="#EF4444" />
        </svg>
      );
    case 'github-actions':
      return (
        <svg viewBox="0 0 32 32" className="w-5 h-5 shrink-0">
          <circle cx="16" cy="16" r="13" fill="#2088FF" />
          <polygon points="13,10 23,16 13,22" fill="#fff" />
        </svg>
      );
    case 'cicd':
      return (
        <svg viewBox="0 0 32 32" className="w-5 h-5 shrink-0">
          <path d="M9 16a5 5 0 0 1 8.5-3.5l3 3a5 5 0 1 0 0 1" stroke="#10B981" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <circle cx="10.5" cy="16" r="4.5" stroke="#34D399" strokeWidth="2.4" fill="none" />
          <circle cx="21.5" cy="16" r="4.5" stroke="#38BDF8" strokeWidth="2.4" fill="none" />
        </svg>
      );
    case 'linux':
      return (
        <svg viewBox="0 0 32 32" className="w-5 h-5 shrink-0">
          <circle cx="16" cy="16" r="13" fill="#1E293B" stroke="#EAB308" strokeWidth="1.5" />
          <ellipse cx="16" cy="19" rx="6" ry="7" fill="#F8FAFC" />
          <circle cx="14" cy="11.5" r="1.4" fill="#fff" />
          <circle cx="18" cy="11.5" r="1.4" fill="#fff" />
          <polygon points="13.5,14 18.5,14 16,16.5" fill="#F59E0B" />
        </svg>
      );
    case 'networking':
      return (
        <svg viewBox="0 0 32 32" className="w-5 h-5 shrink-0">
          <circle cx="16" cy="16" r="12" stroke="#06B6D4" strokeWidth="2" fill="#083344" />
          <ellipse cx="16" cy="16" rx="5.5" ry="12" stroke="#22D3EE" strokeWidth="1.6" fill="none" />
          <line x1="4" y1="16" x2="28" y2="16" stroke="#22D3EE" strokeWidth="1.6" />
        </svg>
      );
    case 'terraform':
      return (
        <svg viewBox="0 0 32 32" className="w-5 h-5 shrink-0">
          <polygon points="11,4 19,8.5 19,17 11,12.5" fill="#7B42BC" />
          <polygon points="20.5,9.5 28.5,5 28.5,13.5 20.5,18" fill="#5C4EE5" />
          <polygon points="11,14.5 19,19 19,27.5 11,23" fill="#7B42BC" />
          <polygon points="2,9.5 10,14 10,22.5 2,18" fill="#A855F7" />
        </svg>
      );
    default:
      return null;
  }
}

/* ── Data Arrays ─────────────────────────────────────────────────────────── */

const TOPICS = [
  {
    id: 'aws',
    name: 'AWS',
    category: 'Cloud',
    badge: 'Cloud Platform',
    summary: 'On-demand global cloud infrastructure spanning compute, storage, IAM security, VPC networking, and observability.',
    concepts: ['IAM & Policies', 'VPC & Subnets', 'S3 Buckets', 'CloudWatch'],
    command: 'aws sts get-caller-identity --output table',
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'DevOps',
    badge: 'Containers',
    summary: 'Packages code and runtime dependencies into portable, isolated containers that run identically across environments.',
    concepts: ['Dockerfile', 'Multi-Stage Builds', 'Docker Compose', 'Volumes'],
    command: 'docker build -t reactdevops:v1 . && docker run -d -p 3000:3000 reactdevops:v1',
  },
  {
    id: 'k8s',
    name: 'Kubernetes (K8s)',
    category: 'DevOps',
    badge: 'Orchestrator',
    summary: 'Automates container scheduling, rolling updates, self-healing, service discovery, and horizontal scaling.',
    concepts: ['Pods & Deployments', 'Services & Ingress', 'Secrets', 'HPA'],
    command: 'kubectl get pods -A -o wide',
  },
  {
    id: 'ec2',
    name: 'EC2',
    category: 'Cloud',
    badge: 'AWS Compute',
    summary: 'Resizable virtual servers in the AWS cloud with customizable CPU, RAM, Security Groups, and Auto Scaling.',
    concepts: ['AMIs', 'Security Groups', 'Key Pairs', 'Auto Scaling'],
    command: 'aws ec2 describe-instances --query "Reservations[*].Instances[*].[InstanceId,State.Name]"',
  },
  {
    id: 'eks',
    name: 'EKS',
    category: 'Cloud',
    badge: 'Managed K8s',
    summary: 'AWS managed Kubernetes control plane with native VPC networking, IAM authentication, and Fargate support.',
    concepts: ['Control Plane', 'Node Groups', 'IRSA / OIDC', 'Cluster Autoscaler'],
    command: 'aws eks update-kubeconfig --region ap-south-1 --name prod-eks',
  },
  {
    id: 'ecs',
    name: 'ECS',
    category: 'Cloud',
    badge: 'Container Service',
    summary: 'AWS-native container orchestrator running Docker tasks on EC2 or serverless Fargate with ALB integration.',
    concepts: ['Task Definitions', 'Services', 'Fargate', 'Target Groups'],
    command: 'aws ecs list-services --cluster prod-ecs-cluster',
  },
  {
    id: 'ecr',
    name: 'ECR',
    category: 'Cloud',
    badge: 'Image Registry',
    summary: 'Private AWS container image registry with vulnerability scanning, encryption, and lifecycle retention rules.',
    concepts: ['OCI Images', 'Scan on Push', 'Lifecycle Rules', 'Private Repos'],
    command: 'aws ecr describe-repositories --output table',
  },
  {
    id: 'jenkins',
    name: 'Jenkins',
    category: 'DevOps',
    badge: 'CI Server',
    summary: 'Extensible open-source automation server running declarative Jenkinsfile pipelines for build, test, and deploy.',
    concepts: ['Jenkinsfile', 'Stages & Steps', 'Agents', 'Webhooks'],
    command: 'java -jar jenkins-cli.jar -s http://localhost:8080/ build deploy-pipeline -f',
  },
  {
    id: 'github-actions',
    name: 'GitHub Actions',
    category: 'DevOps',
    badge: 'Git-Native CI',
    summary: 'Event-driven YAML workflows inside your repository to test, containerize, and deploy on every push or PR.',
    concepts: ['Workflow YAML', 'Runners', 'Matrix Builds', 'Secrets'],
    command: 'gh workflow run deploy.yml --ref main',
  },
  {
    id: 'cicd',
    name: 'CI/CD',
    category: 'DevOps',
    badge: 'Automation',
    summary: 'Continuous Integration and Delivery pipelines that validate, package, and ship software safely with rapid rollbacks.',
    concepts: ['Unit & E2E Gates', 'Artifacts', 'Blue-Green', 'Canary Deploys'],
    command: 'git tag -a v2.0.0 -m "Release v2.0.0" && git push origin v2.0.0',
  },
  {
    id: 'linux',
    name: 'Linux',
    category: 'DevOps',
    badge: 'OS Core',
    summary: 'The backbone of cloud servers and containers—covering shell scripting, permissions, systemd, and diagnostics.',
    concepts: ['chmod & chown', 'systemd', 'Bash Scripts', 'journalctl'],
    command: 'systemctl status nginx && ss -tulpn',
  },
  {
    id: 'networking',
    name: 'Networking',
    category: 'Cloud',
    badge: 'Connectivity',
    summary: 'How traffic routes securely across the internet and VPCs using CIDR blocks, DNS, reverse proxies, and TLS.',
    concepts: ['TCP/IP & CIDR', 'DNS Records', 'Load Balancers', 'HTTPS / TLS'],
    command: 'dig +short example.com && curl -Iv https://example.com',
  },
  {
    id: 'terraform',
    name: 'Terraform',
    category: 'DevOps',
    badge: 'IaC',
    summary: 'Infrastructure as Code tool for provisioning, versioning, and managing cloud resources declaratively with HCL.',
    concepts: ['Providers', 'Remote State', 'Reusable Modules', 'Plan & Apply'],
    command: 'terraform init && terraform plan -out=tfplan && terraform apply tfplan',
  },
];

const PROJECTS = [
  { name: 'EKS Microservices Mesh', stack: 'AWS EKS • Docker • Terraform' },
  { name: 'Zero-Downtime CI/CD', stack: 'GitHub Actions • ECR • ECS' },
  { name: 'Linux VPC Hardening Lab', stack: 'Linux • EC2 • Networking' },
];

const TEAM_MEMBERS = [
  { name: 'Abdul', role: 'Header.jsx (Lead)' },
  { name: 'Adil & Anoop', role: 'Welcome1 & Welcome2' },
  { name: 'Nitish & Karan', role: 'Welcome3 & Welcome4' },
  { name: 'Rajeev & Arpit', role: 'Footer & Tasks' },
];

/* ── Main Header Component ───────────────────────────────────────────────── */

export default function Header({ isDark = true, setIsDark = () => {} }) {
  const [activeNav, setActiveNav] = useState('Home');
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [teamOpen, setTeamOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const navRef = useRef(null);
  const searchInputRef = useRef(null);

  const visibleTopics =
    activeNav === 'Cloud'
      ? TOPICS.filter((t) => t.category === 'Cloud')
      : activeNav === 'DevOps'
      ? TOPICS.filter((t) => t.category === 'DevOps')
      : TOPICS;

  const searchResults = TOPICS.filter((t) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      t.name.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      t.summary.toLowerCase().includes(q) ||
      t.concepts.some((c) => c.toLowerCase().includes(q)) ||
      t.command.toLowerCase().includes(q)
    );
  });

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setProjectsOpen(false);
        setTeamOpen(false);
        setProfileOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setProjectsOpen(false);
        setTeamOpen(false);
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const handleCopy = async (topic) => {
    try {
      await navigator.clipboard.writeText(topic.command);
      setCopiedId(topic.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  const navBtnClass = (name) => {
    const active = activeNav === name;
    if (active) {
      return 'cursor-pointer inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold text-white bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 shadow-[0_0_20px_rgba(147,51,234,0.6)] transition-all';
    }
    return `cursor-pointer inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
      isDark
        ? 'text-slate-200 hover:text-white hover:bg-white/10'
        : 'text-slate-700 hover:text-slate-950 hover:bg-slate-200/70'
    }`;
  };

  return (
    <header ref={navRef} className="relative z-50 w-full">
      {/* Top Neon Accent Line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-amber-400 via-cyan-400 to-purple-500" />

      {/* ── Row 1: Main Midnight-Purple Glass Navbar ────────────────────── */}
      <div
        className={`relative z-30 border-b backdrop-blur-xl transition-colors duration-300 ${
          isDark
            ? 'bg-gradient-to-r from-[#07091e]/95 via-[#120e36]/95 to-[#1a1040]/95 border-purple-500/20 text-white shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
            : 'bg-white/90 border-slate-200 text-slate-900 shadow-sm'
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1680px] items-center justify-between gap-2 px-3 py-3 sm:px-4">
          {/* Left: React Atom Logo + ReactDevOps Brand + Header.jsx Badge */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative flex items-center justify-center shrink-0">
              <div className="absolute inset-0 rounded-full bg-cyan-400/25 blur-md" />
              <ReactAtomLogo className="relative h-9 w-9 sm:h-10 sm:w-10" />
            </div>

           
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="header-brand-title truncate text-lg sm:text-xl font-extrabold tracking-tight">
                  <span>React</span>
                  <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                    DevOps
                  </span>
                </h1>
                {/* <span
                  className={`hidden md:inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold ${
                    isDark
                      ? 'bg-amber-500/10 border-amber-400/35 text-amber-300'
                      : 'bg-amber-50 border-amber-300 text-amber-700'
                  }`}
                >
                  Header.jsx
                </span> */}
              </div>
              <p className={`hidden sm:block truncate text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Cloud, Containers, CI/CD, Linux, Networking &amp; IaC
              </p>
            </div>
          </div>

          {/* Center: Navigation Links */}
          <nav className="hidden 2xl:flex items-center gap-1">
            <button onClick={() => setActiveNav('Home')} className={navBtnClass('Home')}>
              <Home className="h-4 w-4" />
              Home
            </button>

            {/* Projects Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setProjectsOpen((prev) => !prev);
                  setTeamOpen(false);
                  setProfileOpen(false);
                }}
                className={navBtnClass('Projects')}
              >
                <Layers className="h-4 w-4" />
                Projects
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${projectsOpen ? 'rotate-180' : ''}`} />
              </button>

              {projectsOpen && (
                <div
                  className={`absolute left-0 z-50 mt-2.5 w-72 rounded-2xl border p-2 shadow-2xl ${
                    isDark
                      ? 'bg-[#10102b] border-purple-500/25 text-slate-100'
                      : 'bg-white border-slate-200 text-slate-900'
                  }`}
                >
                  {PROJECTS.map((proj) => (
                    <button
                      key={proj.name}
                      onClick={() => {
                        setActiveNav('Projects');
                        setProjectsOpen(false);
                      }}
                      className={`cursor-pointer flex w-full items-start gap-2.5 rounded-xl p-2.5 text-left transition-colors ${
                        isDark ? 'hover:bg-white/10' : 'hover:bg-slate-100'
                      }`}
                    >
                      <FolderGit2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <div>
                        <p className="text-xs font-semibold">{proj.name}</p>
                        <p className="text-[11px] text-slate-400">{proj.stack}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button onClick={() => setActiveNav('Cloud')} className={navBtnClass('Cloud')}>
              <Cloud className="h-4 w-4" />
              Cloud
            </button>

            <button onClick={() => setActiveNav('DevOps')} className={navBtnClass('DevOps')}>
              <InfinityIcon className="h-4 w-4" />
              DevOps
            </button>

            {/* Team Popover */}
            <div className="relative">
              <button
                onClick={() => {
                  setTeamOpen((prev) => !prev);
                  setProjectsOpen(false);
                  setProfileOpen(false);
                }}
                className={navBtnClass('Team')}
              >
                <Users className="h-4 w-4" />
                Team
              </button>

              {teamOpen && (
                <div
                  className={`absolute left-0 z-50 mt-2.5 w-64 rounded-2xl border p-2.5 shadow-2xl ${
                    isDark
                      ? 'bg-[#10102b] border-purple-500/25 text-slate-100'
                      : 'bg-white border-slate-200 text-slate-900'
                  }`}
                >
                  <p className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-purple-400">
                    Component Contributors
                  </p>
                  {TEAM_MEMBERS.map((m) => (
                    <div
                      key={m.name}
                      className={`rounded-lg px-2 py-1.5 text-xs ${
                        isDark ? 'hover:bg-white/5' : 'hover:bg-slate-50'
                      }`}
                    >
                      <p className="font-semibold">{m.name}</p>
                      <p className="text-[11px] text-slate-400">{m.role}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button onClick={() => setActiveNav('About')} className={navBtnClass('About')}>
              <Info className="h-4 w-4" />
              About
            </button>
          </nav>

          {/* Right: CI/CD Badge, Cmd+K Search, Cosmic Theme Pill, Abdul Profile */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Live CI/CD Active Pill */}
            <div
              className={`hidden 2xl:flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs font-medium ${
                isDark
                  ? 'bg-emerald-500/10 border-emerald-400/30 text-emerald-300'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-700'
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              CI/CD Active
            </div>

            {/* Search Button (Cmd+K) */}
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Open command search"
              className={`cursor-pointer flex items-center gap-2 rounded-xl border px-2.5 py-1.5 text-xs transition-colors ${
                isDark
                  ? 'bg-white/5 border-white/15 text-slate-300 hover:bg-white/10 hover:text-white'
                  : 'bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <Search className="h-4 w-4" />
              <kbd
                className={`hidden sm:inline-block rounded px-1.5 py-0.5 font-mono text-[10px] ${
                  isDark ? 'bg-black/40 text-slate-300 border border-white/10' : 'bg-white text-slate-500 border border-slate-200'
                }`}
              >
                ⌘K
              </kbd>
            </button>

            {/* Cosmic Pill Dark / Light Toggle Switch */}
            <button
              onClick={() => setIsDark(!isDark)}
              aria-label="Toggle dark or light theme"
              className={`cursor-pointer relative flex h-8 w-14 items-center rounded-full border p-1 transition-all duration-300 ${
                isDark
                  ? 'bg-gradient-to-r from-indigo-950 via-purple-900 to-violet-800 border-purple-400/40 shadow-[0_0_15px_rgba(139,92,246,0.45)]'
                  : 'bg-gradient-to-r from-sky-200 to-amber-200 border-amber-300'
              }`}
            >
              <Moon className="h-3.5 w-3.5 text-purple-200 ml-0.5" />
              <Sun className="h-3.5 w-3.5 text-amber-500 ml-auto mr-0.5" />
              <span
                className={`pointer-events-none absolute left-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-md transition-transform duration-300 ${
                  isDark ? 'translate-x-6' : 'translate-x-0'
                }`}
              >
                {isDark ? (
                  <Moon className="h-3.5 w-3.5 text-indigo-700" />
                ) : (
                  <Sun className="h-3.5 w-3.5 text-amber-500" />
                )}
              </span>
            </button>

            {/* Profile Avatar Pill (Abdul - Header Lead) */}
            <div className="relative">
              <button
                onClick={() => {
                  setProfileOpen((prev) => !prev);
                  setProjectsOpen(false);
                  setTeamOpen(false);
                }}
                className={`cursor-pointer flex items-center gap-2 rounded-full border p-1 pr-2.5 transition-colors ${
                  isDark
                    ? 'bg-white/5 border-white/15 hover:bg-white/10'
                    : 'bg-slate-100 border-slate-200 hover:bg-slate-200/70'
                }`}
              >
                <div className="relative h-8 w-8 rounded-full bg-gradient-to-tr from-cyan-400 via-indigo-500 to-purple-500 p-[2px]">
                  <div
                    className={`flex h-full w-full items-center justify-center rounded-full text-xs font-extrabold ${
                      isDark ? 'bg-[#090a1f] text-white' : 'bg-white text-slate-900'
                    }`}
                  >
                    AR
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-[#0b0d26]" />
                </div>
                <div className="hidden sm:block text-left leading-tight">
                  <p className="text-xs font-bold">Abdul</p>
                  <p className={`text-[10px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
  
                  </p>
                </div>
                <ChevronDown
                  className={`hidden sm:block h-3.5 w-3.5 transition-transform ${
                    profileOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {profileOpen && (
                <div
                  className={`absolute right-0 z-50 mt-2.5 w-56 rounded-2xl border p-2 shadow-2xl ${
                    isDark
                      ? 'bg-[#10102b] border-purple-500/25 text-slate-100'
                      : 'bg-white border-slate-200 text-slate-900'
                  }`}
                >
                  <div className={`mb-2 rounded-xl p-2.5 ${isDark ? 'bg-white/5' : 'bg-slate-50'}`}>
                    <p className="text-xs font-bold">Abdul</p>
                    <p className="text-[11px] text-slate-400">Author • Header.jsx</p>
                  </div>
                  <button className={`cursor-pointer flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs ${isDark ? 'hover:bg-white/10' : 'hover:bg-slate-100'}`}>
                    <User className="h-3.5 w-3.5 text-cyan-400" /> Profile Overview
                  </button>
                  <button className={`cursor-pointer flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs ${isDark ? 'hover:bg-white/10' : 'hover:bg-slate-100'}`}>
                    <Settings className="h-3.5 w-3.5 text-purple-400" /> Preferences
                  </button>
                  <div className={`my-1 border-t ${isDark ? 'border-white/10' : 'border-slate-200'}`} />
                  <button className="cursor-pointer flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs text-rose-400 hover:bg-rose-500/10">
                    <LogOut className="h-3.5 w-3.5" /> Sign Out
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle mobile menu"
              className={`cursor-pointer flex 2xl:hidden h-9 w-9 items-center justify-center rounded-xl border ${
                isDark
                  ? 'bg-white/5 border-white/15 text-slate-200'
                  : 'bg-slate-100 border-slate-200 text-slate-700'
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className={`2xl:hidden border-t px-4 py-3 ${isDark ? 'border-white/10 bg-[#0b0d26]' : 'border-slate-200 bg-white'}`}>
            <div className="flex flex-wrap items-center justify-center gap-1 rounded-2xl">
              {['Home', 'Projects', 'Cloud', 'DevOps', 'Team', 'About'].map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    setActiveNav(item);
                    setMobileOpen(false);
                  }}
                  className={navBtnClass(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── Row 2: Floating Rounded Glass Pill Tech Strip (All 13 Topics) ─ */}
      <div className="mx-auto max-w-[1400px] px-4 pt-4 sm:px-6">
        <div
          className={`flex items-center overflow-x-auto no-scrollbar rounded-full border px-3 py-2 backdrop-blur-xl transition-all ${
            isDark
              ? 'bg-gradient-to-r from-[#0e1233]/90 via-[#191645]/90 to-[#14123a]/90 border-indigo-400/25 shadow-[0_8px_30px_rgba(30,27,75,0.55)]'
              : 'bg-white/90 border-slate-200 shadow-md'
          }`}
        >
          {visibleTopics.map((topic, index) => {
            const isSelected = selectedTopic?.id === topic.id;
            return (
              <React.Fragment key={topic.id}>
                <button
                  onClick={() =>
                    setSelectedTopic((prev) => (prev?.id === topic.id ? null : topic))
                  }
                  className={`cursor-pointer shrink-0 flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-all ${
                    isSelected
                      ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-[0_0_16px_rgba(139,92,246,0.5)]'
                      : isDark
                      ? 'text-slate-100 hover:bg-white/10'
                      : 'text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  <TechIcon id={topic.id} />
                  <span>{topic.name}</span>
                </button>

                {index < visibleTopics.length - 1 && (
                  <span
                    className={`mx-1 h-5 w-px shrink-0 ${
                      isDark ? 'bg-indigo-300/20' : 'bg-slate-200'
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* ── Docked Topic Inspector (Opens when any topic is clicked) ──── */}
        {selectedTopic && (
          <div
            className={`mt-3 rounded-2xl border p-4 backdrop-blur-xl transition-all ${
              isDark
                ? 'bg-[#0f112e]/95 border-purple-500/30 text-slate-100 shadow-2xl'
                : 'bg-white/95 border-slate-200 text-slate-900 shadow-lg'
            }`}
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2.5">
                  <TechIcon id={selectedTopic.id} />
                  <h2 className="text-base font-bold">{selectedTopic.name}</h2>
                  <span className="rounded-full bg-purple-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-purple-300">
                    {selectedTopic.badge}
                  </span>
                </div>
                <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  {selectedTopic.summary}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedTopic.concepts.map((concept) => (
                    <span
                      key={concept}
                      className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${
                        isDark
                          ? 'bg-white/5 border-white/10 text-slate-200'
                          : 'bg-slate-100 border-slate-200 text-slate-700'
                      }`}
                    >
                      {concept}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 lg:max-w-md w-full">
                <div className="flex flex-1 items-center justify-between gap-2 rounded-xl border border-indigo-500/30 bg-[#060718] px-3 py-2.5 font-mono text-xs text-cyan-300 overflow-x-auto">
                  <div className="flex items-center gap-2 min-w-0">
                    <Terminal className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <code className="truncate">{selectedTopic.command}</code>
                  </div>
                  <button
                    onClick={() => handleCopy(selectedTopic)}
                    className="cursor-pointer shrink-0 flex items-center gap-1 rounded-md bg-white/10 px-2 py-1 text-[11px] text-white hover:bg-white/20"
                  >
                    {copiedId === selectedTopic.id ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> Copy
                      </>
                    )}
                  </button>
                </div>

                <button
                  onClick={() => setSelectedTopic(null)}
                  aria-label="Close topic inspector"
                  className={`cursor-pointer rounded-xl border p-2 ${
                    isDark
                      ? 'border-white/15 hover:bg-white/10 text-slate-300'
                      : 'border-slate-200 hover:bg-slate-100 text-slate-600'
                  }`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Command Palette Search Modal (Cmd+K / Ctrl+K) ───────────────── */}
      {searchOpen && (
        <div
          onClick={() => setSearchOpen(false)}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 backdrop-blur-sm pt-20 px-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-xl overflow-hidden rounded-2xl border shadow-2xl ${
              isDark
                ? 'bg-[#10102b] border-purple-500/30 text-white'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div className={`flex items-center gap-3 border-b px-4 py-3 ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
              <Search className="h-4 w-4 text-purple-400" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search AWS, Docker, K8s, Linux, Terraform, or CLI commands..."
                className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="cursor-pointer rounded border border-white/15 px-1.5 py-0.5 font-mono text-[10px] text-slate-400"
              >
                ESC
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {searchResults.length === 0 ? (
                <p className="py-8 text-center text-sm text-slate-400">
                  No topics matched "{searchQuery}".
                </p>
              ) : (
                searchResults.map((topic) => (
                  <button
                    key={topic.id}
                    onClick={() => {
                      setSelectedTopic(topic);
                      setSearchOpen(false);
                    }}
                    className={`cursor-pointer flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                      isDark ? 'hover:bg-white/10' : 'hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <TechIcon id={topic.id} />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold">{topic.name}</p>
                        <p className="truncate text-xs text-slate-400">{topic.summary}</p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-purple-500/20 px-2.5 py-0.5 text-[10px] font-semibold text-purple-300">
                      {topic.category}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}