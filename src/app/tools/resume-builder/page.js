'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layout, Palette, Send, FileText, Plus, Trash2, Download, Sparkles, Wand2 } from 'lucide-react';

const ResumeBuilder = () => {
  const [activeStep, setActiveStep] = useState(0);
  const steps = ['Personal Info', 'Experience', 'Education', 'Skills', 'Layout'];

  return (
    <div className="min-h-screen bg-[#f8fafc] pt-24 pb-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
          <div className="max-w-xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full mb-6 font-bold text-sm tracking-widest uppercase"
            >
              <Wand2 size={16} /> AI Powered
            </motion.div>
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6">Resume Builder</h1>
            <p className="text-xl text-slate-500 leading-relaxed">Build a professional, field-tested resume in minutes. Perfect for bypassing ATS and impressing top recruiters.</p>
          </div>
          
          <button className="btn-premium px-10 py-5 rounded-2xl flex items-center gap-3 shadow-2xl">
            <Download size={24} /> Export to PDF
          </button>
        </div>

        {/* Builder Stepper */}
        <div className="flex flex-wrap items-center gap-4 mb-12">
          {steps.map((step, i) => (
            <React.Fragment key={step}>
              <button 
                onClick={() => setActiveStep(i)}
                className={`flex items-center gap-3 px-6 py-3 rounded-full font-bold text-sm transition-all ${
                  activeStep === i 
                    ? 'bg-primary text-white shadow-lg' 
                    : 'bg-white text-slate-400 border border-slate-100 hover:bg-slate-50'
                }`}
              >
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] ${
                  activeStep === i ? 'bg-white/20' : 'bg-slate-100'
                }`}>{i+1}</span>
                {step}
              </button>
              {i < steps.length - 1 && <span className="h-[2px] w-8 bg-slate-100 hidden md:block" />}
            </React.Fragment>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Editor Area */}
          <div className="glass rounded-[40px] border border-slate-100 p-8 md:p-12">
            <h2 className="text-2xl font-bold text-slate-800 mb-8">{steps[activeStep]}</h2>
            
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Full Name</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all font-medium text-slate-700" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Job Title</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all font-medium text-slate-700" placeholder="Senior Product Designer" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Professional Summary</label>
                <textarea rows="4" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all font-medium text-slate-700 resize-none" placeholder="Briefly describe your top achievements and skills..." />
              </div>

              <div className="pt-8 border-t border-slate-100 flex justify-between">
                <button 
                  type="button"
                  disabled={activeStep === 0}
                  onClick={() => setActiveStep(prev => prev - 1)}
                  className="px-8 py-4 rounded-xl font-bold text-slate-400 hover:text-slate-600 disabled:opacity-30"
                >
                  Previous
                </button>
                <button 
                  type="button"
                  onClick={() => setActiveStep(prev => Math.min(prev + 1, steps.length - 1))}
                  className="px-10 py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all flex items-center gap-2"
                >
                  Continue <Send size={18} />
                </button>
              </div>
            </form>
          </div>

          {/* Preview Area */}
          <div className="relative">
            <div className="sticky top-24">
              <div className="flex items-center justify-between mb-6 px-4">
                <h3 className="font-bold text-slate-800 flex items-center gap-2 underline decoration-primary decoration-4 underline-offset-8">
                  <Layout size={18} /> Dynamic Preview
                </h3>
                <div className="flex gap-2">
                  <button className="p-2 bg-white rounded-lg border border-slate-100 shadow-sm text-slate-400"><Palette size={18} /></button>
                  <button className="p-2 bg-white rounded-lg border border-slate-100 shadow-sm text-slate-400"><Layout size={18} /></button>
                </div>
              </div>

              <div className="aspect-[1/1.414] bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100 p-12">
                {/* Mock Template */}
                <div className="flex justify-between items-start border-b-2 border-slate-900 pb-8 mb-8">
                  <div>
                    <div className="h-8 w-48 bg-slate-900 rounded mb-2" />
                    <div className="h-4 w-32 bg-slate-200 rounded" />
                  </div>
                  <div className="text-right space-y-2">
                    <div className="h-3 w-32 bg-slate-100 rounded ml-auto" />
                    <div className="h-3 w-28 bg-slate-100 rounded ml-auto" />
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="h-4 w-24 bg-slate-900 rounded" />
                    <div className="h-2 w-full bg-slate-50 rounded" />
                    <div className="h-2 w-full bg-slate-50 rounded" />
                    <div className="h-2 w-2/3 bg-slate-50 rounded" />
                  </div>
                  <div className="space-y-4">
                    <div className="h-4 w-24 bg-slate-900 rounded" />
                    {[1, 2].map(i => (
                      <div key={i} className="flex gap-4">
                        <div className="w-1 h-auto bg-slate-100" />
                        <div className="flex-1 space-y-2">
                          <div className="h-3 w-40 bg-slate-200 rounded" />
                          <div className="h-2 w-full bg-slate-50 rounded" />
                          <div className="h-2 w-4/5 bg-slate-50 rounded" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="absolute bottom-12 right-12 opacity-10">
                  <Sparkles size={120} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;
