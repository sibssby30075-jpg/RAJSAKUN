/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { ShoppingCart, Info, TrendingDown, Layers } from 'lucide-react';
import { INITIAL_PRODUCTS } from '../constants';
import { Category, Product } from '../types';

export default function Catalog() {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [viewMode, setViewMode] = useState<'B2C' | 'B2B'>('B2B');

  const filteredProducts = selectedCategory === 'All' 
    ? INITIAL_PRODUCTS 
    : INITIAL_PRODUCTS.filter(p => p.category === selectedCategory);

  return (
    <section id="catalog" className="bg-white py-24">
      <div className="section-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <div>
            <h2 className="text-4xl font-bold mb-4">Product Catalog</h2>
            <p className="text-slate-500 max-w-xl">
              From everyday essentials to performance hosiery. Switch to B2B mode for bulk volume pricing.
            </p>
          </div>
          
          <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setViewMode('B2C')}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                viewMode === 'B2C' ? 'bg-white text-brand-indigo shadow-sm' : 'text-slate-500 hover:text-brand-indigo'
              }`}
            >
              Consumer
            </button>
            <button
              onClick={() => setViewMode('B2B')}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                viewMode === 'B2B' ? 'bg-white text-brand-indigo shadow-sm' : 'text-slate-500 hover:text-brand-indigo'
              }`}
            >
              Wholesale
            </button>
          </div>
        </div>

        <div className="flex gap-4 mb-10 overflow-x-auto pb-2 scrollbar-hide">
          {['All', ...Object.values(Category)].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat as any)}
              className={`px-5 py-2 rounded-full border text-sm font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat 
                  ? 'bg-brand-indigo border-brand-indigo text-white' 
                  : 'border-slate-200 text-slate-600 hover:border-slate-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} mode={viewMode} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, mode }: { product: Product; mode: 'B2C' | 'B2B' }) {
  return (
    <motion.div 
      layout
      className="group bg-slate-50/50 border border-slate-100 rounded-2xl p-4 hover:bg-white hover:border-slate-200 hover:shadow-xl transition-all"
    >
      <div className="aspect-[4/5] rounded-xl overflow-hidden mb-6 bg-slate-200 relative">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[10px] font-bold uppercase tracking-wider text-brand-indigo shadow-sm">
            {product.category}
          </span>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="text-xl font-bold mb-1 leading-tight">{product.name}</h3>
          <p className="text-sm text-slate-500 line-clamp-2">{product.description}</p>
        </div>

        <div className="flex items-center gap-2">
          <Layers size={14} className="text-slate-400" />
          <span className="text-xs font-medium text-slate-600">{product.fabric}</span>
        </div>

        {mode === 'B2C' ? (
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <div>
              <span className="text-2xl font-bold text-brand-indigo">NPR {product.basePrice}</span>
              <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-widest">Per Unit</span>
            </div>
            <button className="p-3 bg-brand-indigo text-white rounded-xl hover:bg-slate-800 transition-colors shadow-lg shadow-brand-indigo/20">
              <ShoppingCart size={20} />
            </button>
          </div>
        ) : (
          <div className="pt-4 border-t border-slate-100 space-y-4">
            <div className="flex items-center justify-between text-brand-accent">
              <span className="text-xs font-bold uppercase tracking-tighter flex items-center gap-1">
                <TrendingDown size={14} /> Wholesale Pricing
              </span>
              <span className="text-xs italic text-slate-400">Bulk Inquiries Only</span>
            </div>
            
            <div className="grid grid-cols-3 gap-2">
              {product.wholesaleTiers.map((tier) => (
                <div key={tier.minQuantity} className="bg-white p-2 rounded-lg border border-slate-200 text-center">
                  <p className="text-[10px] uppercase font-bold text-slate-400 leading-none mb-1">{tier.minQuantity}+ pcs</p>
                  <p className="text-sm font-bold text-brand-indigo">NPR {tier.unitPrice}</p>
                </div>
              ))}
            </div>
            
            <button className="w-full btn-primary !py-2.5 text-sm !rounded-xl">
              Request Quotation
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
