/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle, Zap, Menu, X, ArrowRight, Mail, Linkedin, Clock, Rocket, 
  TrendingUp, Info, Shield, Gift, Calculator, Check, Minus, Sparkles, 
  ChevronDown, ChevronUp, Layers, Send, Database, Bot, Workflow, Target, BarChart3, Star
} from 'lucide-react';
import FluidBackground from './components/FluidBackground';
import GradientText from './components/GlitchText';
import CustomCursor from './components/CustomCursor';
import ServiceCard from './components/ArtistCard';
import AIChat from './components/AIChat';
import Logo from './components/Logo';
import FAQSection from './components/FAQSection';
import CostCalculator from './components/CostCalculator';
import { ServiceItem } from './types';

const CALENDAR_LINK = "https://calendar.app.google/ELJnvoQX91FPTkPe7";
const LINKEDIN_PAGE = "https://www.linkedin.com/company/business-lead-generation-service";

const ORGANIZATION_SCHEMA = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Business Lead Generation Service",
  "url": "https://www.business-lead-generation-service.com",
  "sameAs": [
    "https://www.linkedin.com/company/business-lead-generation-service"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "email": "info@business-lead-generation-service.com",
    "contactType": "customer support"
  }
});

const LOCAL_BUSINESS_SCHEMA = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Business Lead Generation Service",
  "image": "https://images.unsplash.com/photo-1557200134-90327ee9fafa?q=80&w=1000&auto=format&fit=crop",
  "description": "High-performance LinkedIn and Email marketing solutions for B2B growth.",
  "url": "https://www.business-lead-generation-service.com",
  "priceRange": "$400-$900/month",
  "email": "info@business-lead-generation-service.com",
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday"
    ],
    "opens": "09:00",
    "closes": "17:00"
  }
});

const SERVICES: ServiceItem[] = [
  { 
    id: '1', 
    name: 'Cold Email Plan A: Bulk Reach-outs', 
    category: 'Cold Email Plan A', 
    highlight: '5000 Contacts/Mo',
    image: 'https://images.unsplash.com/photo-1557200134-90327ee9fafa?q=80&w=1000&auto=format&fit=crop',
    description: 'High-volume awareness campaigns designed for low-CAC acquisition. Includes database hygiene, A/B testing, and deliverability monitoring.'
  },
  { 
    id: '2', 
    name: 'Cold Email Plan B: Agentic AI Precision', 
    category: 'Cold Email Plan B', 
    highlight: 'Hyper-Personalized',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000&auto=format&fit=crop',
    description: 'Fully personalized emails using AI on extreme ICPs. Built with n8n workflows for deep data enrichment and dynamic personalization.'
  },
  { 
    id: '3', 
    name: 'A. Linkedin BYOM (Bring your Own Messaging)', 
    category: 'LinkedIn Option A', 
    highlight: 'Your Message + Our Infra = Savings',
    writtenBadge: 'Sale Nav Killer',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1000&auto=format&fit=crop',
    description: 'Bring your own proven messaging while BLGS handles profile warming, targeted prospect extraction, connection requests, and infrastructure execution.'
  },
  { 
    id: '4', 
    name: 'B. Linkedin Outreach Managed', 
    category: 'LinkedIn Option B', 
    highlight: "For People who Never closed Business from LinkedIn",
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1000&auto=format&fit=crop',
    description: 'Direct conversations with decision-makers. Full 1:1 personalized touch using Sales Navigator, tailored copy strategy, and n8n automation for extreme precision.'
  },
];

const SERVICE_DETAILS_DATA: Record<string, {
  deliverables: string[];
  techStack: string;
  idealFor: string;
  efficiency?: string;
}> = {
  '1': {
    deliverables: [
      '5,000 Verified decision-maker contacts/mo',
      'Automated secondary domains & inbox warmup',
      'SPF, DKIM, DMARC deliverability guard',
      '3 Step A/B tested copy sequence'
    ],
    techStack: 'Instantly for Sending Emails, Apollo.io for Database, ZeroBounce for Cleaning Database, 3 Domains in Similar your company name, 20 mailboxes across 3 domains.',
    idealFor: 'Broad B2B market validation, high TAM services, low-CAC customer acquisition.',
    efficiency: '3-5+ meetings Expected'
  },
  '2': {
    deliverables: [
      'Deep AI research & personalized icebreakers',
      'Autonomous n8n enrichment pipelines',
      'Website OnPage-OffPage, LinkedIn Personal, official Page Scraping-Research',
      'Laser Targeted Same Volume as Plan A, yields much better-positive responses with near perfect \'Value Bombing\''
    ],
    techStack: 'Apollo.io for Database, Instantly for Sending Emails, ZeroBounce for Database cleaning, Trillion Parameter Models for Research and Draft, 3 Domain similar to your company domain, 20+ Mailboxes',
    idealFor: 'High ACV enterprise deals, specialized agencies, extreme ICP targeting.',
    efficiency: '5-10+ Meetings/Calls Expected'
  },
  '3': {
    deliverables: [
      'Deploy your own high-performing messaging copy (3-5 steps per prospect)',
      'Most Secure LinkedIn Automation Setup(Self Hosted Browser Automation, Home IP for OutOfIndia People)',
      '190-200 Targeted weekly connection requests per profile',
      'Sale Nav Killer: No Sales Navigator + LinkedIn Automation Tool subscription needed',
      'You Bring your Own Messaging and Manage Your Leads.',
      'Focus on Business Talks not Functionality.'
    ],
    techStack: 'Cloud LinkedIn Automation, Proxy Isolation, Webhook routing',
    idealFor: 'Founders with proven messaging who want hands-off execution and maximum savings.',
    efficiency: 'We are not benchmarking results, just Cheap and Secure Infra'
  },
  '4': {
    deliverables: [
      '1:1 Prospect Research > Enrichment (Website-LinkedIn) > Profile Specific Research-backed Value Bombing Logics> 1:1 messaging crafted',
      'Everything In Plan A: LinkedIn BYOM.',
      'Lead qualification & meeting booking management'
    ],
    techStack: 'Sale Navigator, LinkedIn Scrapper, N8n workflows, Trillion Parameter AI, Performance Tracking(Database to Leads to Meeting)',
    idealFor: 'People who Never closed business from LinkedIn yet and want predictable booked calls.',
    efficiency: '3-5+ Expected meeting booked'
  }
};

// Removed props interface as we no longer need isHydrating
const App: React.FC = () => {
  // Removed useScroll and useTransform for SEO stability
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [showMoreDetails, setShowMoreDetails] = useState(false);
  const [hoveredStat, setHoveredStat] = useState<number | null>(null);
  
  const [purchasingIndex, setPurchasingIndex] = useState<number | null>(null);
  const [purchasedIndex, setPurchasedIndex] = useState<number | null>(null);

  const [calculatorOpen, setCalculatorOpen] = useState(false);
  const [currency, setCurrency] = useState<'USD' | 'INR'>('USD');
  const [showFeatureMatrix, setShowFeatureMatrix] = useState(true);
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedService) return;
      if (e.key === 'ArrowLeft') navigateService('prev');
      if (e.key === 'ArrowRight') navigateService('next');
      if (e.key === 'Escape') setSelectedService(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedService]);

  const handlePurchase = (index: number) => {
    setPurchasingIndex(index);
    setTimeout(() => {
      setPurchasingIndex(null);
      setPurchasedIndex(index);
      window.open(CALENDAR_LINK, '_blank');
    }, 1500);
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navigateService = (direction: 'next' | 'prev') => {
    if (!selectedService) return;
    const currentIndex = SERVICES.findIndex(a => a.id === selectedService.id);
    let nextIndex;
    if (direction === 'next') {
      nextIndex = (currentIndex + 1) % SERVICES.length;
    } else {
      nextIndex = (currentIndex - 1 + SERVICES.length) % SERVICES.length;
    }
    setSelectedService(SERVICES[nextIndex]);
  };
  
  return (
    <div className="relative min-h-screen text-white selection:bg-blue-500 selection:text-white cursor-auto md:cursor-none overflow-x-hidden">
      <CustomCursor />
      <AIChat />
      <FluidBackground />
      
      {calculatorOpen ? (
        <CostCalculator onClose={() => setCalculatorOpen(false)} />
      ) : (
        <>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 md:px-12 py-4 bg-gradient-to-b from-slate-900/95 to-transparent backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-4 z-50">
           <div className="cursor-pointer flex items-center gap-3" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth'})}>
             <Logo className="h-14 w-auto drop-shadow-[0_0_15px_rgba(59,130,246,0.3)]" />
             <div className="flex flex-col">
               <span className="font-bold text-sm md:text-lg leading-tight tracking-tight text-white">Business Lead</span>
               <span className="text-[10px] md:text-xs font-medium tracking-[0.2em] text-blue-400 uppercase">Generation Service</span>
             </div>
           </div>
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-10 text-sm font-medium tracking-wide text-slate-300 items-center">
          {['Services', 'Process', 'Pricing', 'FAQ'].map((item) => (
            <button 
              key={item} 
              onClick={() => scrollToSection(item.toLowerCase())}
              className="hover:text-white transition-colors cursor-pointer bg-transparent border-none"
              data-hover="true"
            >
              {item}
            </button>
          ))}
          
          <a 
            href={CALENDAR_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 bg-white text-slate-900 px-6 py-2.5 text-sm font-bold rounded-full hover:bg-blue-50 transition-all duration-300 cursor-pointer no-underline"
            data-hover="true"
          >
            Book a Call <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white z-50 p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
           {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 bg-slate-900 flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {['Services', 'Process', 'Pricing', 'FAQ'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-3xl font-bold text-white hover:text-blue-400 transition-colors"
              >
                {item}
              </button>
            ))}
            <a
              href={CALENDAR_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 bg-blue-600 text-white px-8 py-3 rounded-full text-xl font-bold no-underline"
            >
              Book a Call
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION - STATIC VISIBILITY FOR SEO */}
      <header className="relative min-h-[100svh] flex flex-col px-4 pt-24 pb-0 content-auto">
        <div className="z-10 flex-grow flex flex-col items-center justify-center w-full max-w-5xl mx-auto py-12 md:py-20">
          
          {/* Glowing Status Badge */}
          <div className="relative flex items-center gap-3 text-sm font-bold text-blue-400 uppercase tracking-widest mb-6 bg-blue-900/10 px-6 py-2 rounded-full border border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.3)] group overflow-hidden">
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            />
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500 shadow-[0_0_10px_#3b82f6]"></span>
            </span>
            <span className="relative">Accepting New Clients</span>
          </div>

          <div className="relative w-full mb-8 text-center px-4">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight">
              <GradientText text="Multi-channel Lead Generation" />
            </h1>
          </div>
          
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed mb-10 text-center">
            Specializing in <strong>LinkedIn & Email Marketing</strong>. We generate high-performance conversations through human-centric AI precision.
          </p>

          <div className="flex flex-col sm:flex-row gap-5">
             <a 
                href={CALENDAR_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-blue-500 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 no-underline"
                data-hover="true"
             >
               Book a Call <ArrowRight className="w-5 h-5" />
             </a>
             <button 
                onClick={() => scrollToSection('services')}
                className="bg-slate-800/80 backdrop-blur text-white border border-slate-700 px-10 py-4 rounded-full font-bold text-lg hover:bg-slate-700 transition-all"
                data-hover="true"
             >
               Explore Services
             </button>
          </div>
        </div>

        {/* Interactive Stats Section */}
        <div className="w-full border-t border-white/10 bg-slate-900/60 backdrop-blur-md py-10 z-20">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8">
             {[
               { label: 'AVG Visibility', value: '30-45%', tooltip: "we have achieved 84% visibility that not something matter these days, ask for case study" },
               { label: 'Sales Conversion', value: '2-10%', tooltip: "Median 470% ROI we have achieved in avg 6 months of campaign" },
               { label: 'Daily Reach', value: '1000+', tooltip: "We can always numbers of reaching out to people as need with gridual scaling, 1000 is the number defined reaching to people with the below A and C plan" },
               { label: 'ROI', value: 'High', tooltip: "we attain average of 450- 700% ROI on our 6 months of campaign, results are based on the numbers shared by the client on project closures" },
             ].map((stat, i) => (
               <div 
                  key={i} 
                  className="text-center group relative cursor-help"
                  onMouseEnter={() => setHoveredStat(i)}
                  onMouseLeave={() => setHoveredStat(null)}
                >
                 <div className="text-3xl md:text-5xl font-bold text-white mb-2 transition-colors group-hover:text-blue-400">{stat.value}</div>
                 <div className="text-xs uppercase tracking-widest text-slate-400 font-bold flex items-center justify-center gap-1.5">
                   {stat.label} <Info className="w-3 h-3 opacity-50" />
                 </div>
                 
                 <AnimatePresence>
                   {hoveredStat === i && (
                     <motion.div
                       initial={{ opacity: 0, y: 10, scale: 0.95 }}
                       animate={{ opacity: 1, y: 0, scale: 1 }}
                       exit={{ opacity: 0, y: 10, scale: 0.95 }}
                       className="absolute bottom-full left-1/2 -translate-x-1/2 mb-6 w-64 p-4 bg-slate-800 border border-slate-600 rounded-xl shadow-2xl z-50 text-xs text-slate-200 leading-relaxed text-center"
                     >
                       <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-slate-800 border-r border-b border-slate-600 rotate-45" />
                       {stat.tooltip}
                     </motion.div>
                   )}
                 </AnimatePresence>
               </div>
             ))}
          </div>
        </div>
      </header>

      {/* SERVICES GRID */}
      <section id="services" className="relative z-10 py-28 bg-slate-950 content-auto">
        <div className="max-w-[1600px] mx-auto px-4 md:px-6">
          <div className="mb-16 md:px-4">
             <span className="text-blue-500 font-mono uppercase tracking-widest text-sm mb-3 block">Capabilities</span>
             <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
              Outreach <span className="text-slate-600">Strategies</span>
            </h2>
            <p className="text-slate-400 text-base md:text-lg max-w-2xl">
              High-converting cold outreach systems divided into precision Cold Email pipelines and LinkedIn engagement engines.
            </p>
          </div>

          {/* Upper Section: Cold Email */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6 md:px-4">
              <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 bg-cyan-950/60 border border-cyan-500/30 px-3.5 py-1.5 rounded-full font-bold">
                Cold Email Solutions
              </span>
              <div className="h-px flex-1 bg-slate-800" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-slate-800">
              {SERVICES.slice(0, 2).map((service) => (
                <ServiceCard key={service.id} artist={service} onClick={() => setSelectedService(service)} />
              ))}
            </div>
          </div>

          {/* Lower Section: LinkedIn */}
          <div>
            <div className="flex items-center gap-3 mb-6 md:px-4">
              <span className="text-xs font-mono uppercase tracking-widest text-blue-400 bg-blue-950/60 border border-blue-500/30 px-3.5 py-1.5 rounded-full font-bold">
                LinkedIn Solutions
              </span>
              <div className="h-px flex-1 bg-slate-800" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-slate-800">
              {SERVICES.slice(2, 4).map((service) => (
                <ServiceCard key={service.id} artist={service} onClick={() => setSelectedService(service)} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS SECTION - 2 PARTS & UNIFIED GRAPH */}
      <section id="process" className="relative z-10 py-28 bg-slate-900 border-t border-slate-800 overflow-hidden content-auto">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-900/10 to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-blue-500 font-mono uppercase tracking-widest text-xs font-bold mb-3 block">
              Operational Playbook
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Campaign <span className="text-blue-400">Timelines</span>
            </h2>
            <p className="text-slate-400 text-base md:text-lg leading-relaxed">
              Precision takes time. Our phases are designed to maintain account & domain health while maximizing conversion efficiency through disciplined execution.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
            {/* Part 1: Cold Email Campaign Timeline */}
            <div className="lg:col-span-6 bg-slate-950/60 border border-cyan-500/20 rounded-3xl p-8 md:p-10 backdrop-blur-xl relative shadow-xl">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-cyan-950/80 border border-cyan-500/30 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-400 block">Section 1</span>
                  <h3 className="text-2xl font-bold text-white tracking-tight">Cold Email Campaign Timeline</h3>
                </div>
              </div>

              <div className="space-y-8">
                {[
                  { 
                    icon: Clock, 
                    title: 'Phase 1: Warm-up (7-14 days)', 
                    desc: 'Gradually warming up domains and inboxes. Infrastructure configuration and security verification.',
                    tag: 'Infrastructure'
                  },
                  { 
                    icon: Rocket, 
                    title: 'Phase 2: Ramp-up (20-30 days)', 
                    desc: 'Controlled volume increase. Content A/B testing, establishing automation flows, and early signal monitoring.',
                    tag: 'Optimization'
                  },
                  { 
                    icon: TrendingUp, 
                    title: 'Phase 3: Performance Mode', 
                    desc: 'Full-scale delivery activated upon successful completion of previous phases. Stabilized benchmarks and optimal conversion flow.',
                    tag: 'Full Velocity'
                  },
                ].map((step, i) => (
                  <div key={i} className="flex gap-5 group">
                    <div className="relative">
                      <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center group-hover:border-cyan-400 transition-colors z-10 relative">
                        <step.icon className="w-5 h-5 text-cyan-400" />
                      </div>
                      {i !== 2 && <div className="absolute top-12 left-6 w-px h-14 bg-slate-800 -z-0" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-base font-bold text-white transition-colors group-hover:text-cyan-300">{step.title}</h4>
                        <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/70 border border-cyan-500/20 px-2 py-0.5 rounded-full">{step.tag}</span>
                      </div>
                      <p className="text-slate-400 text-xs md:text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Part 2: LinkedIn DM Campaign Timeline */}
            <div className="lg:col-span-6 bg-slate-950/60 border border-blue-500/20 rounded-3xl p-8 md:p-10 backdrop-blur-xl relative shadow-xl">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-blue-950/80 border border-blue-500/30 flex items-center justify-center">
                  <Linkedin className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-blue-400 block">Section 2</span>
                  <h3 className="text-2xl font-bold text-white tracking-tight">LinkedIn DM Campaign Timeline:</h3>
                </div>
              </div>

              <div className="space-y-8">
                {/* Phase 1 */}
                <div className="flex gap-5 group">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center group-hover:border-blue-400 transition-colors z-10 relative">
                      <Clock className="w-5 h-5 text-blue-400" />
                    </div>
                    <div className="absolute top-12 left-6 w-px h-28 bg-slate-800 -z-0" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1.5">
                      <h4 className="text-base font-bold text-white transition-colors group-hover:text-blue-300">Phase 1. Week 1: Setup & Ingestion</h4>
                      <span className="text-[10px] font-mono text-blue-400 bg-blue-950/70 border border-blue-500/20 px-2 py-0.5 rounded-full">Week 1</span>
                    </div>
                    <p className="text-slate-300 text-xs md:text-sm leading-relaxed mb-3">
                      Setting profile in environment, Loading Database, Messaging.
                    </p>
                    <div className="p-3.5 rounded-xl bg-blue-950/40 border border-blue-500/30 text-xs text-blue-200 leading-relaxed">
                      <span className="font-bold text-cyan-300 block mb-1 text-[11px] uppercase tracking-wider">(Managed plan addition)</span>
                      Building Custom n8n flow, Database Enrichment, 1:1 Messaging, Initiate Sending Connection Request.
                    </div>
                  </div>
                </div>

                {/* Phase 2 */}
                <div className="flex gap-5 group">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center group-hover:border-blue-400 transition-colors z-10 relative">
                      <Rocket className="w-5 h-5 text-blue-400" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1.5">
                      <h4 className="text-base font-bold text-white transition-colors group-hover:text-blue-300">Phase 2. Week 2 and Onwards: Active Cadence</h4>
                      <span className="text-[10px] font-mono text-green-400 bg-green-950/70 border border-green-500/20 px-2 py-0.5 rounded-full">Week 2+</span>
                    </div>
                    <p className="text-slate-300 text-xs md:text-sm leading-relaxed mb-3">
                      Start Sending Messages, next week Connection request, Removing Connection Request older than 1 month, Tracking Campaign Analytics and Repeat.
                    </p>
                    <div className="p-3.5 rounded-xl bg-blue-950/40 border border-blue-500/30 text-xs text-blue-200 leading-relaxed">
                      <span className="font-bold text-cyan-300 block mb-1 text-[11px] uppercase tracking-wider">(Managed plan addition)</span>
                      Responding to replies, supporting with company details, case-studies, Initial Interest Discovery, Setting up Calls/Meeting.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Unified Dual-Channel Visual Telemetry Graph */}
          <div className="max-w-5xl mx-auto">
            <div className="relative bg-slate-950 border border-slate-800 rounded-3xl p-8 md:p-10 shadow-2xl overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-8 border-b border-slate-800 pb-5">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500/80 shadow-[0_0_8px_rgba(239,68,68,0.4)]" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80 shadow-[0_0_8px_rgba(234,179,8,0.4)]" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80 shadow-[0_0_8px_rgba(34,197,94,0.4)]" />
                  <span className="text-xs font-mono text-slate-400 ml-2 font-bold">dual_channel_pipeline_telemetry.log</span>
                </div>
                <div className="flex items-center gap-4 text-xs font-mono">
                  <span className="flex items-center gap-1.5 text-cyan-400">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block" /> Cold Email
                  </span>
                  <span className="flex items-center gap-1.5 text-blue-400">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block" /> LinkedIn DM
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-mono text-xs mb-8">
                {/* Cold Email Metric Stream */}
                <div className="space-y-4 p-5 rounded-2xl bg-slate-900/70 border border-cyan-500/20">
                  <div className="text-cyan-400 font-bold uppercase tracking-wider flex items-center justify-between text-[11px]">
                    <span>Email Outreach Progression</span>
                    <span>3 Phases</span>
                  </div>
                  {[
                    { label: 'Phase 1: Warm-up & DNS Guard', width: '30%', color: 'bg-slate-500', days: '7-14 Days' },
                    { label: 'Phase 2: Ramp-up & A/B Flows', width: '65%', color: 'bg-cyan-500', days: '20-30 Days' },
                    { label: 'Phase 3: Performance Mode & Conversions', width: '100%', color: 'bg-cyan-400', days: 'Ongoing' },
                  ].map((row, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                        <span>{row.label}</span>
                        <span className="text-slate-300">{row.days}</span>
                      </div>
                      <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: row.width }}
                          transition={{ duration: 1.2, delay: idx * 0.15 }}
                          className={`${row.color} h-full rounded-full`} 
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* LinkedIn DM Metric Stream */}
                <div className="space-y-4 p-5 rounded-2xl bg-slate-900/70 border border-blue-500/20">
                  <div className="text-blue-400 font-bold uppercase tracking-wider flex items-center justify-between text-[11px]">
                    <span>LinkedIn DM Progression</span>
                    <span>2 Phases</span>
                  </div>
                  {[
                    { label: 'Phase 1: Setup, n8n Flows & Ingestion', width: '45%', color: 'bg-indigo-500', days: 'Week 1' },
                    { label: 'Phase 2: Active Messages & Calls Setup', width: '100%', color: 'bg-blue-400', days: 'Week 2+' },
                  ].map((row, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                        <span>{row.label}</span>
                        <span className="text-slate-300">{row.days}</span>
                      </div>
                      <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: row.width }}
                          transition={{ duration: 1.2, delay: idx * 0.2 }}
                          className={`${row.color} h-full rounded-full`} 
                        />
                      </div>
                    </div>
                  ))}
                  <div className="p-3 bg-blue-950/30 rounded-xl border border-blue-500/20 text-[11px] text-slate-300">
                    <span className="text-green-400 font-bold">190-200</span> Weekly Requests / Profile | Clean 30-Day Cleanup Cadence
                  </div>
                </div>
              </div>

              <div className="p-5 bg-slate-900/90 rounded-2xl border border-slate-800 text-slate-300 text-xs leading-relaxed italic text-center">
                "Infrastructure & profile safety are the foundation. Performance mode is engaged once deliverability & verification benchmarks are consistently achieved."
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* PRICING SECTION - SAAS STYLE WITH DETAILED COMPARISON TABLES */}
      <section id="pricing" className="relative z-10 py-28 px-4 bg-slate-950 content-auto">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-blue-400 font-mono uppercase tracking-widest text-xs font-bold mb-3 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-950/60 border border-blue-500/20">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              Transparent ROI-Driven Models
            </span>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white tracking-tight">
              Pricing <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Structure</span>
            </h2>
            <p className="text-slate-400 text-base md:text-lg leading-relaxed">
              Simple, transparent pricing built for businesses of all sizes. Compare execution models and deploy the outbound engine built for your pipeline goals.
            </p>

            {/* Dynamic Plan Pricing Selection Module (USD Default - INR) */}
            <div className="mt-10 inline-flex items-center p-1.5 rounded-2xl bg-slate-900/90 border border-slate-800 backdrop-blur-md shadow-xl">
              <span className="text-xs font-mono font-bold text-slate-400 px-3 uppercase tracking-wider">Currency:</span>
              <button
                onClick={() => setCurrency('USD')}
                className={`flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all ${
                  currency === 'USD'
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <span>USD ($)</span>
                <span className="text-[10px] opacity-80 font-mono font-normal">(Default)</span>
              </button>
              <button
                onClick={() => setCurrency('INR')}
                className={`flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all ${
                  currency === 'INR'
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <span>INR (₹)</span>
              </button>
            </div>
          </div>

          {/* Top SaaS Pricing Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {/* CARD 1: Cold Email - Plan A */}
            <motion.div
              whileHover={{ y: -6 }}
              className="relative rounded-3xl border border-slate-800 bg-slate-900/60 backdrop-blur-xl p-8 flex flex-col justify-between transition-all duration-300 hover:border-cyan-500/40 hover:shadow-xl hover:shadow-cyan-950/30"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-cyan-400 bg-cyan-950/70 border border-cyan-500/20 px-3 py-1 rounded-full">
                    Cold Email • Plan A
                  </span>
                  <Mail className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Bulk Reach-outs</h3>
                <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                  Broad B2B market validation, high TAM services, low-CAC customer acquisition.
                </p>
                <div className="mb-6 pb-6 border-b border-slate-800">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-white">
                      {currency === 'USD' ? '$400' : '₹35,000'}
                    </span>
                    <span className="text-slate-400 text-xs font-medium">
                      {currency === 'USD' ? '/month' : ' INR /month'}
                    </span>
                  </div>
                  <span className="text-[11px] text-cyan-300/80 font-mono mt-1 block">5,000 Verified Contacts / mo</span>
                </div>

                <ul className="space-y-3 mb-8 text-xs text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>5,000 Verified decision-maker contacts</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>3 Secondary Domains + 20 Mailboxes</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>SPF, DKIM, DMARC Deliverability Guard</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>3-Step A/B Tested Copy Sequence</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>Apollo.io + ZeroBounce Cleaned</span>
                  </li>
                </ul>
              </div>

              <div>
                <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-xl text-[11px] text-slate-300 font-mono mb-4 text-center">
                  🎯 <strong className="text-white">3–5+</strong> Meetings Expected
                </div>
                <a
                  href={CALENDAR_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full block py-3.5 rounded-xl text-center text-xs font-bold uppercase tracking-widest bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 hover:border-cyan-500/50 transition-all shadow-md"
                >
                  Choose Plan A
                </a>
              </div>
            </motion.div>

            {/* CARD 2: Cold Email - Plan B */}
            <motion.div
              whileHover={{ y: -6 }}
              className="relative rounded-3xl border border-cyan-500/40 bg-gradient-to-b from-slate-900/90 to-slate-950/90 backdrop-blur-xl p-8 flex flex-col justify-between transition-all duration-300 hover:border-cyan-400 hover:shadow-2xl hover:shadow-cyan-500/10"
            >
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-widest shadow-lg">
                Agentic AI
              </div>

              <div>
                <div className="flex items-center justify-between mb-4 mt-1">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-cyan-300 bg-cyan-950/80 border border-cyan-500/30 px-3 py-1 rounded-full">
                    Cold Email • Plan B
                  </span>
                  <Bot className="w-5 h-5 text-cyan-300" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Agentic AI Precision</h3>
                <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                  High ACV enterprise deals, specialized agencies, extreme ICP targeting.
                </p>
                <div className="mb-6 pb-6 border-b border-slate-800">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-white">
                      {currency === 'USD' ? '$900' : '₹80,000'}
                    </span>
                    <span className="text-slate-400 text-xs font-medium">
                      {currency === 'USD' ? '/month' : ' INR /month'}
                    </span>
                  </div>
                  <span className="text-[11px] text-cyan-300 font-mono mt-1 block">5,000 Deep AI Researched Leads / mo</span>
                </div>

                <ul className="space-y-3 mb-8 text-xs text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>Trillion Parameter AI Icebreakers & Value Bombing</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>Autonomous n8n Data Enrichment Pipelines</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>Website OnPage/OffPage & LinkedIn Scraping</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>3 Dedicated Domains + 20+ Mailboxes</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>Laser-Targeted High-Yield Positive Reply Flow</span>
                  </li>
                </ul>
              </div>

              <div>
                <div className="p-3 bg-cyan-950/40 border border-cyan-500/30 rounded-xl text-[11px] text-cyan-200 font-mono mb-4 text-center">
                  🔥 <strong className="text-white">5–10+</strong> Meetings/Calls Expected
                </div>
                <a
                  href={CALENDAR_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full block py-3.5 rounded-xl text-center text-xs font-bold uppercase tracking-widest bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white transition-all shadow-lg shadow-cyan-500/25"
                >
                  Choose Plan B
                </a>
              </div>
            </motion.div>

            {/* CARD 3: LinkedIn DM - Plan A BYOM */}
            <motion.div
              whileHover={{ y: -6 }}
              className="relative rounded-3xl border border-slate-800 bg-slate-900/60 backdrop-blur-xl p-8 flex flex-col justify-between transition-all duration-300 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-950/30"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-blue-400 bg-blue-950/70 border border-blue-500/20 px-3 py-1 rounded-full">
                    LinkedIn DM • Plan A
                  </span>
                  <Linkedin className="w-5 h-5 text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">LinkedIn BYOM</h3>
                <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                  Your Message + Our Infra = Savings. (Sale Nav Killer: No Tool Subscriptions).
                </p>
                <div className="mb-6 pb-6 border-b border-slate-800">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-white">
                      {currency === 'USD' ? '$120' : '₹10,000'}
                    </span>
                    <span className="text-slate-400 text-xs font-medium">
                      {currency === 'USD' ? '/mo /profile' : ' INR /mo /profile'}
                    </span>
                  </div>
                  <span className="text-[11px] text-blue-300/80 font-mono mt-1 block">190–200 Connection Requests / Week</span>
                </div>

                <ul className="space-y-3 mb-8 text-xs text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>Deploy Your Own 3-5 Step High-Converting Copy</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>Self-Hosted Browser + Home IP Isolation (Safe)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>190–200 Targeted Weekly Connection Requests</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>30-Day Stale Request Auto-Removal Cadence</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>You Bring Copy & Manage Inbound Leads</span>
                  </li>
                </ul>
              </div>

              <div>
                <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-xl text-[11px] text-slate-300 font-mono mb-4 text-center leading-tight">
                  🛡️ <strong className="text-white">We are not benchmarking results, just Cheap and Secure Infra</strong>
                </div>
                <a
                  href={CALENDAR_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full block py-3.5 rounded-xl text-center text-xs font-bold uppercase tracking-widest bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 hover:border-blue-500/50 transition-all shadow-md"
                >
                  Start BYOM Plan
                </a>
              </div>
            </motion.div>

            {/* CARD 4: LinkedIn DM - Plan B Managed - HERO OFFERING */}
            <motion.div
              whileHover={{ y: -6 }}
              className="relative rounded-3xl border-2 border-blue-500 bg-gradient-to-b from-blue-950/40 via-slate-900/90 to-slate-950/90 backdrop-blur-xl p-8 flex flex-col justify-between transition-all duration-300 shadow-[0_0_40px_rgba(59,130,246,0.25)] ring-1 ring-blue-400/50"
            >
              {/* HERO OFFERING GLOWING BADGE */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-400 text-white text-[11px] font-black px-5 py-1.5 rounded-full uppercase tracking-widest shadow-xl flex items-center gap-1.5 border border-white/20 animate-pulse">
                <Zap className="w-3.5 h-3.5 fill-current text-yellow-300" />
                Hero Offering
              </div>

              <div>
                <div className="flex items-center justify-between mb-4 mt-1">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-cyan-300 bg-blue-950/90 border border-blue-400/40 px-3 py-1 rounded-full">
                    LinkedIn DM • Plan B
                  </span>
                  <Sparkles className="w-5 h-5 text-yellow-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">LinkedIn Managed</h3>
                <p className="text-xs text-blue-200/90 mb-6 leading-relaxed font-medium">
                  For People who Never closed Business from LinkedIn. Full 1:1 Value Bombing & Calendar Booking.
                </p>
                <div className="mb-6 pb-6 border-b border-blue-900/40">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-white">
                      {currency === 'USD' ? '$350' : '₹25,000'}
                    </span>
                    <span className="text-slate-300 text-xs font-medium">
                      {currency === 'USD' ? '/mo /profile' : ' INR /mo /profile'}
                    </span>
                  </div>
                  <span className="text-[11px] text-blue-300/80 font-mono mt-1 block">Full 1:1 Copywriting & Booking</span>
                </div>

                <ul className="space-y-3 mb-8 text-xs text-slate-200">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5 font-bold" />
                    <span>1:1 Prospect Research & Profile Context Enrichment</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5 font-bold" />
                    <span>Profile-Specific 'Value Bombing' Custom Copy</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5 font-bold" />
                    <span>Everything in Plan A (Infrastructure & Environment)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5 font-bold" />
                    <span>Lead Qualification, Reply Management & Discovery</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5 font-bold" />
                    <span>Case Studies Sharing & Direct Meeting Scheduling</span>
                  </li>
                </ul>
              </div>

              <div>
                <div className="p-3 bg-blue-950/80 border border-blue-400/40 rounded-xl text-[11px] text-cyan-200 font-mono mb-4 text-center">
                  🚀 <strong className="text-white">3–5+</strong> Expected meeting booked
                </div>
                <a
                  href={CALENDAR_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full block py-3.5 rounded-xl text-center text-xs font-black uppercase tracking-widest bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white transition-all shadow-xl shadow-blue-600/40 border border-blue-300/30"
                >
                  Claim Hero Offering
                </a>
              </div>
            </motion.div>
          </div>

          {/* Toggle Features Comparison Pill (Instantly SaaS Reference style) */}
          <div className="flex justify-center mb-16">
            <button
              onClick={() => setShowFeatureMatrix(!showFeatureMatrix)}
              className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-slate-900 border border-slate-700 hover:border-slate-500 text-xs md:text-sm font-bold text-white transition-all shadow-lg hover:shadow-blue-500/10"
            >
              {showFeatureMatrix ? 'Hide Features Comparison' : 'Show Features Comparison'}
              {showFeatureMatrix ? <ChevronUp className="w-4 h-4 text-blue-400" /> : <ChevronDown className="w-4 h-4 text-blue-400" />}
            </button>
          </div>

          {/* SAAS FEATURE COMPARISON MATRIX TABLES */}
          <AnimatePresence>
            {showFeatureMatrix && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4 }}
                className="space-y-20 overflow-hidden"
              >
                {/* ═══════════════════════════════════════════════════════════════
                    TABLE 1: COLD EMAIL PLANS DETAILED COMPARISON MATRIX
                ═══════════════════════════════════════════════════════════════ */}
                <div className="bg-slate-950 border border-cyan-500/20 rounded-3xl p-6 md:p-10 shadow-2xl backdrop-blur-xl">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-800">
                    <div>
                      <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold block mb-1">
                        Table 1 • Cold Email Solutions
                      </span>
                      <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                        Cold Email Plans Comparison
                      </h3>
                    </div>
                    <div className="text-xs text-slate-400 font-mono">
                      Comparing <span className="text-white font-bold">Plan A (Bulk)</span> vs <span className="text-cyan-400 font-bold">Plan B (Agentic AI)</span>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs md:text-sm">
                      <thead>
                        <tr className="border-b border-slate-800 text-slate-400">
                          <th className="pb-4 pt-2 font-mono uppercase tracking-wider text-xs w-2/5">Capabilities & Deliverables</th>
                          <th className="pb-4 pt-2 font-bold text-center text-white bg-slate-900/70 rounded-t-xl px-4 w-[30%]">
                            <span className="text-cyan-400 block text-[11px] font-mono font-normal">Plan A</span>
                            Bulk Reach-outs ({currency === 'USD' ? '$400/mo' : '35,000 INR/mo'})
                          </th>
                          <th className="pb-4 pt-2 font-bold text-center text-white bg-cyan-950/40 border-t border-x border-cyan-500/30 rounded-t-xl px-4 w-[30%]">
                            <span className="text-cyan-300 block text-[11px] font-mono font-normal">Plan B</span>
                            Agentic AI Precision ({currency === 'USD' ? '$900/mo' : '80,000 INR/mo'})
                          </th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-slate-800/60">
                        {/* CATEGORY: VOLUME & INFRASTRUCTURE */}
                        <tr className="bg-slate-900/80">
                          <td colSpan={3} className="py-3 px-3 font-bold text-xs uppercase tracking-wider text-cyan-400 font-mono">
                            📦 Volume & Sending Infrastructure
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">Verified Decision Maker Contacts</td>
                          <td className="py-3.5 px-3 text-center text-slate-300 font-mono">5,000 Contacts / mo</td>
                          <td className="py-3.5 px-3 text-center text-cyan-300 font-mono font-bold bg-cyan-950/20">5,000 Contacts / mo</td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">Sending Mailboxes Configured</td>
                          <td className="py-3.5 px-3 text-center text-slate-300 font-mono">20 Mailboxes</td>
                          <td className="py-3.5 px-3 text-center text-cyan-300 font-mono font-bold bg-cyan-950/20">20+ Mailboxes</td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">Secondary Domains Purchased & Set Up</td>
                          <td className="py-3.5 px-3 text-center text-slate-300 font-mono">3 Custom Domains</td>
                          <td className="py-3.5 px-3 text-center text-cyan-300 font-mono font-bold bg-cyan-950/20">3 Custom Domains</td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">Automated Inbox Warmup & Ramp-up (7–14 Days)</td>
                          <td className="py-3.5 px-3 text-center text-green-400">
                            <CheckCircle className="w-4 h-4 mx-auto inline" />
                          </td>
                          <td className="py-3.5 px-3 text-center text-green-400 bg-cyan-950/20">
                            <CheckCircle className="w-4 h-4 mx-auto inline" />
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">DNS Deliverability Guard (SPF, DKIM, DMARC, MX)</td>
                          <td className="py-3.5 px-3 text-center text-green-400">
                            <CheckCircle className="w-4 h-4 mx-auto inline" />
                          </td>
                          <td className="py-3.5 px-3 text-center text-green-400 bg-cyan-950/20">
                            <CheckCircle className="w-4 h-4 mx-auto inline" />
                          </td>
                        </tr>

                        {/* CATEGORY: DATA & ICP TARGETING */}
                        <tr className="bg-slate-900/80">
                          <td colSpan={3} className="py-3 px-3 font-bold text-xs uppercase tracking-wider text-cyan-400 font-mono">
                            🎯 Data Sourcing & ICP Filtering
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">B2B Database Sourcing</td>
                          <td className="py-3.5 px-3 text-center text-slate-300 font-mono">Apollo.io Database</td>
                          <td className="py-3.5 px-3 text-center text-cyan-300 font-mono bg-cyan-950/20">Apollo.io + Multi-Source</td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">Real-time Email Verification</td>
                          <td className="py-3.5 px-3 text-center text-slate-300 font-mono">ZeroBounce Cleaned</td>
                          <td className="py-3.5 px-3 text-center text-cyan-300 font-mono bg-cyan-950/20">ZeroBounce Cleaned</td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">Target ICP Persona Segmentation</td>
                          <td className="py-3.5 px-3 text-center text-slate-300">Standard ICP Filters</td>
                          <td className="py-3.5 px-3 text-center text-cyan-300 font-bold bg-cyan-950/20">Extreme ICP Deep Segment</td>
                        </tr>

                        {/* CATEGORY: AI & RESEARCH */}
                        <tr className="bg-slate-900/80">
                          <td colSpan={3} className="py-3 px-3 font-bold text-xs uppercase tracking-wider text-cyan-400 font-mono">
                            🤖 AI Research & Hyper-Personalization
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">Trillion Parameter AI Personalization Engine</td>
                          <td className="py-3.5 px-3 text-center text-slate-600">
                            <Minus className="w-4 h-4 mx-auto inline" />
                          </td>
                          <td className="py-3.5 px-3 text-center text-cyan-400 font-bold bg-cyan-950/20">
                            <span className="inline-flex items-center gap-1"><Sparkles className="w-3.5 h-3.5" /> Included</span>
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">Autonomous n8n Enrichment Pipelines</td>
                          <td className="py-3.5 px-3 text-center text-slate-600">
                            <Minus className="w-4 h-4 mx-auto inline" />
                          </td>
                          <td className="py-3.5 px-3 text-center text-cyan-400 font-bold bg-cyan-950/20">
                            <CheckCircle className="w-4 h-4 mx-auto inline" />
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">Website OnPage & OffPage Web Scraping</td>
                          <td className="py-3.5 px-3 text-center text-slate-600">
                            <Minus className="w-4 h-4 mx-auto inline" />
                          </td>
                          <td className="py-3.5 px-3 text-center text-cyan-400 font-bold bg-cyan-950/20">
                            <CheckCircle className="w-4 h-4 mx-auto inline" />
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">Personal & Company LinkedIn Profile Scraping</td>
                          <td className="py-3.5 px-3 text-center text-slate-600">
                            <Minus className="w-4 h-4 mx-auto inline" />
                          </td>
                          <td className="py-3.5 px-3 text-center text-cyan-400 font-bold bg-cyan-950/20">
                            <CheckCircle className="w-4 h-4 mx-auto inline" />
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">Profile-Specific 'Value Bombing' Dynamic Logic</td>
                          <td className="py-3.5 px-3 text-center text-slate-600">
                            <Minus className="w-4 h-4 mx-auto inline" />
                          </td>
                          <td className="py-3.5 px-3 text-center text-cyan-400 font-bold bg-cyan-950/20">
                            <CheckCircle className="w-4 h-4 mx-auto inline" />
                          </td>
                        </tr>

                        {/* CATEGORY: OUTCOMES & COMMERCIALS */}
                        <tr className="bg-slate-900/80">
                          <td colSpan={3} className="py-3 px-3 font-bold text-xs uppercase tracking-wider text-cyan-400 font-mono">
                            📈 Outcomes, Stack & Commercials
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">Copywriting Sequence Architecture</td>
                          <td className="py-3.5 px-3 text-center text-slate-300 font-mono">3-Step A/B Tested</td>
                          <td className="py-3.5 px-3 text-center text-cyan-300 font-mono bg-cyan-950/20">3-Step AI Laser-Targeted</td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">Software Stack Included (No Extra Subscriptions)</td>
                          <td className="py-3.5 px-3 text-center text-slate-300 text-xs">Instantly, Apollo.io, ZeroBounce</td>
                          <td className="py-3.5 px-3 text-center text-cyan-300 text-xs bg-cyan-950/20">Instantly, Apollo, ZeroBounce, n8n, AI Models</td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">Expected Meeting / Call Conversions</td>
                          <td className="py-3.5 px-3 text-center text-white font-mono font-bold">3–5+ Meetings / mo</td>
                          <td className="py-3.5 px-3 text-center text-green-400 font-mono font-extrabold bg-cyan-950/20">5–10+ Meetings / Calls</td>
                        </tr>
                        <tr>
                          <td className="py-4 px-3 text-slate-300 font-bold">Monthly Retainer</td>
                          <td className="py-4 px-3 text-center text-white font-bold text-lg">
                            {currency === 'USD' ? '$400 / month' : '35,000 INR / month'}
                          </td>
                          <td className="py-4 px-3 text-center text-cyan-300 font-extrabold text-lg bg-cyan-950/30">
                            {currency === 'USD' ? '$900 / month' : '80,000 INR / month'}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* ═══════════════════════════════════════════════════════════════
                    TABLE 2: LINKEDIN DM PLANS DETAILED COMPARISON MATRIX
                ═══════════════════════════════════════════════════════════════ */}
                <div className="bg-slate-950 border-2 border-blue-500/50 rounded-3xl p-6 md:p-10 shadow-[0_0_50px_rgba(59,130,246,0.15)] backdrop-blur-xl relative">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-800">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-[10px] font-black uppercase tracking-widest mb-2">
                        <Zap className="w-3 h-3 fill-current text-yellow-400" />
                        LinkedIn Outreach Category
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight flex items-center gap-2">
                        LinkedIn DM Plans Comparison
                      </h3>
                    </div>
                    <div className="text-xs text-slate-400 font-mono">
                      Comparing <span className="text-slate-300 font-bold">Plan A (BYOM)</span> vs <span className="text-blue-400 font-bold">Plan B (Managed - Hero)</span>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs md:text-sm">
                      <thead>
                        <tr className="border-b border-slate-800 text-slate-400">
                          <th className="pb-4 pt-2 font-mono uppercase tracking-wider text-xs w-2/5">Capabilities & Deliverables</th>
                          <th className="pb-4 pt-2 font-bold text-center text-white bg-slate-900/70 rounded-t-xl px-4 w-[30%]">
                            <span className="text-blue-400 block text-[11px] font-mono font-normal">Plan A</span>
                            LinkedIn BYOM ({currency === 'USD' ? '$120/mo' : '10,000 INR/mo'})
                          </th>
                          <th className="pb-4 pt-2 font-bold text-center text-white bg-blue-950/60 border-t-2 border-x-2 border-blue-500 rounded-t-xl px-4 w-[30%] relative">
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[9px] font-black px-3 py-0.5 rounded-full uppercase tracking-wider">
                              Hero Offering
                            </div>
                            <span className="text-cyan-300 block text-[11px] font-mono font-normal mt-1">Plan B</span>
                            LinkedIn Managed ({currency === 'USD' ? '$350/mo' : '25,000 INR/mo'})
                          </th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-slate-800/60">
                        {/* CATEGORY: CADENCE & PROFILE SAFETY */}
                        <tr className="bg-slate-900/80">
                          <td colSpan={3} className="py-3 px-3 font-bold text-xs uppercase tracking-wider text-blue-400 font-mono">
                            ⚡ Connection Cadence & Profile Safety
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">Weekly Targeted Connection Requests</td>
                          <td className="py-3.5 px-3 text-center text-slate-300 font-mono font-bold">190–200 / week / profile</td>
                          <td className="py-3.5 px-3 text-center text-blue-300 font-mono font-bold bg-blue-950/30">190–200 / week / profile</td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">Sales Navigator Subscription Required</td>
                          <td className="py-3.5 px-3 text-center text-green-400 font-mono text-xs">No ($0 Extra Cost)</td>
                          <td className="py-3.5 px-3 text-center text-green-400 font-mono text-xs bg-blue-950/30">No ($0 Extra Cost)</td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">Third-Party Automation Tool Fees</td>
                          <td className="py-3.5 px-3 text-center text-green-400 font-mono text-xs">$0 (Included in Plan)</td>
                          <td className="py-3.5 px-3 text-center text-green-400 font-mono text-xs bg-blue-950/30">$0 (Included in Plan)</td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">Self-Hosted Browser Automation Architecture</td>
                          <td className="py-3.5 px-3 text-center text-green-400">
                            <CheckCircle className="w-4 h-4 mx-auto inline" />
                          </td>
                          <td className="py-3.5 px-3 text-center text-green-400 bg-blue-950/30">
                            <CheckCircle className="w-4 h-4 mx-auto inline" />
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">Home IP Proxy Isolation (Out of India Safe)</td>
                          <td className="py-3.5 px-3 text-center text-green-400">
                            <CheckCircle className="w-4 h-4 mx-auto inline" />
                          </td>
                          <td className="py-3.5 px-3 text-center text-green-400 bg-blue-950/30">
                            <CheckCircle className="w-4 h-4 mx-auto inline" />
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">30-Day Stale Connection Request Auto-Cleanup</td>
                          <td className="py-3.5 px-3 text-center text-green-400">
                            <CheckCircle className="w-4 h-4 mx-auto inline" />
                          </td>
                          <td className="py-3.5 px-3 text-center text-green-400 bg-blue-950/30">
                            <CheckCircle className="w-4 h-4 mx-auto inline" />
                          </td>
                        </tr>

                        {/* CATEGORY: MESSAGING & VALUE BOMBING */}
                        <tr className="bg-slate-900/80">
                          <td colSpan={3} className="py-3 px-3 font-bold text-xs uppercase tracking-wider text-blue-400 font-mono">
                            ✍️ Messaging Strategy & Value-Bombing
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">Messaging Copy Sourcing</td>
                          <td className="py-3.5 px-3 text-center text-slate-300">Client Brings Own Copy (3-5 Steps)</td>
                          <td className="py-3.5 px-3 text-center text-cyan-300 font-bold bg-blue-950/30">Senior B2B Copywriters + AI Crafting</td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">1:1 Prospect Research & Profile Context</td>
                          <td className="py-3.5 px-3 text-center text-slate-600">
                            <Minus className="w-4 h-4 mx-auto inline" />
                          </td>
                          <td className="py-3.5 px-3 text-center text-green-400 font-bold bg-blue-950/30">
                            <CheckCircle className="w-4 h-4 mx-auto inline" />
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">Profile-Specific 'Value Bombing' Logics</td>
                          <td className="py-3.5 px-3 text-center text-slate-600">
                            <Minus className="w-4 h-4 mx-auto inline" />
                          </td>
                          <td className="py-3.5 px-3 text-center text-green-400 font-bold bg-blue-950/30">
                            <CheckCircle className="w-4 h-4 mx-auto inline" />
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">Enrichment (Website-LinkedIn Integration)</td>
                          <td className="py-3.5 px-3 text-center text-slate-600">
                            <Minus className="w-4 h-4 mx-auto inline" />
                          </td>
                          <td className="py-3.5 px-3 text-center text-green-400 font-bold bg-blue-950/30">
                            <CheckCircle className="w-4 h-4 mx-auto inline" />
                          </td>
                        </tr>

                        {/* CATEGORY: LEAD QUALIFICATION & BOOKING */}
                        <tr className="bg-slate-900/80">
                          <td colSpan={3} className="py-3 px-3 font-bold text-xs uppercase tracking-wider text-blue-400 font-mono">
                            💬 Inbox Management & Meeting Booking
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">Inbox Monitoring & Reply Handling</td>
                          <td className="py-3.5 px-3 text-center text-slate-400 text-xs">Client Managed</td>
                          <td className="py-3.5 px-3 text-center text-cyan-300 font-bold bg-blue-950/30">Fully Managed by BLGS</td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">Initial Interest Discovery & Qualification</td>
                          <td className="py-3.5 px-3 text-center text-slate-400 text-xs">Client Managed</td>
                          <td className="py-3.5 px-3 text-center text-cyan-300 font-bold bg-blue-950/30">Handled by BLGS Specialist</td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">Company Details & Case Studies Injection</td>
                          <td className="py-3.5 px-3 text-center text-slate-600">
                            <Minus className="w-4 h-4 mx-auto inline" />
                          </td>
                          <td className="py-3.5 px-3 text-center text-green-400 font-bold bg-blue-950/30">
                            <CheckCircle className="w-4 h-4 mx-auto inline" />
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">Direct Calendar Meeting Scheduling</td>
                          <td className="py-3.5 px-3 text-center text-slate-600">
                            <Minus className="w-4 h-4 mx-auto inline" />
                          </td>
                          <td className="py-3.5 px-3 text-center text-green-400 font-bold bg-blue-950/30">
                            <span className="inline-flex items-center gap-1 text-green-400"><Check className="w-4 h-4" /> Direct Calendar Handoff</span>
                          </td>
                        </tr>

                        {/* CATEGORY: TECH STACK & BENCHMARKS */}
                        <tr className="bg-slate-900/80">
                          <td colSpan={3} className="py-3 px-3 font-bold text-xs uppercase tracking-wider text-blue-400 font-mono">
                            🛠️ Tech Stack & Performance Benchmarks
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">Tech Stack Included</td>
                          <td className="py-3.5 px-3 text-center text-slate-300 text-xs">Cloud Automation, Proxy Isolation, Webhook Routing</td>
                          <td className="py-3.5 px-3 text-center text-cyan-300 text-xs bg-blue-950/30">Sales Nav, Scraper, n8n, AI, Tracking (DB-Leads-Meeting)</td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">Expected Connection Acceptance Rate</td>
                          <td className="py-3.5 px-3 text-center text-slate-500 font-mono text-xs">No Benchmark (Client Copy Dependent)</td>
                          <td className="py-3.5 px-3 text-center text-cyan-300 font-mono font-bold bg-blue-950/30">30–40%</td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">Expected Reply Rate</td>
                          <td className="py-3.5 px-3 text-center text-slate-500 font-mono text-xs">No Benchmark (Client Copy Dependent)</td>
                          <td className="py-3.5 px-3 text-center text-cyan-300 font-mono font-bold bg-blue-950/30">10–15% (3X vs Email)</td>
                        </tr>
                        <tr>
                          <td className="py-3.5 px-3 text-slate-300 font-medium">Expected Meetings / Booked Calls</td>
                          <td className="py-3.5 px-3 text-center text-slate-400 font-mono text-xs leading-tight">We are not benchmarking results, just Cheap and Secure Infra</td>
                          <td className="py-3.5 px-3 text-center text-green-400 font-mono font-extrabold bg-blue-950/30">3–5+ Expected meeting booked</td>
                        </tr>
                        <tr>
                          <td className="py-4 px-3 text-slate-300 font-bold">Monthly Investment</td>
                          <td className="py-4 px-3 text-center text-white font-bold text-lg">
                            {currency === 'USD' ? '$120 / mo / profile' : '10,000 INR / mo / profile'}
                          </td>
                          <td className="py-4 px-3 text-center text-cyan-300 font-extrabold text-lg bg-blue-950/40">
                            {currency === 'USD' ? '$350 / mo / profile' : '25,000 INR / mo / profile'}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* COST CALCULATOR CTA SECTION */}
      <section className="relative z-10 py-28 bg-slate-900 border-t border-slate-800 content-auto">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Curious about the real cost of DIY?
          </h2>
          <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">
            Compare the raw software infrastructure costs of building a "Do It Yourself" cold outreach system versus hiring our managed service.
          </p>
          <button 
            onClick={() => {
              setCalculatorOpen(true);
              window.scrollTo(0, 0);
            }}
            className="mx-auto px-10 py-5 bg-slate-800 border border-slate-700 rounded-2xl text-sm font-bold text-white hover:bg-slate-700 hover:border-blue-500 transition-all uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl hover:shadow-blue-500/20"
          >
            <Calculator className="w-5 h-5 text-blue-400" /> Compare DIY vs BLGS Costs
          </button>
        </div>
      </section>

      {/* FAQ SECTION */}
      <FAQSection />

      <footer className="relative z-10 border-t border-slate-800 py-20 bg-slate-950">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ORGANIZATION_SCHEMA }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: LOCAL_BUSINESS_SCHEMA }} />
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-center md:text-left flex flex-col items-center md:items-start">
             <div className="mb-8 group flex items-center gap-4">
               <Logo className="h-20 w-auto opacity-90 group-hover:opacity-100 transition-opacity" />
               <div className="flex flex-col text-left">
                 <span className="font-bold text-xl tracking-tight text-white">Business Lead</span>
                 <span className="text-[10px] font-medium tracking-[0.3em] text-blue-500 uppercase">Generation Service</span>
               </div>
             </div>
             <div className="text-sm text-slate-500 font-medium">
               <p className="mb-6 text-slate-300">info@business-lead-generation-service.com</p>
               <div className="text-[10px] uppercase tracking-widest opacity-50">© 2025 BLG Services. All rights reserved.</div>
             </div>
          </div>
          
          <div className="flex gap-6 items-center">
            <a 
              href={LINKEDIN_PAGE} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500 transition-all hover:scale-110 active:scale-90"
              data-hover="true"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a 
              href="mailto:info@business-lead-generation-service.com"
              className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500 transition-all hover:scale-110 active:scale-90"
              data-hover="true"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a 
              href="#" 
              className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500 transition-all hover:scale-110 active:scale-90"
              data-hover="true"
            >
              <Shield className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md cursor-auto"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-slate-900 border border-slate-700 overflow-hidden flex flex-col md:flex-row shadow-[0_0_50px_rgba(0,0,0,0.5)] rounded-3xl group/modal"
            >
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-6 right-6 z-20 p-2.5 rounded-full bg-black/40 text-white hover:bg-white hover:text-black transition-all"
                data-hover="true"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Image Side */}
              <div className="w-full md:w-2/5 min-h-[260px] md:min-h-full relative overflow-hidden bg-slate-800 flex flex-col justify-end">
                 {selectedService.writtenBadge ? (
                   <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 flex items-center justify-center p-6">
                     <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.12)_1px,transparent_1px)] bg-[size:20px_20px]" />
                     <div className="relative z-10 text-center px-5 py-4 rounded-2xl border border-cyan-500/50 bg-slate-900/80 backdrop-blur-md shadow-[0_0_35px_rgba(6,182,212,0.3)]">
                       <span className="text-[11px] font-mono font-black uppercase tracking-[0.25em] text-cyan-400 block mb-1">
                         DISRUPTIVE OUTREACH
                       </span>
                       <span className="text-3xl md:text-4xl font-black tracking-tight text-white drop-shadow-[0_0_15px_rgba(59,130,246,0.8)]">
                         {selectedService.writtenBadge}
                       </span>
                     </div>
                   </div>
                 ) : (
                   <img 
                      src={selectedService.image} 
                      alt={selectedService.name} 
                      className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay group-hover/modal:scale-110 transition-transform duration-700"
                    />
                 )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
                  <div className="relative z-10 p-8">
                     <div className="text-blue-400 font-mono text-xs font-black uppercase tracking-widest mb-2 px-3 py-1 bg-blue-900/60 rounded-full border border-blue-500/30 inline-block">{selectedService.category}</div>
                     <div className="text-2xl md:text-3xl font-bold text-white tracking-tight leading-tight">{selectedService.name}</div>
                  </div>
              </div>

              {/* Content Side */}
              <div className="w-full md:w-3/5 p-8 md:p-12 flex flex-col justify-center max-h-[85vh] overflow-y-auto">
                  <h3 className="text-xs font-black text-blue-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Zap className="w-4 h-4 fill-current" /> Core Strategy
                  </h3>
                  <p className="text-lg md:text-xl text-slate-200 font-medium mb-6 leading-relaxed">
                    {selectedService.description}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="p-4 rounded-2xl bg-slate-800/70 border border-slate-700">
                       <div className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">Key Metric</div>
                       <div className="text-white font-bold text-sm leading-snug">{selectedService.highlight}</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-800/70 border border-slate-700">
                       <div className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">Efficiency</div>
                       <div className="text-green-400 font-bold text-sm flex items-center gap-1.5 tracking-tight">
                         {SERVICE_DETAILS_DATA[selectedService.id]?.efficiency || '3-5+ meetings Expected'}
                       </div>
                    </div>
                  </div>

                  {/* Expandable Specifications / More Details */}
                  <AnimatePresence>
                    {showMoreDetails && SERVICE_DETAILS_DATA[selectedService.id] && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mb-6 p-5 rounded-2xl bg-slate-950/80 border border-slate-700/80 text-xs overflow-hidden"
                      >
                        <div className="text-cyan-400 font-mono font-bold uppercase tracking-widest text-[11px] mb-3 flex items-center gap-2">
                          <Info className="w-3.5 h-3.5" /> Technical Scope & Deliverables
                        </div>
                        <ul className="space-y-2 mb-3">
                          {SERVICE_DETAILS_DATA[selectedService.id].deliverables.map((item, idx) => (
                            <li key={idx} className="text-slate-300 flex items-start gap-2">
                              <CheckCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="pt-2 border-t border-slate-800/80 text-slate-400">
                          <span className="font-bold text-slate-300">Stack: </span>
                          {SERVICE_DETAILS_DATA[selectedService.id].techStack}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="flex flex-wrap items-center gap-3">
                    <a 
                      href={CALENDAR_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-blue-600 text-white py-3.5 px-7 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/25 no-underline flex items-center gap-2"
                      data-hover="true"
                    >
                      Discuss Plan <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                    
                    <button
                      onClick={() => setShowMoreDetails(prev => !prev)}
                      className="bg-slate-800 border border-slate-700 text-slate-200 py-3.5 px-6 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-slate-700 hover:text-white transition-all flex items-center gap-2"
                      data-hover="true"
                    >
                      <Info className="w-3.5 h-3.5 text-cyan-400" />
                      {showMoreDetails ? 'Hide Details' : 'More Details'}
                    </button>
                  </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      </>
      )}
    </div>
  );
};

export default App;