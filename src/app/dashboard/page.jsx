'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Eye, DollarSign, BookOpen, Clock, Calendar, ArrowUpRight, BarChart3, Star } from 'lucide-react';

const WriterDashboard = () => {
  // Mock Stats
  const stats = [
    { label: 'Total Reads', value: '45.2K', icon: Eye, change: '+12.5%', color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Earning', value: '$1,280.40', icon: DollarSign, change: '+8.2%', color: 'text-green-500', bg: 'bg-green-50' },
    { label: 'Followers', value: '1,840', icon: Users, change: '+24.1%', color: 'text-purple-500', bg: 'bg-purple-50' },
    { label: 'Avg. Read Time', value: '4m 32s', icon: Clock, change: '-2.4%', color: 'text-orange-500', bg: 'bg-orange-50' },
  ];

  const recentBlogs = [
    { title: 'The Future of AI in Human Creativity', reads: '12,402', earnings: '$340.20', date: 'Oct 12, 2024', status: 'Published' },
    { title: 'Why I Switched to Next.js for all my Blogs', reads: '8,120', earnings: '$210.50', date: 'Oct 08, 2024', status: 'Published' },
    { title: 'Building a $100k Personal Brand in 1 Year', reads: '15,600', earnings: '$412.00', date: 'Sep 28, 2024', status: 'Published' },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] pt-24 pb-12 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Writer Dashboard</h1>
            <p className="text-slate-500">Welcome back, Rajesh! Here's how your stories are performing.</p>
          </div>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-premium flex items-center gap-2"
          >
            <BookOpen size={20} />
            Write New Blog
          </motion.button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass p-6 rounded-3xl border border-slate-100"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color}`}>
                  <stat.icon size={24} />
                </div>
                <div className={`flex items-center gap-1 text-sm font-bold ${stat.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                  {stat.change}
                  <TrendingUp size={14} className={stat.change.startsWith('+') ? '' : 'rotate-180'} />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-800 mb-1">{stat.value}</div>
              <div className="text-sm font-medium text-slate-500">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Recent Blogs */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between px-2">
              <h2 className="text-xl font-bold text-slate-900">Your Recent Stories</h2>
              <button className="text-sm font-bold text-primary hover:underline flex items-center gap-1">
                View all <ArrowUpRight size={14} />
              </button>
            </div>
            
            <div className="space-y-4">
              {recentBlogs.map((blog) => (
                <motion.div
                  key={blog.title}
                  whileHover={{ x: 10 }}
                  className="glass p-6 rounded-3xl border border-slate-100 flex flex-col md:flex-row items-center gap-6 transition-all cursor-pointer"
                >
                  <div className="flex-grow">
                    <div className="flex items-center gap-2 text-xs font-bold text-green-500 uppercase tracking-widest mb-2">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      {blog.status}
                    </div>
                    <h3 className="text-lg font-bold text-slate-800 mb-1">{blog.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-slate-500">
                      <span className="flex items-center gap-1"><Calendar size={14} /> {blog.date}</span>
                      <span className="flex items-center gap-1"><Eye size={14} /> {blog.reads} reads</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-slate-800">{blog.earnings}</div>
                    <div className="text-xs font-medium text-slate-400">Ad Revenue</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Ad Performance */}
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-900 px-2">Ad Performance</h2>
            <div className="glass p-8 rounded-3xl border border-slate-100 flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
                <BarChart3 size={40} />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">Google Adsense Ready</h3>
              <p className="text-sm text-slate-500 mb-8">Your profile metrics are in the top 5% of writers on NextZeni. You're eligible for premium ad placements.</p>
              
              <div className="w-full space-y-4 text-left">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex justify-between items-center">
                  <span className="text-sm font-medium text-slate-600">RPM (Revenue per 1k)</span>
                  <span className="font-bold text-slate-800">$8.42</span>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex justify-between items-center">
                  <span className="text-sm font-medium text-slate-600">Click Through Rate</span>
                  <span className="font-bold text-slate-800">4.2%</span>
                </div>
              </div>

              <button className="w-full mt-8 py-4 rounded-2xl font-bold text-sm bg-slate-900 text-white hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
                <Star size={18} fill="currentColor" />
                Boost with Premium Ads
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WriterDashboard;
