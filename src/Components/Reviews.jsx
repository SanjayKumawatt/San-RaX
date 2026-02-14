import React from 'react';
import { motion } from 'framer-motion';
import { Quote, ExternalLink } from 'lucide-react';

const Reviews = () => {
  const reviewsData = [
    {
      name: "Rahul Sharma",
      role: "Owner",
      company: "AGRASEN Fitness Club (AFC)",
      review: "SanRax built a high-converting landing page for us. Our monthly gym memberships increased by 40%. Fast and seamless execution.",
      website: "https://agrasen.gymcmd.com/", // Yahan actual website ka link daal dena
      gradient: "from-orange-500 to-red-600"
    },
    {
      name: "Anil Kumawat",
      role: "Director",
      company: "Praggya Institute",
      review: "They developed a robust student portal and LMS for our academy. It handles thousands of students effortlessly. Highly scalable.",
      website: "https://praggya.in/",
      gradient: "from-blue-500 to-indigo-600"
    },
    {
      name: "Amit Jain",
      role: "Founder",
      company: "Waraahi Bakery",
      review: "Excellent e-commerce website! The UI is elegant and our online orders have doubled since the launch. Great team to work with.",
      website: "https://waraahi.com/",
      gradient: "from-teal-500 to-emerald-600"
    },
    {
      name: "Vikram Singh",
      role: "Manager",
      company: "Namami Fitness Studio",
      review: "SanRax developed a custom CRM and lead generation system for our gym. Reduced our paperwork to zero. Highly recommended.",
      website: "https://www.namami.fit/",
      gradient: "from-purple-500 to-fuchsia-600"
    },
    {
      name: "Priya Khandelwal",
      role: "Owner",
      company: "Stepout Cafe",
      review: "They completely redesigned our cafe website. It's now perfectly mobile-responsive and extremely easy for our staff to manage online orders.",
      website: "https://www.stepoutcafe.in/",
      gradient: "from-rose-500 to-pink-600"
    },
    
  ];

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase();
  };

  return (
    <section id="reviews" className="py-24 bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800 relative overflow-hidden transition-colors duration-300">
      
      {/* Background Blurs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-teal-600 dark:text-teal-400 font-bold tracking-widest uppercase text-sm mb-2 block">
              Client Stories
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6">
              What Our Clients Say
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg">
              Delivering high-performance digital solutions to growing businesses and institutes.
            </p>
          </motion.div>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviewsData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="bg-gray-50 dark:bg-gray-900/50 p-8 rounded-3xl border border-gray-200 dark:border-gray-800 hover:shadow-xl hover:shadow-teal-900/5 hover:border-teal-500/30 dark:hover:border-teal-500/30 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <Quote className="text-teal-200 dark:text-teal-900/50 w-12 h-12 mb-6" />
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-base md:text-lg mb-8 italic">
                  "{item.review}"
                </p>
              </div>

              {/* Client Profile & Website Link */}
              <div className="flex items-center justify-between mt-auto border-t border-gray-200 dark:border-gray-800 pt-6">
                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${item.gradient} flex items-center justify-center shadow-md flex-shrink-0`}>
                    <span className="text-white font-bold text-sm tracking-wider">
                      {getInitials(item.name)}
                    </span>
                  </div>
                  
                  {/* Details */}
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white text-base">
                      {item.name}
                    </h4>
                    <p className="text-xs md:text-sm font-medium text-teal-600 dark:text-teal-400">
                      {item.role}, <span className="text-gray-500 dark:text-gray-400">{item.company}</span>
                    </p>
                  </div>
                </div>

                {/* Website Showcase Link */}
                <a 
                  href={item.website} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 text-gray-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors bg-white dark:bg-gray-800 rounded-full shadow-sm border border-gray-100 dark:border-gray-700 group"
                  title="Visit Website"
                >
                  <ExternalLink size={18} className="group-hover:scale-110 transition-transform" />
                </a>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Reviews;