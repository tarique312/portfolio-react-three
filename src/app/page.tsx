'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { useStore } from '../store/useStore';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Github, Linkedin, Mail, ArrowRight, Layers, CheckCircle2, Menu, X,
  Cpu, Database, Cloud, Shield, Server, Network, FileCode, Key, Activity, GitBranch, RefreshCw, Lock, Terminal
} from 'lucide-react';
import ArchitectureDrawer from '../components/ui/ArchitectureDrawer';

// Load the 3D Interactive Backplane client-side only to prevent Next.js SSR build errors
const InteractiveBackplane = dynamic(
  () => import('../components/3d/InteractiveBackplane'),
  { ssr: false }
);

// Helper function to render technical competency icons
const getSkillIcon = (tag: string) => {
  const iconClass = "w-3 h-3 mr-1.5 flex-shrink-0 text-cyan-400/80";

  switch (tag.toLowerCase()) {
    // Frontend
    case 'next.js 14':
    case 'next.js':
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm5.94 18.06l-5.69-7.38v7.38h-1.88V7.5h1.76l5.7 7.42V7.5h1.88v10.56h-1.77z"/>
        </svg>
      );
    case 'react 18':
    case 'react':
      return (
        <svg className={iconClass} viewBox="-11.5 -10.23174 23 20.46348" fill="none" stroke="currentColor" strokeWidth="1.2">
          <circle cx="0" cy="0" r="2.05" fill="currentColor" stroke="none" />
          <g stroke="currentColor">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
          </g>
        </svg>
      );
    case 'typescript':
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="currentColor">
          <path d="M0 0h24v24H0V0zm21.6 19.2c0-1.8-.8-2.6-2.6-2.6h-.8v3.4h.8c1.8 0 2.6-.8 2.6-2.6v-.8c0-.6-.2-1.2-.8-1.4v-4.4c.6-.2.8-.8.8-1.4v-.8c0-1.8-.8-2.6-2.6-2.6h-.8v10.6h.8c1.8 0 2.6-.8 2.6-2.6v-.8zM12.6 7.4h-2V18c0 1.2-.6 1.8-1.8 1.8s-1.8-.6-1.8-1.8v-3.6h2v3.6c0 .4.2.6.6.6s.6-.2.6-.6V7.4h-2.6v-2h5.6v2z" />
        </svg>
      );
    case 'redux toolkit':
    case 'redux':
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="currentColor">
          <path d="M15.58 2.25c-.86-.5-2.07-.15-2.58.74l-.1.18c-.5.87-.16 2.07.7 2.57.87.5 2.08.15 2.59-.72l.1-.17c.5-.88.16-2.08-.71-2.6zM8.42 2.25c-.87.5-1.21 1.72-.71 2.6l.1.17c.5.87 1.71 1.22 2.59.72.86-.5 1.2-1.7.7-2.57l-.1-.18c-.51-.89-1.72-1.24-2.58-.74zM1.94 11.58c-.5.87-.16 2.08.71 2.58l.17.1c.88.5 2.08.16 2.58-.7.5-.88.16-2.09-.72-2.59l-.17-.1c-.88-.51-2.08-.16-2.57.71zm15.7 4.04c-.87.5-1.21 1.71-.7 2.59l.1.17c.5.87 1.71 1.21 2.59.71.86-.5 1.2-1.71.7-2.58l-.1-.18c-.51-.87-1.72-1.21-2.59-.71zm-9.3 4.04c-.86-.5-2.07-.15-2.58.72l-.1.18c-.5.87-.16 2.07.71 2.57.87.5 2.08.16 2.58-.71l.1-.18c.5-.88.15-2.08-.71-2.58zm13.72-8.08c-.5-.87-1.71-1.22-2.59-.71l-.17.1c-.87.5-.5.87-.5 1.74l.17.1c.88.5 2.09.16 2.59-.72l.5-.51zM12 8.4a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 0 0 0-7.2z" />
        </svg>
      );
    case 'tailwind css':
    case 'tailwind':
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
        </svg>
      );
    case 'zustand':
      return <Activity className={iconClass} />;
    
    // Backend
    case 'node.js':
    case 'node':
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.002 0L2.83 5.3v10.6l9.172 5.3 9.172-5.3V5.3L12.002 0zm7.65 14.97l-7.65 4.417-7.65-4.417V6.027l7.65-4.417 7.65 4.417v8.943zm-7.65-2.036L6.597 9.588V7.5l5.405 3.12 5.405-3.12v2.088l-5.405 3.346z" />
        </svg>
      );
    case 'express':
      return <Server className={iconClass} />;
    case 'restful apis':
    case 'restful api':
      return <RefreshCw className={iconClass} />;
    case 'jwt auth':
      return <Lock className={iconClass} />;
    case 'json schema validation':
    case 'json schema':
      return <FileCode className={iconClass} />;
      
    // Database
    case 'mongodb':
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.19 11.04c-.3-1.62-1.22-3.21-2.28-4.52-1.28-1.59-2.62-2.73-2.91-3.26-.06-.11-.12-.22-.17-.33-.05.11-.11.22-.17.33-.29.53-1.63 1.67-2.91 3.26-1.06 1.31-1.98 2.9-2.28 4.52-.38 2.05.02 4.09 1.15 5.56.96 1.25 2.45 2.1 4.21 2.26V21.6c0 .22.18.4.4.4s.4-.18.4-.4v-2.72c1.76-.16 3.25-1.01 4.21-2.26 1.13-1.47 1.53-3.51 1.15-5.56zm-5.19 5.86c-2.3 0-4.16-1.86-4.16-4.16S9.7 8.58 12 8.58s4.16 1.86 4.16 4.16-1.86 4.16-4.16 4.16z" />
        </svg>
      );
    case 'dynamodb':
      return <Database className={iconClass} />;
    case 'mongoose schemas':
    case 'mongoose':
      return <Layers className={iconClass} />;
    case 'indexing & aggregations':
    case 'indexing':
      return <GitBranch className={iconClass} />;
      
    // Cloud
    case 'amazon s3':
    case 's3':
      return <Layers className={iconClass} />;
    case 'aws lambda':
    case 'lambda':
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 4l8 16M16 4L8 20" />
        </svg>
      );
    case 'aws cognito':
    case 'cognito':
      return <Key className={iconClass} />;
    case 'aws vpc':
    case 'vpc':
      return <Network className={iconClass} />;
    case 'aws sns':
    case 'sns':
      return <Network className={iconClass} />;
    case 'iam policies':
    case 'iam':
      return <Shield className={iconClass} />;
      
    default:
      return <Terminal className={iconClass} />;
  }
};

export default function PortfolioPage() {
  const setActiveArchitectureProject = useStore((state) => state.setActiveArchitectureProject);
  const setHoveredProjectId = useStore((state) => state.setHoveredProjectId);
  const setHoveredSkillCategory = useStore((state) => state.setHoveredSkillCategory);
  
  // Mobile menu open state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Handle mobile nav link clicks smoothly to avoid layout jumps when the menu collapses
  const handleMobileLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    
    // Wait for the dropdown height animation to collapse before scrolling,
    // ensuring the viewport computes the correct final sticky header offset.
    setTimeout(() => {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        // Update URL hash state
        window.history.pushState(null, '', `#${targetId}`);
      }
    }, 250);
  };

  // Form submission state
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email && message) {
      setIsSubmitting(true);
      setSubmitStatus('idle');
      try {
        const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || 'YOUR_ACCESS_KEY_HERE';
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            access_key: accessKey,
            email: email,
            message: message,
            from_name: 'Portfolio Contact Form',
            subject: 'New Portfolio Contact Message'
          })
        });

        const result = await response.json();
        if (response.ok && result.success) {
          setSubmitStatus('success');
          setEmail('');
          setMessage('');
        } else {
          setSubmitStatus('error');
        }
      } catch (err) {
        setSubmitStatus('error');
      } finally {
        setIsSubmitting(false);
        setTimeout(() => {
          setSubmitStatus('idle');
        }, 6000);
      }
    }
  };

  // Skill sets by categories
  const skillsData = [
    { category: 'Frontend', tags: ['Next.js 14', 'React 18', 'TypeScript', 'Redux Toolkit', 'Zustand', 'Tailwind CSS'] },
    { category: 'Backend', tags: ['Node.js', 'Express', 'RESTful APIs', 'JWT Auth', 'JSON Schema validation'] },
    { category: 'Database', tags: ['MongoDB', 'DynamoDB', 'Mongoose schemas', 'Indexing & Aggregations'] },
    { category: 'Cloud Infrastructure', tags: ['Amazon S3', 'AWS Lambda', 'AWS Cognito', 'AWS VPC', 'AWS SNS', 'IAM Policies'] }
  ];

  // Framer Motion reveals configuration
  const revealConfig = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } }
  };

  return (
    <div className="bg-transparent text-zinc-300 min-h-screen selection:bg-cyan-500/25 selection:text-cyan-400 font-sans scroll-smooth relative">
      
      {/* Viewport-wide 3D backplane backdrop */}
      <InteractiveBackplane />

      {/* 1. Sticky Navigation Header */}
      <header className="sticky top-0 left-0 w-full bg-[#09090b]/75 backdrop-blur-md border-b border-[#27272a]/60 z-40 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <a href="#home" className="text-xs font-mono tracking-widest text-white font-bold hover:text-cyan-400 transition-colors">
            TARIQUE // SDE
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 font-mono text-[10px] text-zinc-400">
            <a href="#home" className="hover:text-cyan-400 transition-colors uppercase">Home</a>
            <a href="#experience" className="hover:text-cyan-400 transition-colors uppercase">Experience</a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors uppercase">Projects</a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors uppercase">Skills</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors uppercase">Contact</a>
          </nav>

          <div className="flex items-center gap-3">
            <a 
              href="#contact"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#18181b]/60 border border-[#27272a]/60 hover:border-cyan-400/40 text-[10px] font-mono text-zinc-300 hover:text-cyan-400 transition-colors"
            >
              <span>HIRE ME</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex md:hidden p-2 rounded-lg bg-[#18181b]/60 border border-[#27272a]/60 hover:border-cyan-400/40 text-zinc-355 hover:text-cyan-400 transition-colors transition-transform active:scale-95"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Panel */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
              className="md:hidden overflow-hidden mt-4 border-t border-[#27272a]/40 pt-4"
            >
              <nav className="flex flex-col gap-4 font-mono text-[10px] text-zinc-400">
                <a 
                  href="#home" 
                  onClick={(e) => handleMobileLinkClick(e, 'home')}
                  className="hover:text-cyan-400 transition-colors uppercase py-1.5 border-b border-[#27272a]/20"
                >
                  Home
                </a>
                <a 
                  href="#experience" 
                  onClick={(e) => handleMobileLinkClick(e, 'experience')}
                  className="hover:text-cyan-400 transition-colors uppercase py-1.5 border-b border-[#27272a]/20"
                >
                  Experience
                </a>
                <a 
                  href="#projects" 
                  onClick={(e) => handleMobileLinkClick(e, 'projects')}
                  className="hover:text-cyan-400 transition-colors uppercase py-1.5 border-b border-[#27272a]/20"
                >
                  Projects
                </a>
                <a 
                  href="#skills" 
                  onClick={(e) => handleMobileLinkClick(e, 'skills')}
                  className="hover:text-cyan-400 transition-colors uppercase py-1.5 border-b border-[#27272a]/20"
                >
                  Skills
                </a>
                <a 
                  href="#contact" 
                  onClick={(e) => handleMobileLinkClick(e, 'contact')}
                  className="hover:text-cyan-400 transition-colors uppercase py-1.5"
                >
                  Contact
                </a>
                <a 
                  href="#contact"
                  onClick={(e) => handleMobileLinkClick(e, 'contact')}
                  className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#18181b]/60 border border-[#27272a]/60 hover:border-cyan-400/40 text-[10px] font-mono text-zinc-300 hover:text-cyan-400 transition-colors mt-2"
                >
                  <span>HIRE ME</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. Main Page Layout Wrapper */}
      <div className="w-full flex flex-col items-center">
        
        {/* SECTION A: HERO */}
        <section 
          id="home" 
          className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden border-b border-[#27272a]/40 scroll-mt-20"
        >
          {/* Intro copy panel */}
          <div className="relative z-10 max-w-4xl mx-auto px-6 py-20 flex flex-col gap-6 text-center sm:text-left">
            <div className="flex items-center gap-2 bg-[#18181b]/80 backdrop-blur border border-[#27272a]/60 px-3 py-1 rounded-full self-center sm:self-start">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
              <span className="text-[10px] font-mono tracking-wider text-cyan-400 uppercase font-bold">Available for Hire</span>
            </div>

            <div className="flex flex-col gap-2">
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white font-sans">
                Md Tarique
              </h1>
              <p className="text-lg sm:text-2xl font-mono text-cyan-400 font-semibold tracking-wide">
                Software Development Engineer
              </p>
            </div>

            <p className="text-sm sm:text-lg text-zinc-400 leading-relaxed font-sans max-w-2xl">
              I am a developer with <strong className="font-bold text-white">3.5 years of professional experience specializing in the MERN stack, Next.js, and AWS cloud infrastructure.</strong> I structure scalable backends, design interactive frontends, and build secure servers.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mt-4 justify-center sm:justify-start">
              <a 
                href="#projects"
                className="flex items-center gap-2 py-3 px-5 rounded-xl bg-gradient-to-r from-cyan-500 to-cyan-400 hover:shadow-neon-glow text-zinc-950 font-mono text-xs font-bold transition-all"
              >
                <span>VIEW CASE STUDIES</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a 
                href="https://github.com/tarique312" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-2 py-3 px-5 rounded-xl bg-[#18181b]/60 border border-[#27272a]/60 hover:border-cyan-450 text-zinc-200 font-mono text-xs transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GITHUB REPOS</span>
              </a>
            </div>
          </div>
        </section>


        {/* SECTION B: EXPERIENCE TIMELINE */}
        <motion.section 
          id="experience"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={revealConfig}
          className="max-w-4xl w-full mx-auto px-6 py-20 border-b border-[#27272a]/40 flex flex-col gap-12 scroll-mt-20"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white font-sans">
            Work Experience
          </h2>

          <div className="relative pl-6 border-l border-[#27272a]/60 flex flex-col gap-12">
            
            {/* Incresco Tech */}
            <div className="relative">
              <div className="absolute -left-[31px] top-1.5 w-2.5 h-2.5 bg-cyan-400 rounded-full border-4 border-zinc-950 ring-2 ring-cyan-400/20"></div>
              
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                <div>
                  <h3 className="text-sm sm:text-base text-zinc-100 font-medium">
                    As a <strong className="font-bold text-white">Software Development Engineer - I</strong> at <strong className="font-bold text-white">Incresco Tech Pvt. Ltd.</strong>
                  </h3>
                </div>
                <span className="text-[10px] font-mono text-zinc-450 border border-[#27272a]/60 px-2 py-0.5 rounded bg-[#18181b]/30 self-start sm:self-auto">
                  JUNE 2023 — PRESENT
                </span>
              </div>

              <p className="text-xs sm:text-sm text-zinc-400 mt-4 leading-relaxed max-w-3xl">
                Spearheaded frontend architecture and layout solutions, implementing <strong className="font-bold text-white">Enterprise CRM application</strong> performance optimizations using Zustand and Redux. I also audited application endpoints and successfully <strong className="font-bold text-white">mitigated cross-site scripting (XSS) vulnerabilities</strong> using <strong className="font-bold text-white">RoboShadow</strong>.
              </p>
            </div>

            {/* ICAT */}
            <div className="relative">
              <div className="absolute -left-[31px] top-1.5 w-2.5 h-2.5 bg-zinc-800 rounded-full border-4 border-zinc-950"></div>
              
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                <div>
                  <h3 className="text-base font-bold text-zinc-100">ICAT Design &amp; Media College</h3>
                  <p className="text-xs text-zinc-450 font-mono">Lecturer (Web Graphics &amp; Development)</p>
                </div>
                <span className="text-[10px] font-mono text-zinc-550 border border-[#27272a]/60 px-2 py-0.5 rounded bg-[#18181b]/30 self-start sm:self-auto">
                  OCT 2021 — MAY 2023
                </span>
              </div>

              <p className="text-xs sm:text-sm text-zinc-400 mt-4 leading-relaxed max-w-3xl">
                Mentored 100+ creative developers in WebGL, viewport interactions, and React frontend states. Architected the 
                core MERN curriculum, managing database modeling reviews and aggregate query structures.
              </p>
            </div>

            {/* Cybrowse */}
            <div className="relative">
              <div className="absolute -left-[31px] top-1.5 w-2.5 h-2.5 bg-zinc-800 rounded-full border-4 border-zinc-950"></div>
              
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                <div>
                  <h3 className="text-base font-bold text-zinc-100">Cybrowse Digital Solutions</h3>
                  <p className="text-xs text-zinc-450 font-mono">Full Stack Developer</p>
                </div>
                <span className="text-[10px] font-mono text-zinc-450 border border-[#27272a]/60 px-2 py-0.5 rounded bg-[#18181b]/30 self-start sm:self-auto">
                  FEB 2021 — OCT 2021
                </span>
              </div>

              <p className="text-xs sm:text-sm text-zinc-400 mt-4 leading-relaxed max-w-3xl">
                Designed RESTful API endpoints for client microservices, coded state management handlers in Redux, and crafted 
                responsive component pages using Tailwind CSS styling libraries.
              </p>
            </div>

          </div>
        </motion.section>


        {/* SECTION C: FEATURED CASE STUDIES */}
        <motion.section 
          id="projects"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={revealConfig}
          className="max-w-4xl w-full mx-auto px-6 py-20 border-b border-[#27272a]/40 flex flex-col gap-12 scroll-mt-20"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white font-sans">
            Case Studies
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* OAP Sync */}
            <div 
              onMouseEnter={() => setHoveredProjectId('proj-oap')} 
              onMouseLeave={() => setHoveredProjectId(null)}
              className="bg-[#18181b]/40 border border-[#27272a]/60 p-8 rounded-2xl flex flex-col justify-between gap-6 transition-all duration-300 hover:border-cyan-450 hover:bg-[#18181b]/70 shadow-lg"
            >
              <div className="flex flex-col gap-3">
                <span className="text-[9px] font-mono bg-zinc-950/80 border border-[#27272a]/60 px-2 py-0.5 rounded text-cyan-400 uppercase self-start">
                  AWS Cloud Architecture
                </span>
                <h3 className="text-lg font-bold text-zinc-100">OAP Sync Integration</h3>
                <p className="text-xs text-zinc-400 leading-relaxed font-sans min-h-[96px]">
                  Designed and deployed a serverless integration system utilizing a <strong className="font-bold text-white">3-service distributed event system</strong> (Amazon S3, SNS, and DynamoDB) 
                  and <strong className="font-bold text-white">brand-specific Lambda workers</strong> to parse and transfer client database inventory logs.
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {['AWS Lambda', 'AWS SNS', 'Amazon S3', 'Node.js', 'DynamoDB'].map((t) => (
                    <span key={t} className="text-[9px] font-mono bg-zinc-950/80 px-2 py-1 border border-[#27272a]/40 rounded text-zinc-400">
                      {t}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setActiveArchitectureProject('proj-oap')}
                  className="w-full flex items-center justify-between py-2.5 px-4 bg-zinc-950/80 hover:bg-zinc-900 border border-[#27272a]/60 text-[10px] font-mono text-cyan-400 hover:border-cyan-400/40 rounded-xl transition-all"
                >
                  <span>VIEW SYSTEM BLUEPRINT</span>
                  <Layers className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Mevakart */}
            <div 
              onMouseEnter={() => setHoveredProjectId('proj-mevakart')} 
              onMouseLeave={() => setHoveredProjectId(null)}
              className="bg-[#18181b]/40 border border-[#27272a]/60 p-8 rounded-2xl flex flex-col justify-between gap-6 transition-all duration-300 hover:border-cyan-450 hover:bg-[#18181b]/70 shadow-lg"
            >
              <div className="flex flex-col gap-3">
                <span className="text-[9px] font-mono bg-zinc-950/80 border border-[#27272a]/60 px-2 py-0.5 rounded text-purple-400 uppercase self-start">
                  MERN Full Stack
                </span>
                <h3 className="text-lg font-bold text-zinc-100">Mevakart Gateway</h3>
                <p className="text-xs text-zinc-400 leading-relaxed font-sans min-h-[96px]">
                  Developed a complete MERN stack e-commerce system featuring checkout routines built with Razorpay integrations. 
                  Optimized transaction logs schema using Mongoose to reconcile payment checkpoints and prevent duplicates.
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {['MongoDB', 'Express', 'React', 'Node.js', 'Razorpay', 'Tailwind'].map((t) => (
                    <span key={t} className="text-[9px] font-mono bg-zinc-950/80 px-2 py-1 border border-[#27272a]/40 rounded text-zinc-400">
                      {t}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setActiveArchitectureProject('proj-mevakart')}
                  className="w-full flex items-center justify-between py-2.5 px-4 bg-zinc-950/80 hover:bg-zinc-900 border border-[#27272a]/60 text-[10px] font-mono text-cyan-400 hover:border-cyan-400/40 rounded-xl transition-all"
                >
                  <span>VIEW SYSTEM BLUEPRINT</span>
                  <Layers className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        </motion.section>


        {/* SECTION D: SKILLS MATRIX */}
        <motion.section 
          id="skills"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={revealConfig}
          className="max-w-4xl w-full mx-auto px-6 py-20 border-b border-[#27272a]/40 flex flex-col gap-12 scroll-mt-20"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white font-sans">
            Technical Competencies
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillsData.map((category) => {
              // Map UI category name to store's hoveredSkillCategory key
              let key: 'frontend' | 'backend' | 'database' | 'cloud' | null = null;
              if (category.category === 'Frontend') key = 'frontend';
              else if (category.category === 'Backend') key = 'backend';
              else if (category.category === 'Database') key = 'database';
              else if (category.category === 'Cloud Infrastructure') key = 'cloud';

              return (
                <div 
                  key={category.category}
                  onMouseEnter={() => { if (key) setHoveredSkillCategory(key); }}
                  onMouseLeave={() => setHoveredSkillCategory(null)}
                  className="bg-[#18181b]/40 border border-[#27272a]/60 p-6 rounded-2xl flex flex-col gap-4 hover:border-cyan-400/40 transition-colors"
                >
                  <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                    {category.category}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {category.tags.map((tag) => (
                      <span 
                        key={tag}
                        className="text-[10px] font-mono bg-zinc-950/80 border border-[#27272a]/40 px-2.5 py-1 rounded text-zinc-400 flex items-center"
                      >
                        {getSkillIcon(tag)}
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.section>


        {/* SECTION E: CONTACT & LINKS */}
        <motion.section 
          id="contact"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={revealConfig}
          className="max-w-4xl w-full mx-auto px-6 py-20 flex flex-col gap-12 scroll-mt-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Bio info */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <h2 className="text-3xl font-bold tracking-tight text-white font-sans">
                Get In Touch
              </h2>
              <p className="text-xs text-zinc-400 leading-relaxed font-sans max-w-sm">
                Have an inquiry about S3 automation, CRM integrations, or server configurations? Reach out via the connection bridge or my personal email.
              </p>

              <div className="flex flex-col gap-3 font-mono text-xs text-zinc-450 mt-4">
                <a 
                  href="mailto:tariquetech2801@gmail.com" 
                  className="flex items-center gap-2 hover:text-cyan-400 transition-colors self-start select-text"
                >
                  <Mail className="w-4 h-4 text-cyan-400" />
                  <span>tariquetech2801@gmail.com</span>
                </a>
                
                <div className="flex gap-4 mt-2 select-none">
                  <a 
                    href="https://www.linkedin.com/in/md-tarique-70b229264/" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="p-2 rounded bg-[#18181b]/60 border border-[#27272a]/60 hover:border-cyan-400/40 text-zinc-400 hover:text-cyan-400 transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a 
                    href="https://github.com/tarique312" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="p-2 rounded bg-[#18181b]/60 border border-[#27272a]/60 hover:border-cyan-400/40 text-zinc-400 hover:text-cyan-400 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Email form container */}
            <div className="lg:col-span-7">
              <form onSubmit={handleSubmit} className="bg-[#18181b]/40 border border-[#27272a]/60 p-8 rounded-2xl flex flex-col gap-4 shadow-neon-glow select-none">
                
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-zinc-550 uppercase">Sender Email</label>
                  <input 
                    type="email" 
                    required
                    placeholder="you@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-zinc-950/80 border border-[#27272a]/60 focus:border-cyan-450 p-3 rounded-lg text-xs outline-none text-zinc-200 select-text font-sans"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-zinc-550 uppercase">Logs Inquiry</label>
                  <textarea 
                    required
                    rows={4}
                    placeholder="Describe message details..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-zinc-950/80 border border-[#27272a]/60 focus:border-cyan-450 p-3 rounded-lg text-xs outline-none text-zinc-200 select-text resize-none font-sans"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-cyan-400 text-zinc-950 hover:shadow-neon-glow text-xs font-mono font-bold transition-all disabled:opacity-50"
                >
                  {isSubmitting ? 'TRANSMITTING MESSAGE...' : 'EXECUTE MESSAGE TRANSMISSION'}
                </button>

                {submitStatus === 'success' && (
                  <span className="text-[10px] font-mono text-cyan-400 text-center animate-pulse mt-1">
                    Transmission successfully complete. Email sent!
                  </span>
                )}
                {submitStatus === 'error' && (
                  <span className="text-[10px] font-mono text-rose-500 text-center animate-pulse mt-1">
                    Transmission failed. Please verify NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY.
                  </span>
                )}
              </form>
            </div>

          </div>

          {/* Footer branding */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 border-t border-[#27272a]/40 mt-16 pt-6 font-mono text-[9px] text-zinc-600">
            <span>© {new Date().getFullYear()} MD TARIQUE. ALL RIGHTS SECURED.</span>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>SECURE AWS CLOUD PIPE INITIALIZED</span>
            </div>
          </div>
        </motion.section>

      </div>

      {/* Slide-in diagram drawer */}
      <ArchitectureDrawer />

    </div>
  );
}
