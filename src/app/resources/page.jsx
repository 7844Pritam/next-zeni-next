'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { fetchApprovedResources, addResource } from '../redux/resources/resourceActions';
import { Download, ExternalLink, Search, FileText, Video, BookOpen, Lock, Sparkles, X, Mail, User, ArrowRight, Plus } from 'lucide-react';

const ResourcesPage = () => {
  const dispatch = useDispatch();
  const { user, isAdmin } = useSelector((state) => state.auth);
  const { resources: dbResources, loading } = useSelector((state) => state.resources);

  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedResource, setSelectedResource] = useState(null);
  const [showLeadModal, setShowLeadModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [leadForm, setLeadForm] = useState({ name: '', email: '' });
  
  const [addForm, setAddForm] = useState({
    title: '',
    description: '',
    link: '',
    type: 'PDF',
    category: 'Writing',
    image: '',
    price: 'Free'
  });

  useEffect(() => {
    dispatch(fetchApprovedResources());
  }, [dispatch]);

  // Merge mock data with DB data for now, or just use DB data
  const mockResources = [
    { id: 101, title: 'Creator Economy Guide 2024', type: 'E-Book', category: 'Writing', price: 'Free', image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=800&auto=format&fit=crop', description: 'Everything you need to know about building a brand from scratch.' },
    { id: 102, title: 'Advanced SEO Checklist', type: 'PDF', category: 'Marketing', price: '$19', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop', description: 'The exact checklist we use to rank blogs on the first page of Google.' },
  ];

  const allResources = [...dbResources, ...mockResources];

  const categories = ['All', 'Writing', 'Marketing', 'Earning', 'Lifestyle', 'Soft Skills'];

  const filteredResources = allResources.filter(res => 
    (activeCategory === 'All' || res.category === activeCategory) &&
    (res.title.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!user) return alert('Please login');
      await dispatch(addResource({
        ...addForm,
        createdBy: user.uid,
        authorName: user.displayName || 'Admin',
      }));
      setShowAddModal(false);
      alert('Resource added successfully!');
    } catch (err) {
      alert('Error adding resource: ' + err.message);
    }
  };

  const handleDownloadClick = (resource) => {
    setSelectedResource(resource);
    setShowLeadModal(true);
  };

  const handleLeadSubmit = (e) => {
    e.preventDefault();
    console.log('Lead captured:', leadForm, 'for resource:', selectedResource.title);
    setShowLeadModal(false);
    alert(`Thank you ${leadForm.name}! The download link for "${selectedResource.title}" has been sent to ${leadForm.email}.`);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] pt-24 pb-20">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 mb-4"
          >
            <Sparkles className="text-secondary" size={20} />
            <span className="text-sm font-bold uppercase tracking-widest text-primary">Digital Library</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight"
          >
            Premium Assets for <span className="gradient-text">Modern Creators</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-600 leading-relaxed"
          >
            Accelerate your growth with our hand-picked collection of guides, templates, and frameworks.
          </motion.p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all shadow-sm ${
                  activeCategory === cat 
                    ? 'btn-premium text-white' 
                    : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search resources..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white border border-slate-100 focus:outline-none focus:ring-2 focus:ring-primary/20 shadow-sm"
            />
          </div>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredResources.map((res, index) => (
            <motion.div
              key={res.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-100 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 flex flex-col"
            >
              <div className="relative h-56 overflow-hidden">
                <img src={res.image} alt={res.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider text-slate-700 shadow-sm">
                    {res.type}
                  </span>
                  <span className={`px-3 py-1 rounded-full backdrop-blur-md text-[10px] font-bold uppercase tracking-wider shadow-sm ${
                    res.price === 'Free' ? 'bg-green-500/90 text-white' : 'bg-primary/90 text-white'
                  }`}>
                    {res.price}
                  </span>
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <div className="text-xs font-bold text-secondary mb-3 uppercase tracking-widest">{res.category}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-primary transition-colors">{res.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-8 flex-grow">{res.description}</p>
                <button 
                  onClick={() => handleDownloadClick(res)}
                  className="w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 border-2 border-slate-100 text-slate-700 group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-all duration-300"
                >
                  <Download size={18} /> Get Resource
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredResources.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="text-slate-300" size={32} />
            </div>
            <h3 className="text-xl font-bold text-slate-400">No resources found matching your search.</h3>
          </div>
        )}

        {/* Admin Floater */}
        {isAdmin && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowAddModal(true)}
            className="fixed bottom-10 right-10 w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center shadow-2xl z-40 border-4 border-white"
          >
            <Plus size={32} />
          </motion.button>
        )}
      </div>

      {/* Lead Generation Modal */}
      <AnimatePresence>
        {showLeadModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLeadModal(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-[40px] shadow-2xl w-full max-w-xl overflow-hidden relative z-10"
            >
              <div className="p-8 md:p-12">
                <div className="flex justify-between items-center mb-10">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                    <Sparkles size={32} />
                  </div>
                  <button onClick={() => setShowLeadModal(false)} className="p-2 hover:bg-slate-50 rounded-full transition-colors text-slate-400">
                    <X size={24} />
                  </button>
                </div>

                <h2 className="text-3xl font-black text-slate-900 mb-4 leading-tight">Unlock your <span className="text-primary">free copy</span> of this resource</h2>
                <p className="text-slate-500 mb-8 font-medium">Please enter your details to receive the download link directly in your inbox.</p>

                <form onSubmit={handleLeadSubmit} className="space-y-4">
                  <div className="relative">
                    <User className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                    <input 
                      type="text" 
                      required
                      placeholder="Your Full Name" 
                      className="w-full pl-16 pr-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:ring-2 focus:ring-primary/20 outline-none transition-all font-medium"
                      value={leadForm.name}
                      onChange={(e) => setLeadForm({...leadForm, name: e.target.value})}
                    />
                  </div>
                  <div className="relative">
                    <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                    <input 
                      type="email" 
                      required
                      placeholder="Your Business Email" 
                      className="w-full pl-16 pr-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:ring-2 focus:ring-primary/20 outline-none transition-all font-medium"
                      value={leadForm.email}
                      onChange={(e) => setLeadForm({...leadForm, email: e.target.value})}
                    />
                  </div>
                  <button type="submit" className="w-full btn-premium py-5 rounded-2xl font-bold flex items-center justify-center gap-3 mt-6 shadow-xl">
                    Get Access Now <ArrowRight size={20} />
                  </button>
                </form>
                <p className="text-[10px] text-center text-slate-400 mt-6 uppercase tracking-widest font-bold">
                  Instant access • No spam ever
                </p>
              </div>
            </motion.div>
          </div>
        )}

        {/* Add Resource Modal (Admin Only) */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddModal(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-[40px] shadow-2xl w-full max-w-2xl overflow-hidden relative z-10"
            >
              <div className="p-8 md:p-10 max-h-[85vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-2xl font-black text-slate-900">Add New Resource</h2>
                  <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-slate-50 rounded-full transition-colors text-slate-400">
                    <X size={24} />
                  </button>
                </div>

                <form onSubmit={handleAddSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Title</label>
                    <input 
                      type="text" required
                      className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:ring-2 focus:ring-primary/20"
                      value={addForm.title}
                      onChange={(e) => setAddForm({...addForm, title: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Category</label>
                    <select 
                      className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none"
                      value={addForm.category}
                      onChange={(e) => setAddForm({...addForm, category: e.target.value})}
                    >
                      {categories.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Type</label>
                    <select 
                      className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none"
                      value={addForm.type}
                      onChange={(e) => setAddForm({...addForm, type: e.target.value})}
                    >
                      <option value="PDF">PDF</option>
                      <option value="E-Book">E-Book</option>
                      <option value="Video">Video</option>
                      <option value="Link">External Link</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Price</label>
                    <input 
                      type="text" required placeholder="e.g. Free or $29"
                      className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none"
                      value={addForm.price}
                      onChange={(e) => setAddForm({...addForm, price: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Image URL</label>
                    <input 
                      type="text" required
                      className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none"
                      value={addForm.image}
                      onChange={(e) => setAddForm({...addForm, image: e.target.value})}
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Download/Access Link</label>
                    <input 
                      type="text" required
                      className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none"
                      value={addForm.link}
                      onChange={(e) => setAddForm({...addForm, link: e.target.value})}
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Description</label>
                    <textarea 
                      rows="3" required
                      className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none resize-none"
                      value={addForm.description}
                      onChange={(e) => setAddForm({...addForm, description: e.target.value})}
                    />
                  </div>
                  <div className="md:col-span-2 pt-4">
                    <button type="submit" className="w-full py-5 rounded-2xl bg-slate-900 text-white font-bold hover:bg-slate-800 transition-all">
                      Add Resource to Hub
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ResourcesPage;

