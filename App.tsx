import React, { useEffect, useState } from "react";
import { ParticleWave } from "@/components/ui/particle-wave";
import { motion } from "framer-motion";
import { Mail, Phone, ExternalLink, Code2, BrainCircuit, Terminal, Globe, BookOpen } from "lucide-react";

const GithubIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check initial system preference or class
    if (window.matchMedia('(prefers-color-scheme: dark)').matches || document.documentElement.classList.contains('dark')) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (!isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="relative min-h-screen font-sans selection:bg-accent selection:text-accent-foreground text-foreground">
      {/* Background */}
      <div className="fixed inset-0 z-0 bg-background/90">
        <ParticleWave className="opacity-60" />
      </div>

      {/* Navbar / Theme Toggle */}
      <nav className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-center bg-background/40 backdrop-blur-md border-b border-border/40">
        <div className="font-bold text-xl tracking-wider text-primary">SRESHTA</div>
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-muted/50 transition-colors border border-border/50 text-muted-foreground"
          aria-label="Toggle Theme"
        >
          {isDark ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="4.22" x2="19.78" y2="5.64"/></svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
          )}
        </button>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 max-w-5xl mx-auto px-6 pt-32 pb-24 space-y-32">
        
        {/* Hero Section */}
        <motion.section 
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="min-h-[70vh] flex flex-col justify-center"
        >
          <div className="inline-block px-4 py-1.5 rounded-full bg-accent/30 text-accent-foreground text-sm font-medium mb-6 border border-accent/50 max-w-fit shadow-sm">
            <span className="flex items-center gap-2"><MapPinIcon /> Vijayawada, Andhra Pradesh, India</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold font-serif mb-6 leading-tight text-card-foreground drop-shadow-sm">
            Kommaraju <br/>
            <span className="text-primary">Seeta Rama Sreshta</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed mb-10 font-medium">
            Aspiring AI engineer passionate about building smart applications and working with Artificial Intelligence models. Specializing in Python, Agentic AI, and modern web development.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="mailto:kseetaramasreshta@gmail.com" className="px-6 py-3 rounded-md bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition shadow-md shadow-shadow-color/20 flex items-center gap-2">
              <Mail className="w-5 h-5" /> Contact Me
            </a>
            <a href="https://github.com/seetaramasreshta-kommaraju" target="_blank" rel="noreferrer" className="px-6 py-3 rounded-md bg-card text-card-foreground border border-border hover:bg-muted/30 transition shadow-sm flex items-center gap-2">
              <GithubIcon className="w-5 h-5" /> GitHub
            </a>
          </div>
        </motion.section>

        {/* Education */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <SectionHeader icon={<BookOpen />} title="Education" />
          <div className="grid gap-6 md:grid-cols-3">
            <EduCard 
              degree="B.Tech in Computer Science Engineering"
              school="Siddhartha Academy of Higher Education"
              year="2025 – Present"
              score="CGPA: 9.0"
              featured
            />
            <EduCard 
              degree="Intermediate (BIEAP)"
              school="Narayana Junior College"
              year="2023 – 2025"
              score="Percentage: 96.2%"
            />
            <EduCard 
              degree="Class 10 (CBSE)"
              school="VP Siddhartha Public School"
              year="Completed in 2023"
              score="CGPA: 9.1 / 10"
            />
          </div>
        </motion.section>

        {/* Skills */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <SectionHeader icon={<Code2 />} title="Technical Skills" />
          <div className="flex flex-wrap gap-3">
            {['Python Programming', 'C Programming', 'Cloud Computing (GCP)', 'Web Development', 'Agentic AI', 'Problem Solving', 'Vibe Coding'].map((skill) => (
              <motion.span 
                variants={fadeInUp}
                key={skill} 
                className="px-5 py-2.5 rounded-full bg-secondary/80 backdrop-blur-md text-secondary-foreground border border-border/50 shadow-sm hover:scale-105 hover:bg-accent/40 hover:text-accent-foreground transition-all cursor-default font-medium"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.section>

        {/* AI & Coding Interests */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <SectionHeader icon={<BrainCircuit />} title="AI & Coding Interests" />
          <div className="bg-card/60 backdrop-blur-xl border border-border/60 rounded-xl p-8 shadow-[0_4px_30px_rgba(0,0,0,0.05)]">
            <ul className="space-y-4">
              <InterestItem text="Aspiring AI engineer focused on pushing the boundaries of machine learning." />
              <InterestItem text="Passionate about building and working with cutting-edge Artificial Intelligence models." />
              <InterestItem text="Deeply interested in building smart, real-world applications using Python and modern AI tools." />
            </ul>
          </div>
        </motion.section>

        {/* Profiles */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <SectionHeader icon={<Globe />} title="Profiles & Links" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ProfileLink icon={<Terminal />} label="LeetCode" url="https://leetcode.com/u/K-Seeta-Rama-Sreshta/" />
            <ProfileLink icon={<Code2 />} label="GeeksforGeeks" url="https://www.geeksforgeeks.org/profile/kseetaramasreshta" />
            <ProfileLink icon={<GithubIcon />} label="GitHub" url="https://github.com/seetaramasreshta-kommaraju" />
            <ProfileLink icon={<LinkedinIcon />} label="LinkedIn" url="https://www.linkedin.com/in/seeta-rama-sreshta-kommaraju" />
          </div>
        </motion.section>

      </main>

      {/* Footer */}
      <footer className="relative z-10 py-8 text-center text-muted-foreground border-t border-border/40 bg-background/50 backdrop-blur-sm">
        <p>© 2026 Kommaraju Seeta Rama Sreshta. All rights reserved.</p>
        <p className="text-sm mt-2 flex items-center justify-center gap-4">
          <span><Phone className="inline w-3 h-3 mr-1"/> +91 6300383539</span>
          <span><Mail className="inline w-3 h-3 mr-1"/> kseetaramasreshta@gmail.com</span>
        </p>
      </footer>
    </div>
  );
}

const MapPinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
)

const SectionHeader = ({ icon, title }: { icon: React.ReactNode, title: string }) => (
  <div className="flex items-center gap-3 mb-8">
    <div className="p-3 bg-primary/10 text-primary rounded-xl ring-1 ring-primary/20">
      {React.cloneElement(icon as React.ReactElement<any>, { className: "w-6 h-6" })}
    </div>
    <h2 className="text-3xl font-bold font-serif text-card-foreground">{title}</h2>
  </div>
)

const EduCard = ({ degree, school, year, score, featured = false }: any) => (
  <div className={`p-6 rounded-2xl border backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${featured ? 'bg-primary/5 border-primary/20 shadow-primary/5 shadow-lg' : 'bg-card/60 border-border/50 shadow-md shadow-shadow-color/5'}`}>
    <div className="text-sm font-semibold text-primary/80 mb-2 font-mono">{year}</div>
    <h3 className="text-xl font-bold mb-2 text-foreground">{degree}</h3>
    <p className="text-muted-foreground mb-4 font-medium">{school}</p>
    <div className="inline-block px-3 py-1 bg-accent/40 text-accent-foreground text-sm rounded-md font-semibold border border-accent/60">
      {score}
    </div>
  </div>
)

const InterestItem = ({ text }: { text: string }) => (
  <li className="flex items-start gap-4">
    <div className="mt-1.5 flex-shrink-0 w-2 h-2 rounded-full bg-primary ring-4 ring-primary/20"></div>
    <p className="text-lg text-foreground/90 font-medium leading-relaxed">{text}</p>
  </li>
)

const ProfileLink = ({ icon, label, url }: any) => (
  <motion.a 
    variants={{
      hidden: { opacity: 0, scale: 0.9 },
      visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } }
    }}
    href={url}
    target="_blank"
    rel="noreferrer"
    className="flex items-center justify-between p-5 rounded-xl bg-card/60 border border-border/50 backdrop-blur-md hover:bg-secondary/60 hover:border-border transition group"
  >
    <div className="flex items-center gap-4">
      <div className="text-muted-foreground group-hover:text-primary transition-colors">
        {React.cloneElement(icon as React.ReactElement<any>, { className: "w-6 h-6" })}
      </div>
      <span className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">{label}</span>
    </div>
    <ExternalLink className="w-5 h-5 text-muted-foreground/50 group-hover:text-primary/70 transition-colors" />
  </motion.a>
)

export default App;
