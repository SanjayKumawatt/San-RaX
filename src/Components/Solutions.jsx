import React from 'react';
import { motion } from 'framer-motion';
import {
    Code2, Palette, Megaphone,
    Smartphone, Rocket, Settings,
    ArrowRight, Search
} from 'lucide-react';

const Solutions = () => {

    // Data for Solutions Cards
    const solutions = [
        {
            icon: Code2,
            title: "Custom Web Development",
            desc: "High-performance websites tailored to your business. We build using the latest MERN Stack (MongoDB, Express, React, Node) and Next.js for speed and scalability.",
            color: "text-blue-600"
        },
        {
            icon: Palette,
            title: "UI/UX & Web Design",
            desc: "Design that converts. We create visually stunning, user-friendly interfaces using Figma that look great on mobile and desktop devices.",
            color: "text-purple-600"
        },
        {
            icon: Search,
            title: "SEO Optimization",
            desc: "Get found on Google. Our data-driven SEO strategies help your website rank higher, driving organic traffic and genuine leads to your business.",
            color: "text-green-600"
        },
        {
            icon: Megaphone,
            title: "Digital Marketing",
            desc: "Grow your brand presence. From social media management to paid ad campaigns, we help you reach the right audience at the right time.",
            color: "text-orange-600"
        },
        {
            icon: Smartphone,
            title: "App Development",
            desc: "Need a mobile app? We build cross-platform mobile applications using React Native that offer a native-like experience on both iOS and Android.",
            color: "text-pink-600"
        },
        {
            icon: Settings,
            title: "Tech Consultancy",
            desc: "Confused about technology? We provide expert consultation to help startups choose the right tech stack and architecture for their products.",
            color: "text-teal-600"
        }
    ];

    // Animation Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.5 }
        }
    };

    return (
        <section id="solutions" className="py-20 bg-gray-50 dark:bg-gray-900 relative">

            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
                style={{ backgroundImage: 'radial-gradient(#0d9488 1px, transparent 1px)', backgroundSize: '30px 30px' }}
            />

            <div className="container mx-auto px-4 md:px-6 relative z-10">

                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4"
                    >
                        End-to-End <span className="text-teal-600">Digital Solutions</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-gray-600 dark:text-gray-400"
                    >
                        Whether you need a brand new website, a marketing boost, or a complete digital transformation, SanRax has the expertise to make it happen.
                    </motion.p>
                </div>

                {/* Cards Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {solutions.map((item, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            whileHover={{ y: -5 }}
                            className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-xl hover:shadow-teal-900/5 hover:border-teal-500 dark:hover:border-teal-500 transition-all duration-300 group"
                        >
                            {/* Icon */}
                            <div className={`w-14 h-14 rounded-lg bg-gray-50 dark:bg-gray-900 flex items-center justify-center mb-6 group-hover:bg-teal-50 dark:group-hover:bg-teal-900/30 transition-colors duration-300`}>
                                <item.icon className={`${item.color} group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors`} size={28} />
                            </div>

                            {/* Content */}
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                                {item.title}
                            </h3>

                            <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                                {item.desc}
                            </p>

                        </motion.div>
                    ))}
                </motion.div>

                

            </div>
        </section>
    );
};

export default Solutions;