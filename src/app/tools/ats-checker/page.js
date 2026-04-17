'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileSearch, Upload, CheckCircle2, AlertCircle, FileText, Send, Sparkles, Wand2 } from 'lucide-react';

const ATSChecker = () => {
  const [file, setFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const runAnalysis = () => {
    setIsAnalyzing(true);
    // Mock analysis
    setTimeout(() => {
      setResult({
        score: 72,
        matches: ['React', 'Next.js', 'Tailwind CSS', 'Firebase'],
        missing: ['TypeScript', 'Unit Testing', 'CI/CD'],
        advice: 'Try adding more specific keywords about cloud infrastructure and automated testing to reach 85%.'
      });
      setIsAnalyzing(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] pt-24 pb-20 px-6">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6 font-bold text-sm tracking-widest uppercase"
          >
            <Sparkles size={16} /> Hireability Tool
          </motion.div>
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">ATS Resume Checker</h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto">Upload your resume and see how well it ranks against top Applicant Tracking Systems used by 99% of Fortune 500 companies.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Upload Section */}
          <div className="space-y-6">
            <div className="glass rounded-[40px] p-8 md:p-12 border-2 border-dashed border-slate-200 hover:border-primary/50 transition-colors flex flex-col items-center justify-center text-center relative group">
              <input 
                type="file" 
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                accept=".pdf,.doc,.docx"
              />
              <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <Upload size={40} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">
                {file ? file.name : 'Drop your Resume'}
              </h3>
              <p className="text-slate-400 text-sm">Supports PDF, DOCX (Max 10MB)</p>
            </div>

            <button 
              onClick={runAnalysis}
              disabled={!file || isAnalyzing}
              className="w-full btn-premium py-5 rounded-[20px] font-bold text-lg flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {isAnalyzing ? <><motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}><FileSearch size={24} /></motion.div> Analyzing...</> : <><Wand2 size={24} /> Run ATS Check</>}
            </button>
          </div>

          {/* Result Section */}
          <div className="relative">
            <AnimatePresence mode="wait">
              {isAnalyzing ? (
                <motion.div 
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="glass rounded-[40px] p-8 h-full flex flex-col items-center justify-center text-center space-y-4"
                >
                  <div className="w-16 h-1 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-primary"
                      animate={{ x: [-100, 100] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                    />
                  </div>
                  <p className="text-slate-500 font-medium">Scanning for keywords...</p>
                </motion.div>
              ) : result ? (
                <motion.div 
                  key="result"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass rounded-[40px] p-8 border border-slate-100 h-full"
                >
                  <div className="flex items-center justify-between mb-10">
                    <h3 className="text-2xl font-bold text-slate-800">Analysis Result</h3>
                    <div className="text-4xl font-black text-primary">{result.score}%</div>
                  </div>

                  <div className="space-y-8">
                    <div>
                      <h4 className="flex items-center gap-2 text-sm font-bold text-green-600 uppercase tracking-widest mb-4">
                        <CheckCircle2 size={16} /> Strong Keywords
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {result.matches.map(m => (
                          <span key={m} className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-bold">{m}</span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="flex items-center gap-2 text-sm font-bold text-red-500 uppercase tracking-widest mb-4">
                        <AlertCircle size={16} /> Missing Keywords
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {result.missing.map(m => (
                          <span key={m} className="px-3 py-1 bg-red-50 text-red-600 rounded-full text-xs font-bold">{m}</span>
                        ))}
                      </div>
                    </div>

                    <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 italic text-slate-600 text-sm leading-relaxed">
                      " {result.advice} "
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="glass rounded-[40px] p-8 h-full flex flex-col items-center justify-center text-center opacity-50 grayscale">
                  <FileSearch size={64} className="text-slate-300 mb-4" />
                  <p className="text-slate-500 font-medium">Results will appear here after analysis.</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ATSChecker;
