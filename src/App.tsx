/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { 
  Mail, 
  Linkedin, 
  Phone, 
  MapPin, 
  ExternalLink, 
  ChevronRight,
  Code2,
  Cpu,
  Database,
  Terminal,
  Users
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Section = ({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) => (
  <section id={id} className={cn("py-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto", className)}>
    {children}
  </section>
);

const Badge = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <span className={cn("px-3 py-1 rounded-full text-xs font-medium border border-ink/10 bg-ink/5", className)}>
    {children}
  </span>
);

export default function App() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <div className="min-h-screen selection:bg-accent selection:text-paper">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-paper/80 backdrop-blur-md border-b border-ink/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
          <span className="font-serif text-xl font-semibold tracking-tight">HP.</span>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest text-ink/60">
            <a href="#about" className="hover:text-ink transition-colors">About</a>
            <a href="#education" className="hover:text-ink transition-colors">Education</a>
            <a href="#skills" className="hover:text-ink transition-colors">Skills</a>
            <a href="#projects" className="hover:text-ink transition-colors">Projects</a>
            <a href="#contact" className="px-4 py-2 bg-ink text-paper rounded-full hover:bg-accent transition-all">Get in touch</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <Section id="about" className="pt-40 md:pt-52">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div {...fadeIn}>
            <Badge className="mb-6">Available for AI/ML Roles</Badge>
            <h1 className="text-6xl md:text-8xl font-serif leading-[0.9] mb-8 tracking-tighter">
              Harshini <br />
              <span className="serif-italic text-accent">Pendem</span>
            </h1>
            <p className="text-xl md:text-2xl text-ink/70 font-light leading-relaxed max-w-xl mb-10 text-balance">
              Electronics and Computer Engineering student at SNIST, dedicated to building intelligent, real-world solutions through data-driven modeling and AI.
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="mailto:harshinipendem10@gmail.com"
                className="flex items-center gap-2 px-6 py-3 bg-ink text-paper rounded-full hover:bg-accent transition-all group"
              >
                <Mail size={18} />
                <span>Email Me</span>
                <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="https://www.linkedin.com/in/harshini-pendem-07554027b"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 border border-ink/20 rounded-full hover:bg-ink/5 transition-all"
              >
                <Linkedin size={18} />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative aspect-square lg:aspect-[4/5] rounded-3xl overflow-hidden bg-ink/5 border border-ink/10"
          >
            <img 
              src="https://picsum.photos/seed/harshini/800/1000" 
              alt="Portrait placeholder"
              className="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-8 left-8 right-8 p-6 bg-paper/90 backdrop-blur-sm rounded-2xl border border-ink/5 shadow-xl">
              <div className="flex items-center gap-4 mb-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-widest opacity-60">Current Status</span>
              </div>
              <p className="font-serif text-lg italic">"Seeking entry-level AI/ML Engineer roles to apply algorithm development and problem-solving skills."</p>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Education Section */}
      <div className="bg-ink/5 py-10">
        <Section id="education">
          <div className="flex flex-col md:flex-row gap-12">
            <div className="md:w-1/3">
              <h2 className="text-4xl font-serif mb-4">Education</h2>
              <p className="text-ink/60 max-w-xs">My academic journey and foundation in engineering and technology.</p>
            </div>
            <div className="md:w-2/3 space-y-12">
              <motion.div {...fadeIn} className="relative pl-8 border-l border-ink/10">
                <div className="absolute -left-[5px] top-2 w-2 h-2 rounded-full bg-accent" />
                <span className="text-sm font-mono text-accent mb-2 block">Expected 2026</span>
                <h3 className="text-2xl font-serif mb-1">B.Tech (Bachelor of Technology)</h3>
                <p className="text-lg font-medium mb-2">Sreenidhi Institute of Science and Technology (SNIST)</p>
                <p className="text-ink/60 italic">Electronics and Computer Engineering (ECM)</p>
              </motion.div>

              <motion.div {...fadeIn} className="relative pl-8 border-l border-ink/10">
                <div className="absolute -left-[5px] top-2 w-2 h-2 rounded-full bg-ink/20" />
                <span className="text-sm font-mono text-ink/40 mb-2 block">2020 — 2022</span>
                <h3 className="text-2xl font-serif mb-1">Intermediate MPC</h3>
                <p className="text-lg font-medium mb-2">Narayana Junior College, Hyderabad</p>
              </motion.div>

              <motion.div {...fadeIn} className="relative pl-8 border-l border-ink/10">
                <div className="absolute -left-[5px] top-2 w-2 h-2 rounded-full bg-ink/20" />
                <span className="text-sm font-mono text-ink/40 mb-2 block">2019 — 2020</span>
                <h3 className="text-2xl font-serif mb-1">Secondary School Certificate (SSC)</h3>
                <p className="text-lg font-medium mb-2">Aryabhatta Concept School, Hanamkonda</p>
              </motion.div>
            </div>
          </div>
        </Section>
      </div>

      {/* Skills Section */}
      <Section id="skills">
        <div className="grid md:grid-cols-2 gap-16">
          <motion.div {...fadeIn}>
            <h2 className="text-4xl font-serif mb-8">Technical <span className="serif-italic">Expertise</span></h2>
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center shrink-0">
                  <Terminal className="text-accent" size={24} />
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-2">Languages</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-accent/5 border-accent/20 text-accent">Python</Badge>
                  </div>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center shrink-0">
                  <Database className="text-accent" size={24} />
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-2">Database Management</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-accent/5 border-accent/20 text-accent">SQL</Badge>
                  </div>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center shrink-0">
                  <Cpu className="text-accent" size={24} />
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-2">Core Competencies</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge>Artificial Intelligence</Badge>
                    <Badge>Machine Learning</Badge>
                    <Badge>Data-driven Modeling</Badge>
                    <Badge>Algorithm Development</Badge>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            {...fadeIn}
            className="bg-accent text-paper p-10 rounded-[2rem] relative overflow-hidden"
          >
            <div className="relative z-10">
              <h3 className="text-3xl font-serif mb-6">Objective</h3>
              <p className="text-xl leading-relaxed font-light opacity-90 italic">
                "Seeking an entry-level AI/ML Engineer role to apply data-driven modeling, algorithm development, and problem-solving skills to build intelligent, real-world solutions that create measurable impact."
              </p>
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-paper/10 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </Section>

      {/* Projects Section */}
      <div className="bg-ink text-paper">
        <Section id="projects">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-5xl font-serif mb-4">Featured <span className="serif-italic text-accent">Work</span></h2>
              <p className="text-paper/60 max-w-md">Highlighting key projects that demonstrate my technical capabilities.</p>
            </div>
            <div className="hidden md:block">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full border border-paper/20 flex items-center justify-center">
                  <Code2 size={20} />
                </div>
              </div>
            </div>
          </div>

          <motion.div 
            {...fadeIn}
            className="group relative bg-paper/5 border border-paper/10 rounded-[2.5rem] p-8 md:p-12 hover:bg-paper/10 transition-all duration-500"
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <Badge className="bg-accent text-paper border-none mb-6">AI & NLP</Badge>
                <h3 className="text-4xl font-serif mb-6">AI Chatbot</h3>
                <p className="text-lg text-paper/70 mb-8 leading-relaxed">
                  Built an AI-powered chatbot with conversational memory and real-time response streaming for interactive user engagement. Integrated API-based LLM inference and a web interface for seamless chat experience.
                </p>
                <div className="flex flex-wrap gap-3 mb-10">
                  <span className="text-xs font-mono px-3 py-1 rounded-full border border-paper/20">Python</span>
                  <span className="text-xs font-mono px-3 py-1 rounded-full border border-paper/20">LLM API</span>
                  <span className="text-xs font-mono px-3 py-1 rounded-full border border-paper/20">NLP</span>
                  <span className="text-xs font-mono px-3 py-1 rounded-full border border-paper/20">Web UI</span>
                </div>
                <button className="flex items-center gap-2 text-accent font-medium group/btn">
                  <span>View Project Details</span>
                  <ExternalLink size={16} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                </button>
              </div>
              <div className="aspect-video rounded-2xl overflow-hidden bg-paper/5 border border-paper/10">
                <img 
                  src="https://picsum.photos/seed/chatbot/800/600" 
                  alt="AI Chatbot Preview" 
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </motion.div>
        </Section>
      </div>

      {/* Leadership Section */}
      <Section id="leadership">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-serif mb-4">Leadership & <span className="serif-italic">Impact</span></h2>
          <p className="text-ink/60">Beyond technical skills, I am actively involved in community and career development initiatives.</p>
        </div>

        <motion.div 
          {...fadeIn}
          className="max-w-4xl mx-auto bg-paper border border-ink/10 rounded-3xl p-8 md:p-10 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8">
            <div className="flex gap-6">
              <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center shrink-0">
                <Users className="text-accent" size={28} />
              </div>
              <div>
                <h3 className="text-2xl font-serif mb-1">SNIST Placement Committee Member</h3>
                <p className="text-accent font-medium">Sreenidhi Institute of Science and Technology</p>
              </div>
            </div>
            <span className="text-sm font-mono text-ink/40 bg-ink/5 px-4 py-1 rounded-full">Dec 2024 — Present</span>
          </div>
          
          <ul className="space-y-4 text-lg text-ink/70">
            <li className="flex gap-4">
              <span className="text-accent mt-1.5">•</span>
              <span>Managing internal affairs and organized events to enhance student networking and career development.</span>
            </li>
            <li className="flex gap-4">
              <span className="text-accent mt-1.5">•</span>
              <span>Contributing to successful placement drives through coordination and industry outreach.</span>
            </li>
            <li className="flex gap-4">
              <span className="text-accent mt-1.5">•</span>
              <span>Demonstrated strong communication and interpersonal skills while coordinating with students and industry professionals.</span>
            </li>
          </ul>
        </motion.div>
      </Section>

      {/* Contact Section */}
      <div className="bg-accent text-paper">
        <Section id="contact" className="py-32">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-6xl md:text-7xl font-serif mb-8 leading-tight">
                Let's build <br />
                <span className="serif-italic">something</span> together.
              </h2>
              <p className="text-xl text-paper/80 mb-12 max-w-md">
                I'm always open to discussing new opportunities, AI/ML projects, or just a friendly chat about technology.
              </p>
              <div className="space-y-6">
                <a href="mailto:harshinipendem10@gmail.com" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full border border-paper/20 flex items-center justify-center group-hover:bg-paper group-hover:text-accent transition-all">
                    <Mail size={20} />
                  </div>
                  <span className="text-xl font-light">harshinipendem10@gmail.com</span>
                </a>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full border border-paper/20 flex items-center justify-center">
                    <Phone size={20} />
                  </div>
                  <span className="text-xl font-light">+91 7330927248</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full border border-paper/20 flex items-center justify-center">
                    <MapPin size={20} />
                  </div>
                  <span className="text-xl font-light">Hyderabad, Telangana</span>
                </div>
              </div>
            </div>
            
            <div className="bg-paper text-ink p-10 rounded-[2.5rem] shadow-2xl">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest opacity-50">Name</label>
                    <input type="text" className="w-full bg-ink/5 border-none rounded-xl p-4 focus:ring-2 focus:ring-accent outline-none" placeholder="Your Name" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest opacity-50">Email</label>
                    <input type="email" className="w-full bg-ink/5 border-none rounded-xl p-4 focus:ring-2 focus:ring-accent outline-none" placeholder="Your Email" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest opacity-50">Message</label>
                  <textarea rows={4} className="w-full bg-ink/5 border-none rounded-xl p-4 focus:ring-2 focus:ring-accent outline-none resize-none" placeholder="How can I help you?" />
                </div>
                <button className="w-full py-4 bg-accent text-paper rounded-xl font-bold uppercase tracking-widest hover:bg-ink transition-all">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </Section>
        
        <footer className="border-t border-paper/10 py-12 px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <span className="font-serif text-2xl font-semibold">HP.</span>
            <p className="text-sm text-paper/40 font-mono">© {new Date().getFullYear()} Harshini Pendem. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="https://www.linkedin.com/in/harshini-pendem-07554027b" className="text-paper/60 hover:text-paper transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="mailto:harshinipendem10@gmail.com" className="text-paper/60 hover:text-paper transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
