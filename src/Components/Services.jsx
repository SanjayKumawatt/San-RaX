import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Monitor, PenTool, TrendingUp, ArrowRight } from 'lucide-react';

const Services = () => {
  
  const servicesData = [
    {
      id: "01",
      category: "Development",
      title: "Scalable Web & App Development",
      description: "We don't rely on templates. We build custom, high-performance websites and applications tailored to your business goals. Using the MERN stack and Next.js, we ensure your platform is fast, secure, and ready to scale.",
      features: ["Custom React/Next.js Websites", "E-commerce Stores (Shopify/Woo)", "Progressive Web Apps (PWA)", "API Integration & Backend"],
      icon: Monitor,
      align: "left" // Image on Left, Text on Right
    },
    {
      id: "02",
      category: "Design",
      title: "UI/UX & Brand Identity",
      description: "First impressions matter. Our design team creates intuitive and visually stunning interfaces that keep your users engaged. We focus on user journey mapping to ensure every click leads to a conversion.",
      features: ["Wireframing & Prototyping (Figma)", "Mobile-First Responsive Design", "Logo & Brand Guidelines", "User Experience Research"],
      icon: PenTool,
      align: "right" // Image on Right, Text on Left
    },
    {
      id: "03",
      category: "Marketing",
      title: "SEO & Digital Growth",
      description: "A great website is useless if no one sees it. Our digital marketing strategies are data-driven. We help you rank higher on Google and reach your target audience through precise ad campaigns.",
      features: ["Technical & On-Page SEO", "Social Media Management", "PPC & Google Ads", "Content Strategy & Copywriting"],
      icon: TrendingUp,
      align: "left" // Image on Left, Text on Right
    }
  ];

  return (
    <section id='services' className="py-24 bg-white dark:bg-gray-950 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-teal-600 dark:text-teal-400 font-bold tracking-wider uppercase text-sm"
          >
            What We Do Best
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-2 text-3xl md:text-5xl font-bold text-gray-900 dark:text-white"
          >
            Our Core <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-600">Expertise</span>
          </motion.h2>
        </div>

        {/* Services List */}
        <div className="space-y-24 md:space-y-32">
          {servicesData.map((service, index) => (
            <div 
              key={service.id} 
              className={`flex flex-col md:flex-row gap-10 md:gap-20 items-center ${service.align === 'right' ? 'md:flex-row-reverse' : ''}`}
            >
              
              {/* Image/Visual Side */}
              <motion.div 
                initial={{ opacity: 0, x: service.align === 'left' ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7 }}
                className="w-full md:w-1/2"
              >
                <div className="relative group">
                  {/* Abstract Background Blotches */}
                  <div className="absolute -inset-4 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-2xl opacity-20 blur-lg group-hover:opacity-30 transition-opacity duration-500" />
                  
                  {/* Main Card */}
                  <div className="relative aspect-video bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 flex items-center justify-center overflow-hidden">
                    {/* Decorative Elements inside card */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-teal-100 dark:bg-teal-900/20 rounded-bl-full" />
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-emerald-100 dark:bg-emerald-900/20 rounded-tr-full" />
                    
                    {/* Big Icon */}
                    <service.icon size={80} className="text-teal-600 dark:text-teal-400 relative z-10 drop-shadow-lg" />
                    
                    {/* Floating Badge */}
                    <div className="absolute bottom-6 right-6 px-4 py-2 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-100 dark:border-gray-700 text-sm font-bold text-gray-700 dark:text-gray-300 z-20">
                      {service.category} Expert
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Text Content Side */}
              <motion.div 
                initial={{ opacity: 0, x: service.align === 'left' ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="w-full md:w-1/2 space-y-6"
              >
                <div className="flex items-center gap-4">
                  <span className="text-5xl font-extrabold text-gray-200 dark:text-gray-800">
                    {service.id}
                  </span>
                  <div className="h-px w-20 bg-teal-500"></div>
                </div>

                <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
                  {service.title}
                </h3>
                
                <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-gray-700 dark:text-gray-300 font-medium">
                      <CheckCircle2 size={20} className="text-teal-500 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                
              </motion.div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;