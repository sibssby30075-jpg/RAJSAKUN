/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Upload, Send, Ruler, FlaskConical, CheckCircle2 } from 'lucide-react';

export default function CustomOrderDesk() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="custom-desk" className="bg-brand-indigo py-24 text-white overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-accent/20 rounded-full blur-[100px] -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-slate-400/10 rounded-full blur-[80px] -ml-32 -mb-32" />

      <div className="section-container relative">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Custom Order Desk</h2>
            <p className="text-slate-300 text-lg">
              Have a specific silhouette or design in mind? Our Biratnagar factory specializes in bespoke manufacturing for global brands.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-12 items-start">
            <div className="lg:col-span-2 space-y-8">
              <div className="flex gap-4">
                <div className="p-3 bg-white/10 rounded-xl h-fit">
                  <Ruler size={24} className="text-brand-accent" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Tailored Silhouette</h4>
                  <p className="text-sm text-slate-400">Custom patterns and sizes for any demographic.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="p-3 bg-white/10 rounded-xl h-fit">
                  <FlaskConical size={24} className="text-brand-accent" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Material Engineering</h4>
                  <p className="text-sm text-slate-400">Source or develop specific fiber blends (Bamboo, Hemp, Combed Cotton).</p>
                </div>
              </div>

              <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-accent mb-4">The Process</p>
                <ul className="space-y-4 text-sm text-slate-300">
                  <li className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-brand-accent flex items-center justify-center text-[10px] font-bold text-white">1</span>
                    Design Consultation & Tech Pack
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-brand-accent flex items-center justify-center text-[10px] font-bold text-white">2</span>
                    Prototyping & Sampling
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-brand-accent flex items-center justify-center text-[10px] font-bold text-white">3</span>
                    Bulk Production & Logistics
                  </li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-3">
              {submitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-3xl p-12 text-center text-brand-indigo"
                >
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={40} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Request Received</h3>
                  <p className="text-slate-500 mb-8">
                    An expert from our Custom Desk will review your files and get back to you within 24 business hours.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="text-brand-accent font-bold hover:underline"
                  >
                    Submit another request
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 lg:p-12 text-brand-indigo shadow-2xl">
                  <div className="grid sm:grid-cols-2 gap-6 mb-8">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-slate-400">Company Name</label>
                      <input type="text" required placeholder="Retail Co. Ltd" className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-brand-accent outline-none transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-slate-400">Target Quantity</label>
                      <input type="number" required placeholder="Min 500 units" className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-brand-accent outline-none transition-all" />
                    </div>
                  </div>

                  <div className="space-y-2 mb-8">
                    <label className="text-xs font-bold uppercase text-slate-400">Design Specification</label>
                    <textarea 
                      required 
                      rows={4}
                      placeholder="Describe your design, fabric preference, and silhouettes..."
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-brand-accent outline-none transition-all"
                    />
                  </div>

                  <div className="mb-8">
                    <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center hover:bg-slate-50 transition-colors cursor-pointer group">
                      <Upload size={32} className="mx-auto text-slate-300 group-hover:text-brand-accent mb-4 transition-colors" />
                      <p className="font-bold text-sm">Upload Tech Pack or SKETCH</p>
                      <p className="text-xs text-slate-400 mt-1">PDF, AI, or JPG (Max 10MB)</p>
                      <input type="file" className="hidden" />
                    </div>
                  </div>

                  <button type="submit" className="w-full btn-primary group">
                    Send Inquiry to Factory
                    <Send size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
