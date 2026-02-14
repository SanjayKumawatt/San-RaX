import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, MapPin, Mail, Loader2, Check } from 'lucide-react';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    const data = {
      ...form,
      access_key: "YOUR_ACCESS_KEY_HERE", // <--- YAHAN KEY DAAL DENA
    };

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (result.success) {
        setStatus('success');
        setForm({ name: '', email: '', message: '' });
        // 5 second baad reset
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <section id='contact' className="relative py-24 flex items-center justify-center overflow-hidden bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      
      {/* Background Ambience (Glowing Orbs) */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-600/20 dark:bg-teal-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-600/20 dark:bg-emerald-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto bg-white dark:bg-white/5 backdrop-blur-xl border border-gray-200 dark:border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
          
          {/* Left Side: Dark Info Panel (Keep this dark always for contrast) */}
          <div className="md:w-2/5 bg-gradient-to-br from-teal-900 to-gray-900 p-10 text-white flex flex-col justify-between relative overflow-hidden">
            {/* Texture Overlay */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
            
            <div className="relative z-10 space-y-2">
              <h3 className="text-2xl font-bold">Get in Touch</h3>
              <p className="text-teal-200 text-sm">Have an idea? Let's build it.</p>
            </div>

            <div className="relative z-10 space-y-8 mt-10 md:mt-0">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-white/10 backdrop-blur-md text-teal-300">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Email</p>
                  <a href="mailto:sanraxsolutions@gmail.com" className="text-sm font-medium hover:text-teal-300 transition">
                    sanraxsolutions@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-white/10 backdrop-blur-md text-teal-300">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Location</p>
                  <p className="text-sm font-medium">Jagatpura, Jaipur</p>
                </div>
              </div>
            </div>

            {/* Decorative Circle */}
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-teal-500 rounded-full blur-2xl opacity-40"></div>
          </div>

          {/* Right Side: Clean Form */}
          <div className="md:w-3/5 p-10 bg-white dark:bg-transparent">
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex flex-col items-center justify-center text-center space-y-4"
                >
                  <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mb-2">
                    <Check size={32} strokeWidth={3} />
                  </div>
                  <h4 className="text-2xl font-bold text-gray-800 dark:text-white">Message Sent!</h4>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">We'll get back to you at sanraxsolutions@gmail.com soon.</p>
                </motion.div>
              ) : (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit} 
                  className="space-y-8"
                >
                  <div className="relative">
                    <input 
                      type="text" 
                      name="name" 
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder=" "
                      className="peer w-full bg-transparent border-b-2 border-gray-200 dark:border-gray-700 py-3 text-gray-900 dark:text-white focus:outline-none focus:border-teal-500 transition-colors placeholder-transparent"
                    />
                    <label className="absolute left-0 -top-3.5 text-sm text-teal-600 dark:text-teal-400 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-teal-600">
                      Your Name
                    </label>
                  </div>

                  <div className="relative">
                    <input 
                      type="email" 
                      name="email" 
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder=" "
                      className="peer w-full bg-transparent border-b-2 border-gray-200 dark:border-gray-700 py-3 text-gray-900 dark:text-white focus:outline-none focus:border-teal-500 transition-colors placeholder-transparent"
                    />
                    <label className="absolute left-0 -top-3.5 text-sm text-teal-600 dark:text-teal-400 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-teal-600">
                      Email Address
                    </label>
                  </div>

                  <div className="relative">
                    <textarea 
                      name="message" 
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows="3"
                      placeholder=" "
                      className="peer w-full bg-transparent border-b-2 border-gray-200 dark:border-gray-700 py-3 text-gray-900 dark:text-white focus:outline-none focus:border-teal-500 transition-colors placeholder-transparent resize-none"
                    ></textarea>
                    <label className="absolute left-0 -top-3.5 text-sm text-teal-600 dark:text-teal-400 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-teal-600">
                      Write your message...
                    </label>
                  </div>

                  {status === 'error' && (
                    <p className="text-red-500 text-xs">Failed to send. Please check your internet.</p>
                  )}

                  <button 
                    type="submit" 
                    disabled={status === 'submitting'}
                    className="w-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold py-4 rounded-xl hover:bg-teal-600 dark:hover:bg-teal-500 hover:text-white dark:hover:text-white transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {status === 'submitting' ? <Loader2 className="animate-spin" /> : <>Send Message <Send size={18} /></>}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;