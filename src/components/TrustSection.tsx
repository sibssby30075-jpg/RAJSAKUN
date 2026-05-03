/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Leaf, ShieldCheck, MapPin, Truck } from 'lucide-react';

const VALUES = [
  {
    icon: Leaf,
    title: 'Sustainable Sourcing',
    desc: 'Preference for organic and recycled fibers to minimize environmental impact in the Himalayan region.'
  },
  {
    icon: ShieldCheck,
    title: 'ISO Certified Quality',
    desc: 'Rigorous 4-stage inspection process before any shipment leaves our Biratnagar facility.'
  },
  {
    icon: Truck,
    title: 'Global Logistics',
    desc: 'Seamless export services across South Asia and international markets with real-time tracking.'
  },
  {
    icon: MapPin,
    title: 'Made in Nepal',
    desc: 'Supporting local livelihoods and 300+ skilled artisans with fair wages and safe working conditions.'
  }
];

export default function TrustSection() {
  return (
    <section id="supply-chain" className="py-24 bg-slate-50">
      <div className="section-container text-center">
        <h2 className="text-3xl font-bold mb-16 tracking-tight">The Manufacturing Standard</h2>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {VALUES.map((val, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="w-16 h-16 bg-white border border-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm group-hover:shadow-md group-hover:-translate-y-1 transition-all duration-300">
                <val.icon size={28} className="text-brand-indigo" />
              </div>
              <h3 className="font-bold text-lg mb-3">{val.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{val.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 p-8 lg:p-16 bg-brand-indigo rounded-[3rem] text-white relative overflow-hidden">
          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center text-left">
            <div>
              <h3 className="text-3xl font-bold mb-6">Our Biratnagar Factory</h3>
              <p className="text-slate-300 text-lg mb-8">
                Operating since 1994, our main production hub features state-of-the-art circular knitting machines and automated finishing lines.
              </p>
              <button className="btn-secondary !border-white !text-white hover:!bg-white/10">
                Schedule a Factory Visit
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=600&auto=format&fit=crop" className="rounded-2xl h-40 w-full object-cover" alt="Factory" />
              <img src="https://images.unsplash.com/photo-1520004481444-454407839767?q=80&w=600&auto=format&fit=crop" className="rounded-2xl h-40 w-full object-cover" alt="Warehouse" />
              <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=600&auto=format&fit=crop" className="rounded-2xl h-40 w-full object-cover" alt="Processing" />
              <img src="https://images.unsplash.com/photo-1585350849204-70678f566085?q=80&w=600&auto=format&fit=crop" className="rounded-2xl h-40 w-full object-cover" alt="Quality Control" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
