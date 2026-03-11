import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, X, ExternalLink, Send, Github, Linkedin, Calendar, MapPin, Award } from 'lucide-react';
// Hero portrait removed — Unicorn WebGL background IS the portrait
import UnicornHeroBackground from '@/components/UnicornHeroBackground';

import {
  heroShiftVariants,
  heroContainerVariants,
  heroChildVariants,
  panelVariants,
  panelMobileVariants,
  modalBackdropVariants,
  modalContentVariants,
  panelContentVariants,
  panelItemVariants,
  pulseVariants,
} from '@/lib/motionVariants';

/* ═══════════════════════════════════════════
   TYPES
   ═══════════════════════════════════════════ */

type PanelType = 'about' | 'projects' | 'experience' | 'certifications' | null;

/* ═══════════════════════════════════════════
   STATIC DATA
   ═══════════════════════════════════════════ */

const NAV_ITEMS: { id: PanelType; label: string }[] = [
  { id: 'about', label: 'About Me' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
];

const PROJECTS = [
  {
    title: 'Enterprise AI ERP/CRM',
    impact: 'Built a cloud-native ERP system with real-time AI inference, handling 10K+ concurrent users across microservices.',
    tech: 'AWS · .NET 8 · RabbitMQ · Redis · PyTorch',
  },
  {
    title: 'ML Currency Intelligence',
    impact: 'Predictive forex engine using reinforcement learning, achieving 12% better returns than baseline ARIMA models.',
    tech: 'Python · TensorFlow · FastAPI · PostgreSQL',
  },
  {
    title: 'AI Customer Service Agent',
    impact: 'Autonomous support agent with RAG pipeline, reducing ticket resolution time by 60% across enterprise clients.',
    tech: 'LangChain · GPT-4 · ChromaDB · React',
  },
];

const EXPERIENCE = [
  {
    role: 'Recruitment Data Specialist',
    company: 'Department for Work and Pensions (DWP)',
    period: 'Oct 2024 – Present',
    location: 'London, UK',
    desc: 'Automated labour market reporting with Python and SQL. Designed Power BI dashboards tracking performance KPIs across government agencies.',
  },
  {
    role: 'Generative AI Specialist',
    company: 'Pareto.AI',
    period: 'Jun 2025 – Oct 2025',
    location: 'London, UK',
    desc: 'Built LLM-based chatbots using LangChain, RAG, and vector databases. Optimized prompt engineering for 40% improvement in response quality.',
  },
  {
    role: 'Junior ML Engineer',
    company: 'Mars Inno India',
    period: 'Mar 2020 – Mar 2022',
    location: 'Visakhapatnam, India',
    desc: 'Built predictive models for customer churn and sales forecasting. Created interactive dashboards for stakeholder reporting.',
  },
];

const CERTIFICATIONS = [
  { title: 'Azure Enterprise Data Analyst', issuer: 'Microsoft' },
  { title: 'AWS Data Analytics Specialty', issuer: 'Amazon Web Services' },
  { title: 'IBM Applied AI Professional', issuer: 'IBM' },
  { title: 'ITIL Foundation', issuer: 'PeopleCert' },
];

/* ═══════════════════════════════════════════
   PANELS
   ═══════════════════════════════════════════ */

function AboutPanel() {
  return (
    <motion.div variants={panelContentVariants} initial="hidden" animate="visible" className="space-y-6">
      <motion.h2 variants={panelItemVariants} className="text-2xl font-bold text-foreground">
        About Me
      </motion.h2>
      <motion.div variants={panelItemVariants} className="w-12 h-px bg-gradient-to-r from-primary to-transparent" />
      <motion.p variants={panelItemVariants} className="text-muted-foreground leading-relaxed">
        I architect intelligent systems at the intersection of machine learning, real-time infrastructure, and enterprise scale. My work spans from reinforcement learning engines to production RAG pipelines — systems that don't just process data, but reason through it.
      </motion.p>
      <motion.p variants={panelItemVariants} className="text-muted-foreground leading-relaxed">
        With a foundation in data engineering and a specialization in generative AI, I've built systems for government agencies, fintech platforms, and autonomous agents. Every system I build is designed for one thing: <span className="text-primary font-medium">precision under pressure</span>.
      </motion.p>
      <motion.p variants={panelItemVariants} className="text-muted-foreground leading-relaxed">
        Currently focused on enterprise GenAI integration, LLM evaluation frameworks, and real-time ML inference pipelines. I believe the best AI systems are invisible — they work so well, you forget they're there.
      </motion.p>
      <motion.div variants={panelItemVariants} className="flex items-center gap-4 pt-4">
        <a href="https://www.linkedin.com/in/naga-sri-ram-kochetti-72a464189/" target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-primary transition-colors">
          <Linkedin className="h-4 w-4" /> LinkedIn
        </a>
        <a href="https://github.com/nagasriramnani" target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-primary transition-colors">
          <Github className="h-4 w-4" /> GitHub
        </a>
      </motion.div>
    </motion.div>
  );
}

function ProjectsPanel() {
  return (
    <motion.div variants={panelContentVariants} initial="hidden" animate="visible" className="space-y-6">
      <motion.h2 variants={panelItemVariants} className="text-2xl font-bold text-foreground">
        Featured Projects
      </motion.h2>
      <motion.div variants={panelItemVariants} className="w-12 h-px bg-gradient-to-r from-primary to-transparent" />

      {PROJECTS.map((project, i) => (
        <motion.div
          key={i}
          variants={panelItemVariants}
          className="p-5 rounded-lg border border-[rgba(0,229,255,0.08)] bg-[rgba(6,8,15,0.5)] hover:border-[rgba(0,229,255,0.2)] transition-all group"
        >
          <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors mb-2">
            {project.title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed mb-3">
            {project.impact}
          </p>
          <p className="text-[11px] font-mono text-primary/60">
            {project.tech}
          </p>
        </motion.div>
      ))}

      <motion.div variants={panelItemVariants}>
        <a
          href="https://github.com/nagasriramnani"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-mono text-primary hover:text-primary/80 transition-colors pt-2"
        >
          <ExternalLink className="h-4 w-4" />
          More Projects on GitHub
        </a>
      </motion.div>
    </motion.div>
  );
}

function ExperiencePanel() {
  return (
    <motion.div variants={panelContentVariants} initial="hidden" animate="visible" className="space-y-6">
      <motion.h2 variants={panelItemVariants} className="text-2xl font-bold text-foreground">
        Experience
      </motion.h2>
      <motion.div variants={panelItemVariants} className="w-12 h-px bg-gradient-to-r from-primary to-transparent" />

      <div className="relative">
        {/* Vertical timeline line */}
        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-primary/40 via-primary/15 to-transparent" />

        <div className="space-y-8">
          {EXPERIENCE.map((exp, i) => (
            <motion.div key={i} variants={panelItemVariants} className="relative pl-8">
              {/* Node dot */}
              <div className="absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full border-2 border-primary/50 bg-[#06080F] flex items-center justify-center">
                <div className="w-[5px] h-[5px] rounded-full bg-primary" />
              </div>

              <h3 className="text-base font-bold text-foreground">{exp.role}</h3>
              <p className="text-sm text-primary/80 font-medium mb-1">{exp.company}</p>
              <div className="flex items-center gap-3 text-[11px] text-muted-foreground font-mono mb-2">
                <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{exp.period}</span>
                <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{exp.location}</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{exp.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function CertificationsPanel() {
  return (
    <motion.div variants={panelContentVariants} initial="hidden" animate="visible" className="space-y-6">
      <motion.h2 variants={panelItemVariants} className="text-2xl font-bold text-foreground">
        Certifications
      </motion.h2>
      <motion.div variants={panelItemVariants} className="w-12 h-px bg-gradient-to-r from-primary to-transparent" />

      <div className="grid grid-cols-1 gap-4">
        {CERTIFICATIONS.map((cert, i) => (
          <motion.div
            key={i}
            variants={panelItemVariants}
            className="flex items-start gap-4 p-4 rounded-lg border border-[rgba(0,229,255,0.08)] bg-[rgba(6,8,15,0.5)] hover:border-[rgba(0,229,255,0.2)] transition-all"
          >
            <div className="p-2 rounded-md bg-primary/5 border border-primary/10 flex-shrink-0">
              <Award className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-foreground">{cert.title}</h3>
              <p className="text-[11px] font-mono text-muted-foreground mt-0.5">{cert.issuer}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════
   CONTACT MODAL
   ═══════════════════════════════════════════ */

function ContactModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailto = `mailto:nagasriramkochetti@gmail.com?subject=Contact from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(formData.message + '\n\nFrom: ' + formData.email)}`;
    window.open(mailto, '_blank');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center px-4">
          <motion.div
            variants={modalBackdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />
          <motion.div
            variants={modalContentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative w-full max-w-md rounded-xl overflow-hidden border border-[rgba(0,229,255,0.1)] bg-[rgba(10,15,25,0.95)] backdrop-blur-xl shadow-[0_0_40px_rgba(0,229,255,0.06)] p-8"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 rounded-md text-muted-foreground hover:text-primary transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            <h2 className="text-xl font-bold text-foreground mb-1">Get in Touch</h2>
            <p className="text-xs font-mono text-muted-foreground mb-6">Let's build something intelligent.</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-[11px] font-mono text-muted-foreground uppercase tracking-wider block mb-1.5">Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full bg-[rgba(6,8,15,0.8)] border border-[rgba(0,229,255,0.1)] rounded-md px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary/40 transition-colors font-mono"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="text-[11px] font-mono text-muted-foreground uppercase tracking-wider block mb-1.5">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full bg-[rgba(6,8,15,0.8)] border border-[rgba(0,229,255,0.1)] rounded-md px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary/40 transition-colors font-mono"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="text-[11px] font-mono text-muted-foreground uppercase tracking-wider block mb-1.5">Message</label>
                <textarea
                  required
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  className="w-full bg-[rgba(6,8,15,0.8)] border border-[rgba(0,229,255,0.1)] rounded-md px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary/40 transition-colors resize-none font-mono"
                  placeholder="What are you building?"
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-primary text-[#06080F] font-bold text-sm py-2.5 rounded-md hover:bg-primary/90 transition-colors"
              >
                <Send className="h-4 w-4" />
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ═══════════════════════════════════════════
   MAIN: SINGLE-FRAME INTERFACE
   ═══════════════════════════════════════════ */

const PANEL_COMPONENTS: Record<string, React.FC> = {
  about: AboutPanel,
  projects: ProjectsPanel,
  experience: ExperiencePanel,
  certifications: CertificationsPanel,
};

const Index = () => {
  const [activePanel, setActivePanel] = useState<PanelType>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const togglePanel = useCallback((panel: PanelType) => {
    setActivePanel(prev => prev === panel ? null : panel);
  }, []);

  const closePanel = useCallback(() => setActivePanel(null), []);

  const ActivePanelComponent = activePanel ? PANEL_COMPONENTS[activePanel] : null;

  return (
    <div className="fixed inset-0 w-screen h-screen overflow-hidden bg-[#06080F] text-foreground">
      {/* ── Unicorn WebGL Background (init once, never re-renders) ── */}
      <UnicornHeroBackground />

      {/* ── Brand Name — fixed top-left ── */}
      <div className="absolute top-6 left-6 md:left-12 z-[60] flex items-center gap-2.5">
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-6xl md:text-[8rem] lg:text-[10rem] font-extrabold tracking-tight text-white leading-none"
        >
          RAM
        </motion.span>
      </div>

      {/* ── Header Nav (top-right) ── */}
      <header className="absolute top-6 right-6 md:right-12 z-[60]">
        <nav className="flex items-center gap-1 md:gap-6">
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              onClick={() => togglePanel(item.id)}
              className={`text-xs md:text-sm font-mono uppercase tracking-wider px-3 py-1.5 rounded-md transition-all ${activePanel === item.id
                ? 'text-primary bg-primary/10 border border-primary/20'
                : 'text-muted-foreground hover:text-primary'
                }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      {/* ── Hero Content (shifts when panel opens) ── */}
      <motion.div
        variants={heroShiftVariants}
        animate={activePanel && !isMobile ? 'shifted' : 'centered'}
        className="relative z-10 h-full flex items-center px-6 md:px-16"
      >
        {/* Left: Identity block — vertically centered */}
        <motion.div
          variants={heroContainerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col z-20 max-w-[520px]"
        >
          {/* Title */}
          <motion.p variants={heroChildVariants} className="text-sm md:text-base font-mono text-primary mb-3 tracking-wide">
            Full Stack AI Engineer
          </motion.p>

          {/* Description */}
          <motion.p variants={heroChildVariants} className="text-sm text-muted-foreground leading-relaxed max-w-md mb-12">
            Building intelligent systems that reason, scale, and perform under pressure. Specializing in real-time ML infrastructure, enterprise GenAI pipelines, and production-grade autonomous agents.
          </motion.p>

          {/* ── Tech Icons Grid ── */}
          <motion.div variants={heroChildVariants} className="mb-5">
            <p className="text-[10px] font-mono text-muted-foreground/50 uppercase tracking-[0.15em] mb-3">Tech Stack</p>
            <div className="flex flex-wrap items-center gap-4">
              {/* Python */}
              <span title="Python" className="text-muted-foreground/60 hover:text-primary transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.68H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.35.12-.33.2-.28.28-.22.37-.16.47-.07.6.01 1.08.11h3.68zM11.64 4.74c-.39 0-.7.32-.7.71s.31.71.7.71c.38 0 .7-.32.7-.71s-.32-.71-.7-.71M18.73 9.79v.01l-.36-.13-.35-.09-.32-.05-.26-.02-.21 0h-8.51v.83h5.76l.01 2.76.02.36-.05.34-.12.32-.2.28-.28.22-.37.16-.47.07-.59-.01-1.08-.11h-3.68l-.91-.19-.73-.27-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13 0h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01.21.03.28.07.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.89.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-.06zM12.36 19.26c.39 0 .7-.32.7-.71s-.31-.71-.7-.71c-.38 0-.7.32-.7.71s.32.71.7.71" /></svg>
              </span>
              {/* PyTorch */}
              <span title="PyTorch" className="text-muted-foreground/60 hover:text-[#EE4C2C] transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12.005 0L4.952 7.053a9.865 9.865 0 000 14.022 9.866 9.866 0 0014.022 0c3.984-3.9 3.986-10.205.085-14.023l-1.744 1.743c2.904 2.905 2.904 7.634 0 10.538s-7.634 2.904-10.538 0-2.904-7.634 0-10.538l4.647-4.646.582-.665zm3.568 3.899a1.327 1.327 0 00-1.327 1.327 1.327 1.327 0 001.327 1.328A1.327 1.327 0 0016.9 5.226a1.327 1.327 0 00-1.327-1.327z" /></svg>
              </span>
              {/* TensorFlow */}
              <span title="TensorFlow" className="text-muted-foreground/60 hover:text-[#FF6F00] transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M1.292 5.856L11.54 0v24l-4.095-2.378V7.603l-3.076 1.78zm21.416 0L12.46 0v24l4.095-2.378V14.03l3.076-1.78v-6.39l-3.076 1.78V5.856zm-6.17 3.585v2.006l3.076-1.78v-2z" /></svg>
              </span>
              {/* .NET */}
              <span title=".NET" className="text-muted-foreground/60 hover:text-[#512BD4] transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M24 8.77h-2.468v7.565h-1.425V8.77h-2.462V7.53H24zm-6.852 7.565h-4.821V7.53h4.63v1.24h-3.205v2.494h2.953v1.234h-2.953v2.604h3.396zm-6.708 0H8.882L4.78 9.863a2.896 2.896 0 01-.258-.51h-.036c.032.189.048.592.048 1.21v5.772H3.157V7.53h1.659l3.965 6.32c.167.261.275.442.323.54h.024a6.16 6.16 0 01-.048-1.09V7.53H10.44zm-7.36.15a.893.893 0 01-.643-.26.866.866 0 01-.265-.644c0-.251.089-.466.265-.644a.893.893 0 01.644-.26c.249 0 .464.087.643.26a.874.874 0 01.268.644.866.866 0 01-.268.643.889.889 0 01-.643.261" /></svg>
              </span>
              {/* React */}
              <span title="React" className="text-muted-foreground/60 hover:text-[#61DAFB] transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M14.23 12.004a2.236 2.236 0 01-2.235 2.236 2.236 2.236 0 01-2.236-2.236 2.236 2.236 0 012.235-2.236 2.236 2.236 0 012.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.31 0-.592.06-.828.18C4.9 2.16 4.534 3.63 4.864 5.83c-2.212.575-3.634 1.488-3.634 2.591 0 1.108 1.44 2.03 3.67 2.604-.336 2.225.002 3.707 1.383 4.502.325.187.685.278 1.076.278 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.31 0 .592-.06.828-.18 1.374-.793 1.738-2.264 1.408-4.464 2.213-.576 3.635-1.488 3.635-2.594 0-1.105-1.44-2.028-3.67-2.6.335-2.22-.003-3.7-1.381-4.495a1.904 1.904 0 00-1.073-.278zM16.878 3.208c.86 0 1.44.268 1.758.737.383.566.414 1.406.182 2.478a12.192 12.192 0 00-.434-.095 24.19 24.19 0 00-2.588-.397 24.112 24.112 0 00-1.673-2.05c1.34-1.242 2.568-1.673 3.755-1.673zM12 5.475c.423.473.834.987 1.222 1.537a22.406 22.406 0 00-2.44-.01c.387-.547.797-1.058 1.218-1.527zM7.145 3.231c1.167 0 2.382.418 3.712 1.644a22.246 22.246 0 00-1.665 2.037 23.487 23.487 0 00-2.582.396 11.282 11.282 0 01-.428-.09c-.243-1.1-.215-1.953.17-2.52.31-.46.883-.72 1.736-.72h.057zm-3.02 5.38c1.535-.38 3.192-.628 4.933-.744a23.703 23.703 0 001.58 2.544 23.378 23.378 0 00-1.583 2.553c-1.722-.113-3.374-.356-4.906-.73-.162-.65-.242-1.28-.242-1.89 0-.597.077-1.208.219-1.734zm3.067 8.158c-.39-.567-.42-1.406-.186-2.48.13.033.262.064.395.095a24.19 24.19 0 002.59.396 24.426 24.426 0 001.666 2.046c-1.34 1.244-2.568 1.675-3.755 1.675l-.013-.001c-.857-.004-1.437-.27-1.754-.736h.057zM12 18.526c-.42-.47-.832-.984-1.222-1.535a22.193 22.193 0 002.44.01 23.282 23.282 0 01-1.218 1.525zM16.878 20.8c-1.168 0-2.382-.42-3.713-1.647a22.263 22.263 0 001.668-2.04 23.585 23.585 0 002.578-.394c.14.045.276.09.41.133.252 1.082.22 1.93-.168 2.498-.31.46-.883.72-1.736.72h-.04.001zM19.874 13.6c-1.537.383-3.195.632-4.938.748a23.478 23.478 0 00-1.577-2.548 23.39 23.39 0 001.578-2.55c1.726.115 3.38.36 4.916.734.16.648.24 1.275.24 1.883 0 .6-.078 1.213-.22 1.734z" /></svg>
              </span>
              {/* AWS */}
              <span title="AWS" className="text-muted-foreground/60 hover:text-[#FF9900] transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M6.763 10.036c0 .296.032.535.088.71.064.176.144.368.256.576.04.063.056.127.056.183 0 .08-.048.16-.152.24l-.504.336a.378.378 0 01-.2.072c-.08 0-.16-.04-.24-.112a2.47 2.47 0 01-.272-.352 6.39 6.39 0 01-.24-.44c-.6.712-1.36 1.064-2.272 1.064-.648 0-1.168-.184-1.544-.552-.376-.368-.568-.856-.568-1.464 0-.648.228-1.176.696-1.576.464-.4 1.08-.6 1.864-.6.256 0 .52.024.8.064.28.04.568.104.872.184v-.56c0-.576-.12-.984-.36-1.216-.248-.232-.664-.344-1.256-.344-.272 0-.544.032-.832.104-.288.072-.568.16-.84.272a2.16 2.16 0 01-.272.12.41.41 0 01-.112.016c-.16 0-.24-.112-.24-.344v-.408c0-.176.016-.312.064-.392a.664.664 0 01.248-.2c.272-.144.6-.264.984-.36A4.68 4.68 0 016.32 5.2c.784 0 1.36.176 1.728.536.368.36.552.904.552 1.64v2.16l.163.5zm-3.12 1.176c.248 0 .504-.048.776-.136.272-.088.512-.248.72-.472.128-.136.224-.288.28-.464a2.11 2.11 0 00.096-.64v-.312a6.478 6.478 0 00-.696-.152 5.78 5.78 0 00-.72-.048c-.512 0-.888.104-1.14.32-.256.216-.376.52-.376.92 0 .376.096.656.296.848.192.2.472.296.84.296h-.076.02zm6.168 1.552c-.2 0-.336-.032-.424-.104-.088-.064-.168-.2-.232-.392L7.2 5.676c-.064-.2-.096-.328-.096-.392 0-.16.08-.248.24-.248h.784c.208 0 .352.032.432.104.088.064.16.2.224.392l1.36 5.36L11.4 5.54c.056-.2.128-.328.216-.392a.76.76 0 01.44-.104h.64c.208 0 .352.032.44.104.088.064.168.2.216.392l1.272 5.424 1.4-5.424c.064-.2.144-.328.224-.392a.726.726 0 01.432-.104h.744c.16 0 .248.08.248.248 0 .048-.008.096-.016.152a1.68 1.68 0 01-.08.248l-1.96 6.392c-.064.2-.144.328-.232.392-.088.064-.232.104-.432.104h-.688c-.208 0-.352-.032-.44-.104-.088-.072-.168-.2-.216-.4l-1.248-5.224-1.24 5.216c-.056.2-.128.336-.216.4-.088.072-.24.104-.44.104h-.696zm12.464.28c-.384 0-.768-.048-1.136-.136-.368-.088-.656-.184-.848-.296-.12-.064-.2-.136-.24-.2a.498.498 0 01-.048-.2v-.424c0-.232.088-.344.256-.344a.63.63 0 01.2.032c.064.024.16.072.272.12.376.176.784.264 1.24.264.648 0 1.152-.36 1.152-.864 0-.256-.088-.464-.272-.632-.184-.168-.528-.32-1.016-.464-.704-.208-1.224-.52-1.54-.92-.312-.392-.472-.824-.472-1.288 0-.372.08-.7.24-.984a1.7 1.7 0 01.648-.664c.272-.176.576-.304.904-.384.328-.08.672-.12 1.032-.12.184 0 .376.008.56.032.192.024.368.056.536.096.16.032.312.072.456.12.144.048.256.096.336.144a.72.72 0 01.248.2.44.44 0 01.064.248v.392c0 .232-.088.352-.256.352a1.16 1.16 0 01-.424-.128 5.1 5.1 0 00-1.08-.232c-.592 0-1.056.296-1.056.84 0 .264.096.488.296.664.2.176.568.356 1.096.504.432.128.788.272 1.068.44.28.168.496.376.648.624.152.248.224.544.224.896 0 .384-.08.736-.24 1.04-.168.304-.392.568-.68.776-.288.208-.624.36-1.016.464a4.552 4.552 0 01-1.28.168v.008zM21.696 16.32c-2.628 1.936-6.44 2.964-9.72 2.964a17.596 17.596 0 01-11.888-4.532c-.248-.224-.024-.528.272-.352a23.92 23.92 0 0011.832 3.112c2.9 0 6.088-.6 9.024-1.848.44-.192.812.288.48.656zm1.368-1.56c-.336-.432-2.228-.204-3.08-.104-.256.032-.296-.192-.064-.36 1.508-1.06 3.984-.752 4.272-.396.288.36-.08 2.824-1.492 4.004-.216.184-.424.088-.328-.152.32-.792 1.032-2.564.692-2.992z" /></svg>
              </span>
              {/* Docker */}
              <span title="Docker" className="text-muted-foreground/60 hover:text-[#2496ED] transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.186m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.186.186 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.186.186 0 00-.185-.186H5.136a.186.186 0 00-.186.185v1.888c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 00.184-.185V9.006a.186.186 0 00-.184-.186h-2.12A.185.185 0 002 9.005v1.888c0 .102.083.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 00-.75.748 11.687 11.687 0 00.692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.722 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.33 12.33 0 003.299-1.263 9.782 9.782 0 002.542-2.14c1.2-1.377 1.917-2.917 2.437-4.267h.21c1.306 0 2.108-.53 2.553-1.02.296-.313.532-.682.694-1.084l.096-.26z" /></svg>
              </span>
              {/* OpenAI */}
              <span title="OpenAI" className="text-muted-foreground/60 hover:text-white transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M22.282 9.821a5.985 5.985 0 00-.516-4.91 6.046 6.046 0 00-6.51-2.9A6.065 6.065 0 0011.682.178a6.048 6.048 0 00-5.764 4.167 5.986 5.986 0 00-3.997 2.9 6.047 6.047 0 00.749 7.19 5.981 5.981 0 00.51 4.911 6.051 6.051 0 006.515 2.9A5.985 5.985 0 0013.266 24a6.056 6.056 0 005.772-4.206 5.99 5.99 0 003.997-2.9 6.056 6.056 0 00-.753-7.073zM13.266 22.5a4.5 4.5 0 01-2.89-1.048l.144-.08 4.8-2.772a.78.78 0 00.395-.676v-6.77l2.028 1.17a.071.071 0 01.04.056v5.602a4.508 4.508 0 01-4.517 4.518zm-9.688-4.13a4.49 4.49 0 01-.54-3.023l.145.087 4.8 2.772a.78.78 0 00.786 0l5.86-3.384v2.34a.073.073 0 01-.028.062l-4.852 2.8a4.508 4.508 0 01-6.171-1.654zm-1.264-10.466a4.49 4.49 0 012.35-1.98l-.002.164v5.544a.78.78 0 00.394.676l5.86 3.384-2.03 1.172a.07.07 0 01-.067.006l-4.852-2.8a4.508 4.508 0 01-1.653-6.166zm16.636 3.87l-5.86-3.384 2.028-1.17a.072.072 0 01.068-.008l4.852 2.8a4.508 4.508 0 01-.696 8.138v-5.7a.78.78 0 00-.392-.676zm2.02-3.028l-.144-.087-4.8-2.772a.78.78 0 00-.786 0l-5.86 3.384V7.73a.072.072 0 01.028-.06l4.852-2.8a4.51 4.51 0 016.71 4.661v.135zm-12.7 4.174l-2.028-1.17a.073.073 0 01-.04-.058V6.056a4.51 4.51 0 017.407-3.443l-.144.08-4.8 2.772a.78.78 0 00-.395.676zm1.1-2.378l2.61-1.506 2.61 1.506v3.012l-2.61 1.506-2.61-1.506z" /></svg>
              </span>
              {/* GitHub */}
              <span title="GitHub" className="text-muted-foreground/60 hover:text-white transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>
              </span>
              {/* LangChain */}
              <span title="LangChain" className="text-muted-foreground/60 hover:text-[#1C3C3C] transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 7v10l10 5 10-5V7L12 2zm0 2.18L19.82 8.5 12 12.82 4.18 8.5 12 4.18zM3.5 9.5l8 4v8l-8-4v-8zm17 0v8l-8 4v-8l8-4z" /></svg>
              </span>
            </div>
          </motion.div>

          {/* ── Social Links ── */}
          <motion.div variants={heroChildVariants} className="flex items-center gap-5">
            <a href="https://www.linkedin.com/in/naga-sri-ram-kochetti-72a464189/" target="_blank" rel="noopener noreferrer"
              className="text-muted-foreground/50 hover:text-[#0A66C2] transition-colors" title="LinkedIn">
              <Linkedin className="h-5 w-5" />
            </a>
            <a href="https://github.com/nagasriramnani" target="_blank" rel="noopener noreferrer"
              className="text-muted-foreground/50 hover:text-white transition-colors" title="GitHub">
              <Github className="h-5 w-5" />
            </a>
            <a href="mailto:nagasriramkochetti@gmail.com"
              className="text-muted-foreground/50 hover:text-primary transition-colors" title="Email">
              <Mail className="h-5 w-5" />
            </a>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* ── Contact Button (bottom-left) ── */}
      <button
        onClick={() => setContactOpen(true)}
        className="fixed bottom-6 left-6 md:bottom-8 md:left-8 z-50 p-3 rounded-full border border-[rgba(0,229,255,0.15)] bg-[rgba(10,15,25,0.8)] backdrop-blur-sm text-muted-foreground hover:text-primary hover:border-primary/30 transition-all group"
        aria-label="Contact"
      >
        <Mail className="h-5 w-5" />
      </button>


      {/* ── CV Download + Made with Love (bottom-right) ── */}
      <div className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 flex flex-col items-end gap-1">
        <a
          href="/NAGA_SRI_RAM__KOCHETTI_-_AI_Experience_Analyst__Conversational_Analytics__Customer_Insight__NLP_&_LLM_Evaluation.pdf"
          download
          className="text-xs md:text-sm font-mono text-muted-foreground hover:text-primary transition-colors uppercase tracking-wider"
        >
          Download CV ↓
        </a>
        <span className="text-[11px] md:text-xs font-mono text-muted-foreground/40 uppercase tracking-wider">
          Made with <span className="text-red-400/60">♥</span> by Naga Sri Ram
        </span>
      </div>

      {/* ── Slide-Out Panel ── */}
      <AnimatePresence>
        {activePanel && ActivePanelComponent && (
          <>
            {/* Backdrop for mobile */}
            {isMobile && (
              <motion.div
                variants={modalBackdropVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                onClick={closePanel}
                className="fixed inset-0 z-40 bg-black/50"
              />
            )}

            <motion.aside
              key={activePanel}
              variants={isMobile ? panelMobileVariants : panelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className={`fixed z-50 overflow-y-auto hide-scrollbar ${isMobile
                ? 'inset-x-0 bottom-0 top-16 rounded-t-2xl'
                : 'top-0 right-0 bottom-0 w-[420px] lg:w-[480px]'
                }`}
              style={{
                background: 'rgba(6, 8, 15, 0.45)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                borderLeft: isMobile ? 'none' : '1px solid rgba(255, 255, 255, 0.08)',
                borderTop: isMobile ? '1px solid rgba(255, 255, 255, 0.08)' : 'none',
              }}
            >
              {/* Close button */}
              <div className="sticky top-0 z-10 flex justify-end p-4">
                <button
                  onClick={closePanel}
                  className="p-2 rounded-md text-muted-foreground hover:text-primary hover:bg-primary/5 transition-all"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Panel content */}
              <div className="px-8 pb-12">
                <ActivePanelComponent />
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ── Contact Modal ── */}
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
};

export default Index;
