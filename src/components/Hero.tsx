/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowRight, ChevronRight, Award } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 -z-10 w-1/3 h-full bg-slate-50 border-l border-slate-100 hidden lg:block" />
      
      <div className="section-container relative">
        <div className="lg:grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-accent/10 rounded-full text-brand-accent text-xs font-bold uppercase tracking-wider mb-6">
              <Award size={14} />
              Biratnagar's Finest Since 1994
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] mb-8 text-brand-indigo">
              Manufacturing <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-indigo via-slate-600 to-brand-accent">
                Excellence
              </span>
              <br /> for the World.
            </h1>
            
            <p className="text-xl text-slate-500 max-w-lg mb-10 leading-relaxed">
              Sagun Readymade Udhyog bridges the gap between traditional craftsmanship and modern digital commerce. Factory-direct hosiery for bulk ordering and retail.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#catalog" className="btn-primary group">
                Explore Catalog
                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#custom-desk" className="btn-secondary">
                Custom Production
              </a>
            </div>
            
            <div className="mt-12 flex items-center gap-8 border-t border-slate-100 pt-8">
              <div>
                <dt className="text-2xl font-bold text-brand-indigo">30+</dt>
                <dd className="text-xs uppercase tracking-widest text-slate-400 font-bold">Years Experience</dd>
              </div>
              <div className="h-8 w-px bg-slate-200" />
              <div>
                <dt className="text-2xl font-bold text-brand-indigo">500k+</dt>
                <dd className="text-xs uppercase tracking-widest text-slate-400 font-bold">Monthly Capacity</dd>
              </div>
              <div className="h-8 w-px bg-slate-200" />
              <div>
                <dt className="text-2xl font-bold text-brand-indigo">100%</dt>
                <dd className="text-xs uppercase tracking-widest text-slate-400 font-bold">Quality Inspected</dd>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-16 lg:mt-0 relative"
          >
            <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl relative group">
              <img 
                src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1200&auto=format&fit=crop" 
                alt="Sagun Textiles" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-indigo/60 to-transparent flex items-end p-8">
                <div className="text-white">
                  <p className="text-sm font-medium opacity-80 mb-2 italic">Fabric Detail</p>
                  <h3 className="text-2xl font-bold">Premium Bamboo Blends</h3>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 max-w-[200px]">
              <div className="flex gap-1 mb-2">
                {[1,2,3,4,5].map(i => <div key={i} className="w-1 h-4 bg-brand-accent rounded-full opacity-60" />)}
              </div>
              <p className="text-xs font-medium text-slate-600 italic">"Superior stitch count for unmatched durability."</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
