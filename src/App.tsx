import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  ExternalLink, 
  Download, 
  Moon, 
  Sun, 
  Code2, 
  Database, 
  Wrench, 
  Users, 
  Trophy, 
  Award, 
  GraduationCap,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';

// --- Types ---
interface Project {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  category: 'Data Science' | 'Python' | 'Other';
}

// --- Data ---
const projects: Project[] = [
  {
    title: "Formula 1 Predictive Model | Data Science Project",
    description: "Developed a Random Forest Classifier model in Python to analyze historical race data (1950-present) and predict Grand Prix winners. Sourced, cleaned, and merged multiple complex datasets using Pandas. Engineered predictive features, including driver's rolling average points and team's constructor rank.",
    tech: ["Python", "Scikit-learn", "Pandas", "Matplotlib", "Jupyter Notebook"],
    github: "https://github.com/mksk07/python-projects",
    category: "Data Science"
  },
  {
    title: "Qualifying Deficit Analysis – Verstappen vs Norris, 2025 Las Vegas GP",
    description: "Analyzed why Max Verstappen was slower than Lando Norris in qualifying at the 2025 Las Vegas GP. Performed detailed telemetry extraction and comparison using Python, FastF1, Pandas, and Matplotlib. Identified corner-specific losses in braking, rotation, and traction phases.",
    tech: ["Python", "FastF1", "Pandas", "Matplotlib"],
    github: "https://github.com/mksk07/python-projects",
    category: "Data Science"
  },
  {
    title: "UCL Draw simulator – Algorithmic simulator for a 36-team league draw",
    description: "Engineered a Python script to simulate a complex 36-team league draw with a custom ruleset. Designed a robust, non-greedy draw algorithm to resolve deadlock failures caused by strict constraints, including pot quotas and same-country restrictions.",
    tech: ["Python", "random", "collections"],
    github: "https://github.com/mksk07/python-projects",
    category: "Python"
  }
];

const skills = {
  languages: {
    title: "Languages",
    icon: <Code2 className="w-5 h-5 text-primary" />,
    items: [
      { name: "Python", logo: "https://cdn.simpleicons.org/python/10b981" },
      { name: "C++", logo: "https://cdn.simpleicons.org/cplusplus/10b981" },
      { name: "C", logo: "https://cdn.simpleicons.org/c/10b981" }
    ]
  },
  libraries: {
    title: "Frameworks",
    icon: <Database className="w-5 h-5 text-primary" />,
    items: [
      { name: "NumPy", logo: "https://cdn.simpleicons.org/numpy/10b981" },
      { name: "Pandas", logo: "https://cdn.simpleicons.org/pandas/10b981" },
      { name: "Matplotlib", logo: "https://cdn.simpleicons.org/matplotlib/10b981" },
      { name: "Scikit-learn", logo: "https://cdn.simpleicons.org/scikitlearn/10b981" }
    ]
  },
  tools: {
    title: "Tools/Platforms",
    icon: <Wrench className="w-5 h-5 text-primary" />,
    items: [
      { name: "Amazon AWS", logo: "https://cdn.simpleicons.org/amazonaws/10b981" }
    ]
  },
  soft: {
    title: "Soft Skills",
    icon: <Users className="w-5 h-5 text-primary" />,
    items: [
      { name: "Problem-Solving Skills" },
      { name: "Adaptability" },
      { name: "Team player" },
      { name: "Analytical thinking" }
    ]
  }
};

const achievements = [
  "4-Star Python Badge on HackerRank: November 2025",
  "30-Day Python Challenge: November 2025"
];

const certifications = [
  { 
    title: "The complete python developer - Self-Paced (python)", 
    issuer: "Udemy",
    link: "https://drive.google.com/file/d/1WfOvj2D1avakt9ReeKuEs41a19yObDgv/view?usp=drivesdk"
  },
  { 
    title: "‘C’ in programming", 
    issuer: "Programming Pathshala",
    link: "https://drive.google.com/file/d/1CxvoGUrAlgVmrJjhZlcqSsFwHViX4OI3/view?usp=drivesdk"
  }
];

const education = [
  {
    degree: "Bachelor of Technology - Computer Science and Engineering",
    institution: "Lovely Professional University",
    score: "CGPA: 6.53",
    period: "Since August 2023"
  },
  {
    degree: "Intermediate",
    institution: "Sri Chaitanya",
    score: "Percentage: 84.7%",
    period: "June 2021 - March 2023"
  },
  {
    degree: "Matriculation",
    institution: "Oakwood School",
    score: "Percentage: 90%",
    period: "April 2019 - March 2021"
  }
];

// --- Components ---

const Navbar = ({ theme, toggleTheme }: { theme: string, toggleTheme: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      scrolled ? "bg-white/80 dark:bg-slate-950/80 backdrop-blur-lg border-b border-slate-200 dark:border-slate-800" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a href="#" className="text-2xl font-display font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          KSK.
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <button onClick={toggleTheme} className="p-2">
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className="p-2">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 overflow-hidden"
          >
            <div className="flex flex-col gap-4 p-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [filter, setFilter] = useState<'All' | 'Data Science' | 'Python'>('All');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark');
  };

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div className="min-h-screen font-sans selection:bg-primary/30">
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
          {/* Background Elements */}
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-700" />
          
          <div className="max-w-7xl mx-auto px-6 text-center z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-primary font-display font-semibold tracking-wider uppercase mb-4">
                Welcome to my portfolio
              </h2>
              <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 leading-tight">
                Krishna Sai Karthikeya <br />
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Maddipati
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10">
                Data Science Enthusiast | Python Developer <br />
                <span className="text-base mt-2 block">
                  "Passionate about building data-driven solutions and predictive models."
                </span>
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a href="#projects" className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2">
                  View Projects <ChevronRight className="w-4 h-4" />
                </a>
                <a href="#contact" className="btn-outline w-full sm:w-auto">
                  Contact Me
                </a>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce"
            >
              <div className="w-6 h-10 border-2 border-slate-400 rounded-full flex justify-center pt-2">
                <div className="w-1 h-2 bg-slate-400 rounded-full" />
              </div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="section-padding bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-display font-bold mb-6">About Me</h2>
                <div className="space-y-4 text-slate-600 dark:text-slate-400 leading-relaxed">
                  <p>
                    I am a Computer Science student at <strong>Lovely Professional University</strong> with a deep-rooted passion for Data Science and Machine Learning.
                  </p>
                  <p>
                    My journey in tech is driven by curiosity and a desire to solve complex problems using data-driven insights. I specialize in Python development and have a strong foundation in analytical thinking.
                  </p>
                  <p>
                    I pride myself on my adaptability and teamwork skills, always eager to collaborate on innovative projects that push the boundaries of what's possible with technology.
                  </p>
                </div>
                
                <div className="mt-8 flex gap-4">
                  <a 
                    href="/resume.pdf" 
                    download="Krishna_Sai_Karthikeya_Resume.pdf"
                    className="flex items-center gap-2 text-primary font-medium hover:underline"
                  >
                    <Download className="w-4 h-4" /> Download Resume
                  </a>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="aspect-square glass-card p-8 flex flex-col justify-center items-center text-center">
                  <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <GraduationCap className="w-12 h-12 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Education Focus</h3>
                  <p className="text-slate-500">B.Tech CSE Student</p>
                  <p className="text-slate-500">Lovely Professional University</p>
                  <div className="mt-6 grid grid-cols-2 gap-4 w-full">
                    <div className="p-4 bg-white dark:bg-slate-800 rounded-xl">
                      <p className="text-sm text-slate-500">CGPA</p>
                      <p className="text-xl font-bold">6.53</p>
                    </div>
                    <div className="p-4 bg-white dark:bg-slate-800 rounded-xl">
                      <p className="text-sm text-slate-500">Python</p>
                      <p className="text-xl font-bold">4-Star</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="section-padding">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-display font-bold mb-4">Technical Skills</h2>
              <p className="text-slate-600 dark:text-slate-400">My toolbox for building modern data solutions</p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Object.entries(skills).map(([key, skill], idx) => (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-card p-6 hover:border-primary/50 transition-colors group"
                >
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    {skill.icon}
                  </div>
                  <h3 className="font-display font-bold mb-4">{skill.title}</h3>
                  <div className="flex flex-wrap gap-3">
                    {skill.items.map(item => (
                      <div key={item.name} className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-xs font-medium rounded-full transition-all hover:bg-primary/10 hover:text-primary">
                        {item.logo && (
                          <img 
                            src={item.logo} 
                            alt={item.name} 
                            className="w-4 h-4" 
                            referrerPolicy="no-referrer"
                          />
                        )}
                        {item.name}
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="section-padding bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div>
                <h2 className="text-3xl font-display font-bold mb-4">Featured Projects</h2>
                <p className="text-slate-600 dark:text-slate-400">A selection of my recent work in Data Science and Python</p>
              </div>
              
              <div className="flex bg-white dark:bg-slate-800 p-1 rounded-lg border border-slate-200 dark:border-slate-700">
                {(['All', 'Data Science', 'Python'] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={cn(
                      "px-4 py-2 text-sm font-medium rounded-md transition-all",
                      filter === cat 
                        ? "bg-primary text-white shadow-md" 
                        : "text-slate-600 dark:text-slate-400 hover:text-primary"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project) => (
                  <motion.div
                    layout
                    key={project.title}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.3 }}
                    className="glass-card overflow-hidden group flex flex-col h-full hover:shadow-2xl hover:shadow-primary/10 hover:border-primary/30 transition-all duration-300"
                  >
                    <div className="h-48 bg-slate-200 dark:bg-slate-800 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                        <Code2 className="w-12 h-12 text-primary/40 group-hover:text-primary/60 transition-colors" />
                      </div>
                      <div className="absolute top-4 right-4 z-10">
                        <span className="px-3 py-1 bg-white/90 dark:bg-slate-950/90 text-[10px] font-bold uppercase tracking-wider rounded-full shadow-sm group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                          {project.category}
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-6 flex-grow">
                      <h3 className="text-xl font-display font-bold mb-3 group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 line-clamp-3">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tech.map(t => (
                          <span key={t} className="text-[10px] font-semibold text-primary uppercase tracking-wider">
                            #{t}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="p-6 pt-0 mt-auto flex items-center border-t border-slate-100 dark:border-slate-800">
                      <a 
                        href={project.github} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors"
                      >
                        <Github className="w-4 h-4" /> View on GitHub
                      </a>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Achievements & Certifications */}
        <section className="section-padding">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Achievements */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-3 mb-8">
                  <Trophy className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-display font-bold">Achievements</h2>
                </div>
                <div className="space-y-4">
                  {achievements.map((ach, i) => (
                    <div key={i} className="glass-card p-4 flex items-center gap-4">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                        <Award className="w-5 h-5 text-primary" />
                      </div>
                      <p className="font-medium">{ach}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Certifications */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <div className="flex items-center gap-3 mb-8">
                  <Award className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-display font-bold">Certifications</h2>
                </div>
                <div className="space-y-4">
                  {certifications.map((cert, i) => (
                    <a 
                      key={i} 
                      href={cert.link} 
                      target="_blank" 
                      rel="noreferrer"
                      className="glass-card p-4 flex items-center justify-between hover:border-primary/50 hover:shadow-lg transition-all group"
                    >
                      <div>
                        <p className="font-bold group-hover:text-primary transition-colors">{cert.title}</p>
                        <p className="text-sm text-slate-500">{cert.issuer}</p>
                      </div>
                      <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-primary transition-colors" />
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="section-padding bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-display font-bold mb-4">Education</h2>
              <p className="text-slate-600 dark:text-slate-400">My academic background</p>
            </div>
            
            <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-4 space-y-12">
              {education.map((edu, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative pl-8"
                >
                  <div className="absolute -left-[9px] top-0 w-4 h-4 bg-primary rounded-full border-4 border-white dark:border-slate-950" />
                  <span className="text-xs font-bold text-primary uppercase tracking-widest mb-2 block">
                    {edu.period}
                  </span>
                  <h3 className="text-xl font-bold mb-1">{edu.degree}</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-2">{edu.institution}</p>
                  <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full">
                    {edu.score}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section-padding">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-display font-bold mb-6">Get In Touch</h2>
                <p className="text-slate-600 dark:text-slate-400 mb-10 text-lg">
                  I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">Email Me</p>
                      <a href="mailto:krishnakarthikeya66@gmail.com" className="font-bold hover:text-primary transition-colors">
                        krishnakarthikeya66@gmail.com
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">Call Me</p>
                      <a href="tel:+918885044899" className="font-bold hover:text-primary transition-colors">
                        +91-8885044899
                      </a>
                    </div>
                  </div>
                </div>
                
                <div className="mt-12 flex gap-4">
                  <a href="https://www.linkedin.com/in/karthikeya-mks/" target="_blank" rel="noreferrer" className="w-12 h-12 glass-card flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href="https://github.com/mksk07" target="_blank" rel="noreferrer" className="w-12 h-12 glass-card flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300">
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="glass-card p-8"
              >
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Name</label>
                      <input 
                        type="text" 
                        placeholder="Your Name"
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Email</label>
                      <input 
                        type="email" 
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Message</label>
                    <textarea 
                      rows={4} 
                      placeholder="How can I help you?"
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none"
                    />
                  </div>
                  <button className="btn-primary w-full">
                    Send Message
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 px-6 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-slate-500 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Krishna Sai Karthikeya Maddipati. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-slate-400 hover:text-primary transition-colors"><Github className="w-5 h-5" /></a>
            <a href="#" className="text-slate-400 hover:text-primary transition-colors"><Linkedin className="w-5 h-5" /></a>
            <a href="#" className="text-slate-400 hover:text-primary transition-colors"><Mail className="w-5 h-5" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
