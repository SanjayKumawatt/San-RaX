import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Zap, ShieldCheck, ArrowRight } from 'lucide-react';

const About = () => {
  // Features/Values Data
  const features = [
    {
      icon: Target,
      title: "Result-Driven Strategy",
      desc: "We don't just build websites; we build business tools designed to convert visitors into customers."
    },
    {
      icon: Zap,
      title: "Modern Technology",
      desc: "Say goodbye to slow, outdated sites. We use the latest stack (React, Next.js) for lightning-fast performance."
    },
    {
      icon: Users,
      title: "Client-Centric Approach",
      desc: "We treat your business like our own. You get direct access to the team and transparent updates."
    },
    {
      icon: ShieldCheck,
      title: "Long-Term Partnership",
      desc: "Our relationship doesn't end at launch. We provide ongoing support to help you scale."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-950 relative overflow-hidden">
      
      {/* Decorative Background Element */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-teal-500/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: The Story */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="inline-block px-3 py-1 bg-teal-50 dark:bg-teal-900/20 text-teal-600 dark:text-teal-400 text-sm font-bold rounded-full uppercase tracking-wider">
              About SanRax
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
              Driven by Passion, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-600">
                Powered by Innovation.
              </span>
            </h2>
            
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              Welcome to <strong>SanRax Code Solutions</strong>. We are a new-age digital agency established with a single mission: to help businesses bridge the gap between their ideas and digital reality.
            </p>
            
            <p className="text-base text-gray-500 dark:text-gray-400 leading-relaxed">
              In a world crowded with generic solutions, SanRax stands out by offering personalized, high-performance web and marketing services. Whether you are a startup looking for your first website or an established brand needing a digital makeover, our team is hungry to deliver excellence.
            </p>

            <div className="pt-4">
              <div className="p-4 border-l-4 border-teal-500 bg-gray-50 dark:bg-gray-900/50 italic text-gray-700 dark:text-gray-300">
                "We believe that technology should not just exist; it should solve problems and create value."
              </div>
            </div>

            {/* CTA Link */}
            <motion.a 
              href="#contact" 
              whileHover={{ x: 5 }}
              className="inline-flex items-center gap-2 text-teal-600 dark:text-teal-400 font-bold mt-4 group"
            >
              Start a conversation with us 
              <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
            </motion.a>
          </motion.div>

          {/* Right Side: The Values Grid */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="p-6 bg-white dark:bg-gray-900 rounded-xl shadow-lg shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800 hover:border-teal-500/30 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-teal-50 dark:bg-teal-900/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-teal-600 transition-colors duration-300">
                  <feature.icon className="text-teal-600 dark:text-teal-400 group-hover:text-white transition-colors duration-300" size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;