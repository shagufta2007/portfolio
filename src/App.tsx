import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Github, 
  Linkedin, 
  Twitter, 
  Instagram, 
  Facebook, 
  Mail, 
  Phone, 
  ExternalLink, 
  Code, 
  Layout, 
  Database, 
  Zap, 
  Menu, 
  X, 
  Moon, 
  Sun,
  ChevronRight,
  Send,
  Plus,
  Trash2
} from 'lucide-react';
import axios from 'axios';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Types
interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tech_stack: string;
  live_demo: string;
  github_link: string;
}

// Form Schema
const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAppLoading, setIsAppLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminMessages, setAdminMessages] = useState<any[]>([]);
  const [newProject, setNewProject] = useState({
    title: "",
    description: "",
    image: "",
    tech_stack: "",
    live_demo: "",
    github_link: ""
  });

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPassword === "admin123") { // Simple password for demo
      setIsAdminAuthenticated(true);
      fetchAdminData();
    } else {
      alert("Invalid password");
    }
  };

  const fetchAdminData = async () => {
    try {
      const [projectsRes, messagesRes] = await Promise.all([
        axios.get("/api/projects"),
        axios.get("/api/messages")
      ]);
      setProjects(projectsRes.data);
      setAdminMessages(messagesRes.data);
    } catch (error) {
      console.error("Error fetching admin data:", error);
    }
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post("/api/projects", newProject);
      setNewProject({ title: "", description: "", image: "", tech_stack: "", live_demo: "", github_link: "" });
      fetchAdminData();
      alert("Project added successfully!");
    } catch (error) {
      alert("Error adding project");
    }
  };

  const handleDeleteProject = async (id: number) => {
    if (window.confirm("Are you sure?")) {
      try {
        await axios.delete(`/api/projects/${id}`);
        fetchAdminData();
      } catch (error) {
        alert("Error deleting project");
      }
    }
  };

  useEffect(() => {
    // Simulate app loading
    const timer = setTimeout(() => {
      setIsAppLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await axios.get('/api/projects');
        setProjects(response.data);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    try {
      await axios.post('/api/contact', data);
      
      const whatsappNumber = "+923337044053";
      const whatsappMessage = `New Contact from Portfolio:\nName: ${data.name}\nEmail: ${data.email}\nMessage: ${data.message}`;
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
      
      window.open(whatsappUrl, '_blank');
      
      reset();
      alert("Message sent successfully!");
    } catch (error) {
      console.error("Error sending message:", error);
      alert("Failed to send message. Please try again.");
    }
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
      setIsMenuOpen(false);
    }
  };

  const nextProject = () => {
    setCurrentProjectIndex((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setCurrentProjectIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  return (
    <div className={cn("min-h-screen font-sans selection:bg-accent/30", isDarkMode && "dark")}>
      <AnimatePresence>
        {isAppLoading && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-primary"
          >
            <div className="text-center">
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="text-6xl font-black text-white mb-6"
              >
                SR<span className="text-accent">.</span>
              </motion.div>
              <div className="w-64 h-1.5 bg-white/10 rounded-full overflow-hidden relative">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                  className="absolute inset-0 w-full h-full bg-accent"
                />
              </div>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-4 text-white/60 font-medium tracking-widest uppercase text-xs"
              >
                Loading Excellence
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Admin Dashboard Overlay */}
      <AnimatePresence>
        {isAdminOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-white dark:bg-slate-950 overflow-y-auto p-4 md:p-8"
          >
            <div className="max-w-4xl mx-auto">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold text-primary dark:text-white">Admin Dashboard</h2>
                <button
                  onClick={() => setIsAdminOpen(false)}
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <X className="w-6 h-6 text-gray-600 dark:text-gray-400" />
                </button>
              </div>

              {!isAdminAuthenticated ? (
                <div className="flex flex-col items-center justify-center min-h-[50vh]">
                  <form onSubmit={handleAdminLogin} className="w-full max-w-sm space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Admin Password</label>
                      <input
                        type="password"
                        value={adminPassword}
                        onChange={(e) => setAdminPassword(e.target.value)}
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-accent outline-none"
                        placeholder="Enter password..."
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-2 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                    >
                      Login
                    </button>
                    <p className="text-xs text-center text-gray-500">Hint: admin123</p>
                  </form>
                </div>
              ) : (
                <div className="space-y-12 pb-20">
                  {/* Add Project Section */}
                  <section className="bg-gray-50 dark:bg-slate-900 p-6 rounded-2xl border border-gray-200 dark:border-slate-800">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-gray-900 dark:text-white">
                      <Plus className="w-5 h-5 text-accent" /> Add New Project
                    </h3>
                    <form onSubmit={handleAddProject} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Project Title"
                        value={newProject.title}
                        onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                        className="px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white"
                        required
                      />
                      <input
                        type="text"
                        placeholder="Image URL"
                        value={newProject.image}
                        onChange={(e) => setNewProject({ ...newProject, image: e.target.value })}
                        className="px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white"
                        required
                      />
                      <input
                        type="text"
                        placeholder="Tech Stack (comma separated)"
                        value={newProject.tech_stack}
                        onChange={(e) => setNewProject({ ...newProject, tech_stack: e.target.value })}
                        className="px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white"
                        required
                      />
                      <input
                        type="text"
                        placeholder="Live Demo Link"
                        value={newProject.live_demo}
                        onChange={(e) => setNewProject({ ...newProject, live_demo: e.target.value })}
                        className="px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white"
                      />
                      <input
                        type="text"
                        placeholder="GitHub Link"
                        value={newProject.github_link}
                        onChange={(e) => setNewProject({ ...newProject, github_link: e.target.value })}
                        className="px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white"
                      />
                      <textarea
                        placeholder="Description"
                        value={newProject.description}
                        onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                        className="md:col-span-2 px-4 py-2 rounded-lg border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white h-24"
                        required
                      />
                      <button
                        type="submit"
                        className="md:col-span-2 py-3 bg-accent text-white rounded-lg font-bold hover:bg-accent/90 transition-colors"
                      >
                        Create Project
                      </button>
                    </form>
                  </section>

                  {/* Manage Projects Section */}
                  <section>
                    <h3 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">Manage Projects</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {projects.map((project) => (
                        <div key={project.id} className="flex items-center justify-between p-4 bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700">
                          <div className="flex items-center gap-4">
                            <img src={project.image} alt="" className="w-12 h-12 rounded object-cover" />
                            <div>
                              <p className="font-bold text-gray-900 dark:text-white">{project.title}</p>
                              <p className="text-xs text-gray-500">{project.tech_stack}</p>
                            </div>
                          </div>
                          <button
                            onClick={() => handleDeleteProject(project.id)}
                            className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Messages Section */}
                  <section>
                    <h3 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">Recent Messages</h3>
                    <div className="space-y-4">
                      {adminMessages.map((msg) => (
                        <div key={msg.id} className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <p className="font-bold text-gray-900 dark:text-white">{msg.name}</p>
                              <p className="text-sm text-gray-500">{msg.email}</p>
                            </div>
                            <p className="text-xs text-gray-400">{new Date(msg.created_at).toLocaleDateString()}</p>
                          </div>
                          <p className="text-gray-700 dark:text-gray-300 text-sm">{msg.message}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/90 dark:bg-bg-dark/90 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-3xl font-black tracking-tighter text-primary dark:text-white"
            >
              SHAGUFTA<span className="text-accent">.</span>
            </motion.div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-10">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={cn(
                    "text-sm font-bold tracking-tight transition-all hover:text-accent relative group",
                    activeSection === item.id ? "text-accent" : "text-slate-600 dark:text-slate-400"
                  )}
                >
                  {item.label}
                  <span className={cn(
                    "absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full",
                    activeSection === item.id ? "w-full" : ""
                  )} />
                </button>
              ))}
              <div className="h-6 w-px bg-slate-200 dark:border-slate-800" />
              <button
                onClick={() => setIsAdminOpen(true)}
                className="text-xs font-bold text-slate-400 hover:text-accent transition-colors uppercase tracking-widest border border-slate-200 dark:border-slate-800 px-3 py-1 rounded-full"
              >
                Admin
              </button>
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-accent transition-all"
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>

            {/* Mobile Nav Toggle */}
            <div className="md:hidden flex items-center space-x-4">
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400"
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-xl text-slate-600 dark:text-slate-400"
              >
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden bg-white dark:bg-bg-dark border-b border-slate-200 dark:border-slate-800 shadow-2xl"
            >
              <div className="px-6 pt-4 pb-10 space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="block w-full text-left px-4 py-5 text-xl font-bold text-slate-800 dark:text-slate-200 hover:text-accent hover:bg-slate-50 dark:hover:bg-slate-900 rounded-2xl transition-all"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main>
        {/* Hero Section */}
        <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="text-left">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  className="inline-flex items-center px-4 py-2 rounded-full bg-accent/10 text-accent font-bold text-sm mb-6 border border-accent/20"
                >
                  <span className="relative flex h-2 w-2 mr-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                  </span>
                  Available for new projects
                </motion.div>
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="text-6xl lg:text-8xl font-black text-primary dark:text-white mb-6 leading-[0.9]"
                >
                  Shagufta <br />
                  <span className="text-accent">Rani</span>
                </motion.h1>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="h-16 mb-8"
                >
                  <TypingAnimation />
                </motion.div>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="max-w-xl text-xl text-slate-700 dark:text-slate-300 mb-12 font-medium leading-relaxed"
                >
                  Building high-end digital experiences with a focus on performance, aesthetics, and user-centric design.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="flex flex-wrap gap-6"
                >
                  <button 
                    onClick={() => scrollToSection('contact')}
                    className="group relative px-10 py-5 bg-primary dark:bg-accent text-white rounded-2xl font-bold transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-primary/30"
                  >
                    Hire Me
                    <ChevronRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button 
                    onClick={() => scrollToSection('projects')}
                    className="px-10 py-5 bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-2 border-slate-200 dark:border-slate-800 rounded-2xl font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
                  >
                    View Work
                  </button>
                </motion.div>
              </div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="relative hidden lg:block"
              >
                <div className="relative z-10 w-full aspect-square rounded-[3rem] overflow-hidden border-8 border-white dark:border-slate-800 shadow-2xl">
                  <img 
                    src="/devstand.png" 
                    alt="Shagufta Rani" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                {/* Decorative shapes */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl animate-pulse" />
                <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-pulse delay-1000" />
              </motion.div>
            </div>
          </div>
          
          {/* Background Animation */}
          <div className="absolute inset-0 -z-10 opacity-30 dark:opacity-10">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#0B3D91_0%,transparent_50%)]" />
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-32 bg-white dark:bg-bg-dark">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-6">
                    <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-xl">
                      <img src="/code.jpg" alt="Dev" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="p-8 bg-primary text-white rounded-3xl">
                      <h4 className="text-4xl font-black mb-1">3+</h4>
                      <p className="text-sm font-medium opacity-80 uppercase tracking-widest">Years Exp.</p>
                    </div>
                  </div>
                  <div className="space-y-6 pt-12">
                    <div className="p-8 bg-accent text-white rounded-3xl">
                      <h4 className="text-4xl font-black mb-1">50+</h4>
                      <p className="text-sm font-medium opacity-80 uppercase tracking-widest">Projects</p>
                    </div>
                    <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-xl">
                      <img src="/codee.jpg" alt="Dev" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-sm font-black text-accent uppercase tracking-[0.3em] mb-4">Discovery</h2>
                <h3 className="text-4xl lg:text-5xl font-black mb-8 text-slate-900 dark:text-white leading-tight">
                  Passionate about <br />
                  <span className="text-primary">Clean Code</span> & <br />
                  User Experience.
                </h3>
                <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                  I am Shagufta Rani, a Full Stack Developer based in Pakistan. I specialize in building robust backends and pixel-perfect frontends. My goal is to bridge the gap between complex logic and intuitive design.
                </p>
                <div className="space-y-6 mb-10">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-900 flex items-center justify-center shrink-0">
                      <Zap className="text-accent" size={24} />
                    </div>
                    <div>
                      <h5 className="font-bold text-slate-900 dark:text-white">Fast Performance</h5>
                      <p className="text-slate-600 dark:text-slate-400 text-sm">Optimized for speed and efficiency.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-900 flex items-center justify-center shrink-0">
                      <Layout className="text-primary" size={24} />
                    </div>
                    <div>
                      <h5 className="font-bold text-slate-900 dark:text-white">Responsive Design</h5>
                      <p className="text-slate-600 dark:text-slate-400 text-sm">Looks great on any screen size.</p>
                    </div>
                  </div>
                </div>
                <button className="px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-bold hover:scale-105 transition-all">
                  Download CV
                </button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-32 bg-bg-light dark:bg-slate-900/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 className="text-sm font-black text-accent uppercase tracking-[0.3em] mb-4">Expertise</h2>
              <h3 className="text-4xl lg:text-5xl font-black text-slate-900 dark:text-white">My Technical Skills</h3>
            </div>
            
            <div className="grid md:grid-cols-2 gap-x-20 gap-y-12">
              {skillData.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <skill.icon size={18} className="text-primary" />
                      {skill.name}
                    </span>
                    <span className="text-accent font-black">{skill.level}%</span>
                  </div>
                  <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Carousel Section */}
        {/* Projects Carousel Section */}
<section id="projects" className="py-32 overflow-hidden">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
      <div className="text-left">
        <h2 className="text-sm font-black text-accent uppercase tracking-[0.3em] mb-4">
          Portfolio
        </h2>
        <h3 className="text-4xl lg:text-5xl font-black text-slate-900 dark:text-white">
          Featured Work
        </h3>
      </div>

      <div className="flex gap-4">
        <button
          onClick={prevProject}
          className="w-14 h-14 rounded-2xl border-2 border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-all"
        >
          <ChevronRight className="rotate-180" size={24} />
        </button>

        <button
          onClick={nextProject}
          className="w-14 h-14 rounded-2xl border-2 border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-all"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>

    <div className="relative">

      {/* Loading */}
      {isLoading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      ) : projects.length === 0 ? (

        /* No Projects */
        <p className="text-center text-gray-500 text-lg">
          No projects available
        </p>

      ) : (

        <div className="relative h-[600px] lg:h-[500px]">

          <AnimatePresence mode="wait">
            <motion.div
              key={currentProjectIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="absolute inset-0 grid lg:grid-cols-2 gap-12 items-center"
            >

              {/* Project Image */}
              <div className="relative group">
                <div className="aspect-video rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800">

               <img
  src={
    [
      "/portflio.png",
      "/rest.jpg",
      "/dash.jpg"
    ][currentProjectIndex % 3]
  }
  alt={projects[currentProjectIndex]?.title || "Project Image"}
  className="w-full h-full object-cover"
/>

                </div>

                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent rounded-3xl flex items-center justify-center text-white font-black text-4xl shadow-xl">
                  0{currentProjectIndex + 1}
                </div>
              </div>

              {/* Project Content */}
              <div className="space-y-6">

                {/* Tech Stack */}
                {projects[currentProjectIndex]?.tech_stack && (
                  <div className="flex flex-wrap gap-2">

                    {projects[currentProjectIndex]?.tech_stack
                      ?.split(",")
                      ?.map((tech, i) => (

                        <span
                          key={i}
                          className="px-4 py-1.5 bg-primary/10 text-primary dark:text-accent dark:bg-accent/10 text-xs font-bold rounded-full uppercase tracking-wider"
                        >
                          {tech.trim()}
                        </span>

                      ))}

                  </div>
                )}

                <h4 className="text-4xl font-black text-slate-900 dark:text-white">
                  {projects[currentProjectIndex]?.title || "Project Title"}
                </h4>

                <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                  {projects[currentProjectIndex]?.description ||
                    "Project description not available"}
                </p>

                <div className="flex gap-6 pt-4">

                  {projects[currentProjectIndex]?.live_demo && (
                    <a
                      href={projects[currentProjectIndex]?.live_demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-8 py-4 bg-primary text-white rounded-2xl font-bold hover:scale-105 transition-all shadow-lg shadow-primary/20"
                    >
                      Live Preview
                    </a>
                  )}

                  {projects[currentProjectIndex]?.github_link && (
                    <a
                      href={projects[currentProjectIndex]?.github_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-8 py-4 border-2 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-2xl font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
                    >
                      Source Code
                    </a>
                  )}

                </div>

              </div>

            </motion.div>
          </AnimatePresence>

        </div>

      )}
    </div>
  </div>
</section>

        {/* Services Section */}
        <section id="services" className="py-32 bg-white dark:bg-bg-dark">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 className="text-sm font-black text-accent uppercase tracking-[0.3em] mb-4">Solutions</h2>
              <h3 className="text-4xl lg:text-5xl font-black text-slate-900 dark:text-white">What I Do</h3>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {serviceData.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group p-10 bg-bg-light dark:bg-slate-900/50 rounded-[2.5rem] border border-transparent hover:border-accent/30 hover:bg-white dark:hover:bg-slate-900 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2"
                >
                  <div className="w-16 h-16 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:bg-accent group-hover:text-white transition-all duration-500">
                    <service.icon size={32} />
                  </div>
                  <h4 className="text-2xl font-black mb-4 text-slate-900 dark:text-white group-hover:text-accent transition-colors">
                    {service.title}
                  </h4>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
                    {service.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 bg-primary text-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-20">
              <div>
                <h2 className="text-sm font-black text-accent uppercase tracking-[0.3em] mb-6">Contact</h2>
                <h3 className="text-5xl lg:text-7xl font-black mb-10 leading-tight">
                  Let's make <br />
                  something <br />
                  <span className="text-accent">Amazing.</span>
                </h3>
                
                <div className="space-y-10">
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-white/10 rounded-3xl flex items-center justify-center backdrop-blur-md">
                      <Mail className="text-accent" size={28} />
                    </div>
                    <div>
                      <p className="text-white/60 font-bold uppercase tracking-widest text-xs mb-1">Email</p>
                      <p className="text-xl font-bold">shguftarani234@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-white/10 rounded-3xl flex items-center justify-center backdrop-blur-md">
                      <Phone className="text-accent" size={28} />
                    </div>
                    <div>
                      <p className="text-white/60 font-bold uppercase tracking-widest text-xs mb-1">WhatsApp</p>
                      <p className="text-xl font-bold">+92 333 7044053</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-20">
                  <p className="font-black uppercase tracking-[0.2em] text-xs mb-8 text-white/40">Social Presence</p>
                  <div className="flex gap-4">
                    {[
                      { icon: Github, link: 'https://github.com/shguftarani' },
                      { icon: Linkedin, link: 'https://linkedin.com/in/shguftarani' },
                      { icon: Twitter, link: 'https://twitter.com/shguftarani' },
                      { icon: Instagram, link: 'https://instagram.com/shguftarani' },
                      { icon: Facebook, link: 'https://facebook.com/shguftarani' }
                    ].map((social, i) => (
                      <a 
                        key={i}
                        href={social.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center hover:bg-accent hover:scale-110 transition-all backdrop-blur-md"
                      >
                        <social.icon size={24} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-white p-12 rounded-[3rem] shadow-2xl"
              >
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-slate-900 font-bold mb-3 text-sm uppercase tracking-wider">Name</label>
                      <input 
                        {...register('name')}
                        className={cn(
                          "w-full px-6 py-4 bg-slate-50 border-2 rounded-2xl text-slate-900 focus:ring-4 focus:ring-primary/10 outline-none transition-all",
                          errors.name ? "border-red-500" : "border-slate-100"
                        )}
                        placeholder="Your Name"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-900 font-bold mb-3 text-sm uppercase tracking-wider">Email</label>
                      <input 
                        {...register('email')}
                        className={cn(
                          "w-full px-6 py-4 bg-slate-50 border-2 rounded-2xl text-slate-900 focus:ring-4 focus:ring-primary/10 outline-none transition-all",
                          errors.email ? "border-red-500" : "border-slate-100"
                        )}
                        placeholder="Email Address"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-slate-900 font-bold mb-3 text-sm uppercase tracking-wider">Message</label>
                    <textarea 
                      {...register('message')}
                      rows={5}
                      className={cn(
                        "w-full px-6 py-4 bg-slate-50 border-2 rounded-2xl text-slate-900 focus:ring-4 focus:ring-primary/10 outline-none transition-all resize-none",
                        errors.message ? "border-red-500" : "border-slate-100"
                      )}
                      placeholder="Tell me about your vision..."
                    />
                  </div>
                  <button 
                    disabled={isSubmitting}
                    className="w-full py-6 bg-primary text-white rounded-2xl font-black text-lg uppercase tracking-widest hover:bg-primary/90 transition-all shadow-xl shadow-primary/30 flex items-center justify-center gap-3 disabled:opacity-50"
                  >
                    {isSubmitting ? "Sending..." : (
                      <>
                        Send Message <Send size={20} />
                      </>
                    )}
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
          
          {/* Background shapes */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-[120px] -z-0" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-[120px] -z-0" />
        </section>
      </main>

      <footer className="bg-primary text-white py-16">
  <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">

    <div>
      <h2 className="text-3xl font-bold mb-4">
        Shagufta<span className="text-accent">.</span>
      </h2>
      <p className="text-slate-400">
        Professional Web Developer specializing in modern, fast and scalable
        web applications using React, Node.js and modern technologies.
      </p>
    </div>

    <div>
      <h3 className="font-bold text-lg mb-4">Quick Links</h3>
      <ul className="space-y-2 text-slate-400">
        <li><a href="#home" className="hover:text-accent">Home</a></li>
        <li><a href="#about" className="hover:text-accent">About</a></li>
        <li><a href="#projects" className="hover:text-accent">Projects</a></li>
        <li><a href="#contact" className="hover:text-accent">Contact</a></li>
      </ul>
    </div>

    <div>
      <h3 className="font-bold text-lg mb-4">Contact</h3>
      <p className="text-slate-400">Email: shguftarani234@gmail.com</p>
      <p className="text-slate-400">WhatsApp: +92 333 7044053</p>
      <p className="text-slate-400">Location: Pakistan</p>
    </div>

  </div>

  <div className="border-t border-slate-800 mt-10 pt-6 text-center text-slate-500">
    © {new Date().getFullYear()} Shagufta Rani — All Rights Reserved
  </div>
</footer>
    </div>
  );
}

function TypingAnimation() {
  const titles = ["Full Stack Developer", "React Developer", "Web Designer", "UI/UX Enthusiast"];
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % titles.length;
      const fullText = titles[i];

      setText(isDeleting 
        ? fullText.substring(0, text.length - 1) 
        : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 50 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  return (
    <div className="text-3xl lg:text-4xl font-black text-slate-800 dark:text-slate-200 flex items-center">
      {text}
      <motion.span 
        animate={{ opacity: [1, 0] }}
        transition={{ repeat: Infinity, duration: 0.8 }}
        className="inline-block w-1.5 h-10 bg-accent ml-2"
      />
    </div>
  );
}

const skillData = [
  { name: 'React.js', level: 95, icon: Zap },
  { name: 'Node.js', level: 88, icon: Database },
  { name: 'JavaScript (ES6+)', level: 92, icon: Code },
  { name: 'MongoDB', level: 85, icon: Database },
  { name: 'Tailwind CSS', level: 98, icon: Layout },
  { name: 'TypeScript', level: 82, icon: Code },
  { name: 'REST APIs', level: 90, icon: Zap },
  { name: 'Git & GitHub', level: 85, icon: Github },
];

const serviceData = [
  {
    title: 'Web Architecture',
    description: 'Designing scalable and robust full-stack systems from the ground up.',
    icon: Database
  },
  {
    title: 'Interface Design',
    description: 'Creating stunning, high-fidelity user interfaces that convert users.',
    icon: Layout
  },
  {
    title: 'API Integration',
    description: 'Seamlessly connecting frontends with complex backend services and third-party APIs.',
    icon: Zap
  },
  {
    title: 'Performance Tuning',
    description: 'Optimizing load times and runtime performance for the smoothest experience.',
    icon: Code
  }
];

function AnimatedText() {
  const titles = ["Full Stack Developer", "React Developer", "Web Designer"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-full flex justify-center items-center overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="text-2xl lg:text-3xl font-medium text-slate-700 dark:text-slate-300"
        >
          {titles[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

const skills = [
  { name: 'HTML5', icon: Layout },
  { name: 'CSS3', icon: Layout },
  { name: 'JavaScript', icon: Code },
  { name: 'React', icon: Zap },
  { name: 'Node.js', icon: Database },
  { name: 'MongoDB', icon: Database },
  { name: 'REST APIs', icon: Code },
  { name: 'Git', icon: Github },
];

const services = [
  {
    title: 'Web Development',
    description: 'Building full-stack web applications with modern frameworks and best practices.',
    icon: Code
  },
  {
    title: 'Frontend Development',
    description: 'Creating responsive and interactive user interfaces using React and Tailwind CSS.',
    icon: Layout
  },
  {
    title: 'React Development',
    description: 'Specialized in building complex React applications with state management and optimizations.',
    icon: Zap
  },
  {
    title: 'Website Optimization',
    description: 'Improving website performance, SEO, and user experience for better engagement.',
    icon: Zap
  }
];
