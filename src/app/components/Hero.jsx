'use client'
import { motion } from "framer-motion";
import { Quill, Sparkles, TrendingUp, Users, BookOpen, Target, ArrowRight, PenTool } from "lucide-react";
import Link from 'next/link';

const HeroHello = () => {
  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  const badgeVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, delay: 0.2 } },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#f8fafc]"
    >
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-24 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            translateY: [0, 50, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 -right-24 w-80 h-80 bg-secondary/10 rounded-full blur-3xl"
        />
      </div>

      <div className="container relative mx-auto px-6 flex flex-col items-center text-center py-24">
        {/* Trust badge */}
        <motion.div
          variants={badgeVariants}
          initial="hidden"
          animate="visible"
          className="glass px-6 py-2 rounded-full mb-8 flex items-center gap-2 border border-primary/20"
        >
          <Sparkles size={18} className="text-secondary animate-pulse" />
          <span className="text-sm font-medium text-slate-600 tracking-wide">
            Fueling the Creator Economy
          </span>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={textVariants}
          className="max-w-4xl"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 mb-8 leading-[1.1]">
            Share your learning and experience with the world,
            <span className="block gradient-text mt-2">turn them into a blog</span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
            Medium meets HubSpot. Write, publish, and monetize your expertise while reaching millions of curious minds.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link href="/write">
              <button className="btn-premium group flex items-center gap-3">
                <PenTool size={20} className="group-hover:rotate-12 transition-transform" />
                Start Writing Now
              </button>
            </Link>
            <Link href="/blogs">
              <button className="px-8 py-3 rounded-xl font-semibold border-2 border-slate-200 text-slate-700 hover:border-primary/50 hover:bg-white transition-all duration-300 flex items-center gap-2">
                Explore Stories
                <ArrowRight size={18} />
              </button>
            </Link>
          </div>

          {/* Social Proof / Stats */}
          <div className="mt-20 flex flex-wrap justify-center gap-12 md:gap-24">
            <div className="text-center group">
              <div className="text-4xl font-bold text-slate-900 mb-1 group-hover:scale-110 transition-transform">50K+</div>
              <div className="text-sm text-slate-500 uppercase tracking-widest font-semibold">Active Writers</div>
            </div>
            <div className="text-center group">
              <div className="text-4xl font-bold text-slate-900 mb-1 group-hover:scale-110 transition-transform">1.2M</div>
              <div className="text-sm text-slate-500 uppercase tracking-widest font-semibold">Monthly Readers</div>
            </div>
            <div className="text-center group">
              <div className="text-4xl font-bold text-slate-900 mb-1 group-hover:scale-110 transition-transform">$200K</div>
              <div className="text-sm text-slate-500 uppercase tracking-widest font-semibold">Creator Earnings</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroHello;