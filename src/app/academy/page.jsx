'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen, Layers, Users, Star, ArrowRight, PlayCircle } from 'lucide-react';
import Link from 'next/link';

const AcademyPage = () => {
  const categories = [
    { title: 'Personal Branding', courses: 12, icon: Star, color: 'text-amber-500', bg: 'bg-amber-50' },
    { title: 'Modern Journalism', courses: 8, icon: BookOpen, color: 'text-blue-500', bg: 'bg-blue-50' },
    { title: 'Digital Marketing', courses: 15, icon: Layers, color: 'text-purple-500', bg: 'bg-purple-50' },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] pt-24 pb-20">
      <div className="container mx-auto px-6">
        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-24">
          <div className="flex-1 max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 mb-6"
            >
              <GraduationCap className="text-primary" size={24} />
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400">NextZeni Academy</span>
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold text-slate-900 mb-8 leading-[1.1]"
            >
              Master the art of <span className="gradient-text">Creator Economy</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-slate-600 mb-10 leading-relaxed"
            >
              High-impact courses designed for writers, creators, and professionals who want to dominate their niche.
            </motion.p>
            <div className="flex flex-wrap gap-4">
              <Link href="/courses">
                <button className="btn-premium group flex items-center gap-2">
                  Browse Courses <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              <button className="px-8 py-3 rounded-xl font-bold border-2 border-slate-100 text-slate-700 hover:bg-white transition-all">
                Become an Instructor
              </button>
            </div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-1 relative"
          >
            <div className="aspect-square glass rounded-[60px] overflow-hidden relative shadow-2xl">
              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop" alt="Learning" className="w-full h-full object-cover opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
              <button className="absolute inset-0 flex items-center justify-center group">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                  <PlayCircle size={40} className="text-primary ml-1" />
                </div>
              </button>
            </div>
            
            {/* Floating Badges */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-10 -right-10 glass p-6 rounded-3xl shadow-xl flex items-center gap-4 border border-white/50"
            >
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center">
                <Award size={24} />
              </div>
              <div>
                <div className="text-lg font-bold text-slate-800">Certificates</div>
                <div className="text-xs text-slate-500 font-bold uppercase tracking-widest">Industry Recognized</div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="glass p-8 rounded-[40px] border border-slate-100 hover:shadow-2xl hover:shadow-primary/5 transition-all cursor-pointer group"
            >
              <div className={`w-14 h-14 ${cat.bg} ${cat.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <cat.icon size={28} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">{cat.title}</h3>
              <p className="text-slate-500 font-medium mb-6">{cat.courses} specialized modules</p>
              <div className="flex items-center gap-2 text-primary font-bold text-sm">
                Explore Track <ArrowRight size={16} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AcademyPage;
