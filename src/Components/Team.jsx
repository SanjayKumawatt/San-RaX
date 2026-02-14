import React from 'react';
import { motion } from 'framer-motion';

const Team = () => {

  const teamMembers = [
    {
      name: "Rahul Singh",
      role: "Founder & Managing Director",
      desc: "Visionary leader focusing on business strategy, client relations, and company growth.",
      gradient: "bg-gradient-to-br from-blue-600 to-indigo-700"
    },
    {
      name: "Sanjay Kumawat",
      role: "Co-Founder & Technical Lead",
      desc: "The tech brain behind SanRax. Expert in MERN Stack, system architecture, and scalable solutions.",
      gradient: "bg-gradient-to-br from-teal-500 to-emerald-600"
    },
    {
      name: "Rajeev Sharma",
      role: "Head of Engineering",
      desc: "Leads the development team and ensures code quality across all projects.",
      gradient: "bg-gradient-to-br from-purple-500 to-fuchsia-600"
    },
    {
      name: "Akash Rathore",
      role: "Senior Software Engineer",
      desc: "Specialist in backend systems, API integrations, and cloud automation.",
      gradient: "bg-gradient-to-br from-rose-500 to-pink-600"
    },
    {
      name: "Anisha Yogi",
      role: "Product & UX Lead",
      desc: "Ensures that every product we build is intuitive, user-friendly, and beautiful.",
      gradient: "bg-gradient-to-br from-amber-500 to-orange-600"
    },
    {
      name: "Kunal Singh",
      role: "DevOps & Security",
      desc: "Handles server deployments, cybersecurity, and performance optimization.",
      gradient: "bg-gradient-to-br from-cyan-500 to-blue-600"
    }
  ];

  // Function to get initials from name (e.g. "Rahul Singh" -> "RS")
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase();
  };

  return (
    <section id="team" className="py-24 bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-teal-600 dark:text-teal-400 font-bold tracking-widest uppercase text-sm mb-2 block">
              Our People
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6">
              Meet the Team
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg">
              The passionate minds building the future of technology at SanRax.
            </p>
          </motion.div>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 border border-gray-200 dark:border-gray-800 hover:shadow-xl hover:shadow-gray-200/50 dark:hover:shadow-none hover:border-teal-500/30 dark:hover:border-teal-500/30 transition-all duration-300 text-center group"
            >
              {/* Initials Avatar (No Image) */}
              <div className={`w-24 h-24 mx-auto mb-6 rounded-full ${member.gradient} flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                <span className="text-2xl font-bold text-white tracking-widest">
                  {getInitials(member.name)}
                </span>
              </div>

              {/* Name & Role */}
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                {member.name}
              </h3>
              
              <div className="inline-block px-3 py-1 mt-2 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-xs font-bold text-teal-600 dark:text-teal-400 mb-4 uppercase tracking-wide">
                {member.role}
              </div>

              {/* Description */}
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                {member.desc}
              </p>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Team;