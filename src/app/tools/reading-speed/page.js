'use client'
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, Zap, Share2, Timer, Settings2, CheckCircle2 } from 'lucide-react';

const ReadingSpeedTool = () => {
  const [text, setText] = useState("Sharing your learning and experience is the essence of building a personal brand. In this digital era, your perspective is your most valuable asset. Start turning your thoughts into blogs today and reach a global audience. NextZeni provides you the platform to not just write, but to grow, monetize, and inspire. Building a legacy requires consistency, authenticity, and a willingness to share both your triumphs and your struggles. When you document your journey, you create a roadmap for others to follow, turning your individual experience into collective wisdom.");
  const [words, setWords] = useState([]);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(300); // Words per minute
  const [multiplier, setMultiplier] = useState(1); // 1x to 5x
  const [isFinished, setIsFinished] = useState(false);
  const [startTime, setStartTime] = useState(null);
  const [wpmResult, setWpmResult] = useState(0);
  const [durationLimit, setDurationLimit] = useState(0); // 0 means no limit
  const [timeLeft, setTimeLeft] = useState(null);

  const timerRef = useRef(null);
  const countdownRef = useRef(null);

  useEffect(() => {
    setWords(text.split(/\s+/));
    setCurrentWordIndex(0);
    setIsFinished(false);
  }, [text]);

  const togglePlay = () => {
    if (isFinished) reset();
    
    if (!isPlaying) {
      if (currentWordIndex === 0) {
        setStartTime(Date.now());
        if (durationLimit > 0) setTimeLeft(durationLimit);
      }
      setIsPlaying(true);
    } else {
      setIsPlaying(false);
    }
  };

  const reset = () => {
    setIsPlaying(false);
    setCurrentWordIndex(0);
    setIsFinished(false);
    setStartTime(null);
    setTimeLeft(durationLimit > 0 ? durationLimit : null);
  };

  useEffect(() => {
    if (isPlaying && currentWordIndex < words.length) {
      const delay = (60 / (speed * multiplier)) * 1000;
      timerRef.current = setTimeout(() => {
        setCurrentWordIndex((prev) => prev + 1);
      }, delay);
    } else if (currentWordIndex >= words.length && words.length > 0) {
      handleFinish("completed");
    }

    return () => clearTimeout(timerRef.current);
  }, [isPlaying, currentWordIndex, speed, multiplier, words]);

  // Handle Countdown Timer for Duration Limit
  useEffect(() => {
    if (isPlaying && durationLimit > 0 && timeLeft > 0) {
      countdownRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleFinish("timeout");
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(countdownRef.current);
  }, [isPlaying, durationLimit]);

  const handleFinish = (reason) => {
    setIsPlaying(false);
    setIsFinished(true);
    const endTime = Date.now();
    const durationInMinutes = reason === "timeout" ? (durationLimit / 60) : (endTime - startTime) / 60000;
    const calculatedWPM = Math.round(currentWordIndex / durationInMinutes);
    setWpmResult(calculatedWPM);
  };

  const shareResult = (platform) => {
    const message = `I just tested my reading speed on NextZeni! I read at ${wpmResult} WPM. Can you beat me?`;
    const url = window.location.href;
    
    const links = {
      whatsapp: `https://wa.me/?text=${encodeURIComponent(message + ' ' + url)}`,
      x: `https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}&url=${encodeURIComponent(url)}`,
      fb: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      ig: `https://instagram.com`,
      snapchat: `https://snapchat.com`
    };

    window.open(links[platform], '_blank');
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] pt-24 pb-12 px-6">
      <div className="container mx-auto max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1 rounded-full text-xs font-bold uppercase mb-4 tracking-widest">
            Speed Reading Tool
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Reading Speed Test</h1>
          <p className="text-slate-600">Train your brain to read faster using the RSVP method.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Interface */}
          <div className="lg:col-span-2 space-y-6">
            <div className="glass rounded-[40px] p-8 md:p-12 flex flex-col items-center justify-center min-h-[350px] relative overflow-hidden border-2 border-primary/10 shadow-2xl">
              {/* Countdown Overlay */}
              {durationLimit > 0 && timeLeft !== null && !isFinished && (
                <div className="absolute top-8 right-8 flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full font-bold text-slate-600">
                  <Timer size={16} />
                  {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
                </div>
              )}

              <AnimatePresence mode="wait">
                {!isFinished ? (
                  <motion.div
                    key={currentWordIndex}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.1 }}
                    className="text-5xl md:text-7xl font-black text-slate-800 tracking-tight text-center"
                  >
                    {words[currentWordIndex] || "Ready?"}
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center"
                  >
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 text-green-600 rounded-[24px] mb-6">
                      <CheckCircle2 size={40} />
                    </div>
                    <h2 className="text-3xl font-bold text-slate-900 mb-2">Result: {wpmResult} WPM</h2>
                    <p className="text-slate-500 mb-8 max-w-xs mx-auto">Great job! You read {currentWordIndex} words in this session.</p>
                    
                    <div className="flex flex-wrap justify-center gap-3">
                      {['whatsapp', 'x', 'fb', 'ig', 'snapchat'].map((sm) => (
                        <button 
                          key={sm}
                          onClick={() => shareResult(sm)}
                          className="w-12 h-12 rounded-2xl bg-white shadow-xl flex items-center justify-center hover:scale-110 transition-transform border border-slate-100 p-3"
                        >
                          <img src={`/images/icons/${sm}.svg`} alt={sm} className="w-full h-full" onError={(e) => e.target.src='https://img.icons8.com/color/48/000000/' + sm + '.png'} />
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Progress Bar */}
              <div className="absolute bottom-0 left-0 w-full h-2 bg-slate-100">
                <motion.div 
                  className="h-full bg-gradient-to-r from-primary to-secondary"
                  initial={{ width: 0 }}
                  animate={{ width: `${(currentWordIndex / words.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-6 py-4">
              <button 
                onClick={reset}
                className="w-16 h-16 rounded-full bg-white shadow-lg text-slate-400 hover:text-slate-600 hover:shadow-xl transition-all flex items-center justify-center"
              >
                <RotateCcw size={24} />
              </button>
              
              <button 
                onClick={togglePlay}
                className="w-24 h-24 rounded-[32px] btn-premium flex items-center justify-center shadow-2xl"
              >
                {isPlaying ? <Pause size={36} fill="currentColor" /> : <Play size={36} fill="currentColor" className="ml-1" />}
              </button>

              <button className="w-16 h-16 rounded-full bg-white shadow-lg text-slate-400 hover:text-slate-600 hover:shadow-xl transition-all flex items-center justify-center">
                <Settings2 size={24} />
              </button>
            </div>
          </div>

          {/* Settings Sidebar */}
          <div className="space-y-6">
            <div className="glass rounded-[32px] p-8 border border-slate-100">
              <div className="flex items-center gap-2 mb-8">
                <Zap size={20} className="text-amber-500" />
                <h3 className="font-bold text-slate-800 uppercase tracking-widest text-xs">Session Settings</h3>
              </div>

              <div className="space-y-10">
                <div>
                  <div className="flex justify-between mb-4">
                    <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Base Speed</span>
                    <span className="text-sm font-black text-primary">{speed} WPM</span>
                  </div>
                  <input 
                    type="range" 
                    min="100" 
                    max="1000" 
                    step="50"
                    value={speed}
                    onChange={(e) => setSpeed(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-primary" 
                  />
                  <div className="grid grid-cols-4 gap-2 mt-4">
                    {[1, 1.25, 2, 5].map((m) => (
                      <button
                        key={m}
                        onClick={() => setMultiplier(m)}
                        className={`py-2 rounded-xl text-[10px] font-black transition-all ${
                          multiplier === m 
                            ? 'bg-primary text-white shadow-lg' 
                            : 'bg-white text-slate-400 border border-slate-100 hover:bg-slate-50'
                        }`}
                      >
                        {m}x
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-4">
                    <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Duration</span>
                    <span className="text-sm font-black text-secondary">{durationLimit === 0 ? 'No Limit' : `${durationLimit}s`}</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {[0, 30, 60, 120].map((d) => (
                      <button
                        key={d}
                        onClick={() => { setDurationLimit(d); setTimeLeft(d > 0 ? d : null); }}
                        className={`py-2 rounded-xl text-[10px] font-black transition-all ${
                          durationLimit === d 
                            ? 'bg-secondary text-white shadow-lg' 
                            : 'bg-white text-slate-400 border border-slate-100 hover:bg-slate-50'
                        }`}
                      >
                        {d === 0 ? 'Off' : `${d}s`}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>


            <div className="glass rounded-3xl p-6 border border-slate-100">
              <div className="flex items-center gap-2 mb-4">
                <Timer size={20} className="text-primary" />
                <h3 className="font-bold text-slate-800">Custom Text</h3>
              </div>
              <textarea 
                className="w-full h-40 bg-slate-50 rounded-2xl p-4 text-sm text-slate-600 border border-slate-100 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                placeholder="Paste your blog content here..."
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReadingSpeedTool;
