/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Catalog from './components/Catalog';
import CustomOrderDesk from './components/CustomOrderDesk';
import TrustSection from './components/TrustSection';
import AIAssistant from './components/AIAssistant';
import { Mail, Phone, MapPin, Instagram, Facebook, Linkedin } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main>
        <Hero />
        <Catalog />
        <CustomOrderDesk />
        <TrustSection />
        
        {/* Simple Inquiry Section */}
        <section id="inquiry" className="py-24 bg-white">
          <div className="section-container">
            <div className="bg-slate-50 rounded-[3rem] p-8 lg:p-16 grid lg:grid-cols-2 gap-16">
              <div>
                <h2 className="text-4xl font-bold mb-8">Get In Touch</h2>
                <p className="text-slate-500 mb-12 text-lg">
                  Whether you're a retail owner or a global distributor, we're ready to discuss your requirements.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-100">
                      <Mail size={20} className="text-brand-indigo" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400">Email Us</p>
                      <p className="font-medium">sales@saguntextiles.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-100">
                      <Phone size={20} className="text-brand-indigo" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400">Call Us</p>
                      <p className="font-medium">+977-21-524XXX</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-100">
                      <MapPin size={20} className="text-brand-indigo" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400">Visit Us</p>
                      <p className="font-medium">Biratnagar-12, Morang, Nepal</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-slate-400">Your Name</label>
                    <input type="text" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-accent outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-slate-400">Email Address</label>
                    <input type="email" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-accent outline-none transition-all" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-slate-400">Interested In</label>
                  <select className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-accent outline-none transition-all">
                    <option>Wholesale Inquiry</option>
                    <option>Custom Manufacturing</option>
                    <option>Retail Order</option>
                    <option>Sample Request</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-slate-400">Message</label>
                  <textarea rows={4} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-accent outline-none transition-all" />
                </div>
                <button className="w-full btn-primary">Send Message</button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-brand-indigo py-12 border-t border-white/10 text-white">
        <div className="section-container">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl font-display font-bold tracking-tighter">SAGUN</span>
                <span className="text-[10px] uppercase tracking-[0.2em] opacity-50">Readymade Udhyog</span>
              </div>
              <p className="text-slate-400 text-xs">© 2026 Sagun Readymade Udhyog. All rights reserved.</p>
            </div>
            
            <div className="flex gap-6">
              <a href="#" className="p-2 hover:bg-white/10 rounded-full transition-colors"><Instagram size={20} /></a>
              <a href="#" className="p-2 hover:bg-white/10 rounded-full transition-colors"><Facebook size={20} /></a>
              <a href="#" className="p-2 hover:bg-white/10 rounded-full transition-colors"><Linkedin size={20} /></a>
            </div>
            
            <div className="flex gap-8 text-[10px] uppercase tracking-widest font-bold opacity-60">
              <a href="#" className="hover:opacity-100 transition-opacity">Privacy Policy</a>
              <a href="#" className="hover:opacity-100 transition-opacity">Terms of Service</a>
              <a href="#" className="hover:opacity-100 transition-opacity">Sustainability Report</a>
            </div>
          </div>
        </div>
      </footer>

      <AIAssistant />
    </div>
  );
}
