/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Menu, X, ShoppingBag, Globe, Factory } from 'lucide-react';
import { useState } from 'react';
import { BRAND } from '../constants';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Products', href: '#catalog' },
    { name: 'Custom Orders', href: '#custom-desk' },
    { name: 'Supply Chain', href: '#supply-chain' },
    { name: 'Inquiry', href: '#inquiry' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="p-2 bg-brand-indigo rounded-lg text-white">
              <Factory size={24} />
            </div>
            <div>
              <span className="text-xl font-display font-bold tracking-tighter text-brand-indigo block leading-none">
                SAGUN
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-400">
                Readymade Udhyog
              </span>
            </div>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-brand-indigo transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="h-6 w-px bg-slate-200" />
            <div className="flex items-center gap-4 text-slate-500">
              <button className="hover:text-brand-indigo p-2">
                <Globe size={20} />
              </button>
              <button className="btn-primary py-2 px-5 text-sm">
                B2B Portal
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-slate-100"
        >
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-4 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 px-3">
              <button className="w-full btn-primary">
                B2B Portal
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
