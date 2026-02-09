import React from 'react';
import { ArrowRight, CheckCircle2, Zap, Layout, BarChart3, Code2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full min-h-screen overflow-hidden bg-white dark:bg-gray-950 flex items-center pt-20 lg:pt-5 lg:pb-5">
      
      {/* Background Gradients (Subtle) */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-teal-50/50 to-transparent dark:from-teal-900/10 dark:to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Content Side */}
          <div className="flex flex-col space-y-8 max-w-2xl">
            
            {/* Badge - Perfect for a new agency */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-900/30 border border-teal-100 dark:border-teal-800 w-fit"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
              </span>
              <span className="text-xs font-semibold tracking-wide text-teal-700 dark:text-teal-300 uppercase">
                Open for New Collaborations
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-[1.15]"
            >
              Building Digital Excellence with <br className="hidden lg:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-600">
                Code, Design & Strategy
              </span>
            </motion.h1>

            {/* Description Text - Tailored for SanRax Code Solutions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-6 text-lg text-gray-600 dark:text-gray-300"
            >
              <p className="font-medium">
                SanRax Code Solutions is a dynamic, newly established digital agency focused on empowering businesses with next-gen technology. We don't just build websites; we craft digital experiences.
              </p>
              <p>
                From <strong>Custom Web Development</strong> and intuitive <strong>UI/UX Design</strong> to strategic <strong>SEO & Digital Marketing</strong>, we provide the full stack of services you need to launch and grow. As a fresh team, we bring modern perspectives and agile execution to every project.
              </p>
            </motion.div>

            {/* Trust Badges - Focusing on 'Agile' and 'Modern' since it's a new startup */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-gray-500 dark:text-gray-400"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-emerald-500" /> Modern Tech Stack
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-emerald-500" /> SEO Optimization
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-emerald-500" /> Client-Centric
              </div>
            </motion.div>

            {/* CTA Button */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <button 
                onClick={scrollToContact}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-white transition-all bg-teal-600 rounded-lg shadow-lg shadow-teal-600/20 hover:bg-teal-700 hover:shadow-teal-600/40 hover:-translate-y-1"
              >
                Launch Your Project
                <ArrowRight size={18} />
              </button>
            </motion.div>
          </div>

          {/* Right Visual Side (Abstract Tech Graphic) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              
              {/* Card 1: SEO & Growth (Top Right) */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                className="absolute top-0 right-0 w-64 h-64 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 p-6 flex flex-col justify-between z-10"
              >
                <div className="w-12 h-12 rounded-lg bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center mb-4">
                  <BarChart3 className="text-teal-600 dark:text-teal-400" size={24} />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                     <span className="text-sm font-semibold text-gray-600 dark:text-gray-300">SEO Growth</span>
                     <span className="text-xs text-green-500 font-bold">+128%</span>
                  </div>
                  <div className="h-2 w-full bg-gray-100 dark:bg-gray-700 rounded overflow-hidden">
                     <motion.div 
                       initial={{ width: 0 }} animate={{ width: "70%" }} 
                       transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                       className="h-full bg-teal-500" 
                     />
                  </div>
                  <div className="h-2 w-1/2 bg-gray-100 dark:bg-gray-700 rounded"></div>
                </div>
                <div className="mt-4 flex gap-2">
                  <div className="h-8 w-20 bg-teal-50 dark:bg-teal-900/20 rounded-md flex items-center justify-center text-xs text-teal-700 dark:text-teal-300 font-medium">Ranking</div>
                </div>
              </motion.div>

              {/* Card 2: Development & Code (Bottom Left) */}
              <motion.div 
                animate={{ y: [0, 15, 0] }}
                transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-10 left-4 w-72 h-48 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 p-6 z-20"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                    <Code2 className="text-emerald-600 dark:text-emerald-400" size={20} />
                  </div>
                  <div className="px-2 py-1 rounded text-xs bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 font-mono">
                    Development
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-xs text-gray-400">
                    <span>Web & App</span>
                    <span>Optimized</span>
                  </div>
                  <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-teal-500 to-emerald-500 h-2 rounded-full w-[92%]"></div>
                  </div>
                </div>
              </motion.div>

              {/* Card 3: UI/UX & Design (Floating) */}
              <motion.div 
                animate={{ x: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                className="absolute top-32 left-0 w-16 h-16 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-2xl shadow-lg flex items-center justify-center z-30"
              >
                <Layout className="text-white" size={28} />
              </motion.div>

              {/* Decorative Circle */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-dashed border-gray-200 dark:border-gray-700 rounded-full -z-10 animate-[spin_60s_linear_infinite]" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;