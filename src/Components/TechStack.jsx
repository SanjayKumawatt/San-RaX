import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, Globe, Database, Server, 
  Layout, ShoppingBag, PenTool, 
  Smartphone, BarChart3, Cloud, 
  Cpu, Search 
} from 'lucide-react';

const techStack = [
  { name: "React.js", icon: Code2, category: "Frontend" },
  { name: "Next.js", icon: Globe, category: "SEO & Speed" },
  { name: "Node.js", icon: Server, category: "Backend" },
  { name: "TypeScript", icon: Cpu, category: "Type Safe" },
  { name: "Tailwind CSS", icon: Layout, category: "Design" },
  { name: "MongoDB", icon: Database, category: "Database" },
  { name: "WordPress", icon: Layout, category: "CMS" },
  { name: "Shopify", icon: ShoppingBag, category: "E-commerce" },
  { name: "Figma", icon: PenTool, category: "UI/UX" },
  { name: "Google SEO", icon: Search, category: "Marketing" },
  { name: "Analytics", icon: BarChart3, category: "Growth" },
  { name: "React Native", icon: Smartphone, category: "Mobile App" },
];

const TechStack = () => {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900 border-y border-gray-200 dark:border-gray-800 overflow-hidden">
      <div className="container mx-auto px-4 mb-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-3">
            Powered by Modern Technologies
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            At <span className="text-teal-600 font-semibold">SanRax</span>, we use the latest tech stack to ensure your digital products are fast, secure, and scalable.
          </p>
        </motion.div>
      </div>

      {/* Slider Container */}
      <div className="relative flex w-full">
        
        {/* Gradients to fade edges (Left & Right) - Makes it look premium */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-gray-50 to-transparent dark:from-gray-900 z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-gray-50 to-transparent dark:from-gray-900 z-10" />

        {/* Moving Track */}
        <div className="flex overflow-hidden w-full">
          <motion.div
            className="flex gap-6 pl-6"
            animate={{ x: "-50%" }}
            transition={{ 
              ease: "linear", 
              duration: 30, // Adjust speed: Higher number = Slower
              repeat: Infinity 
            }}
            // Duplicate the array to create seamless loop
            style={{ width: "fit-content" }}
          >
            {[...techStack, ...techStack].map((tech, index) => (
              <div
                key={`${tech.name}-${index}`}
                className="flex items-center gap-3 px-6 py-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm min-w-[200px] group hover:border-teal-500 dark:hover:border-teal-400 transition-colors duration-300"
              >
                {/* Icon Box */}
                <div className="p-2 rounded-lg bg-teal-50 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 group-hover:bg-teal-600 group-hover:text-white dark:group-hover:bg-teal-500 transition-colors duration-300">
                  <tech.icon size={24} />
                </div>
                
                {/* Text Info */}
                <div className="flex flex-col">
                  <span className="font-bold text-gray-800 dark:text-gray-100 text-base whitespace-nowrap">
                    {tech.name}
                  </span>
                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    {tech.category}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;