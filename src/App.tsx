/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Anchor, Ship, Skull, Coins, Map, Compass, Waves } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-stone-950 selection:bg-amber-500 selection:text-stone-950">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-stone-800 bg-stone-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Skull className="w-8 h-8 text-amber-500" />
            <span className="font-pirate text-3xl tracking-wider text-amber-500">Pirate's Cove</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm uppercase tracking-widest font-medium text-stone-400">
            <a href="#ship" className="hover:text-amber-500 transition-colors">The Fleet</a>
            <a href="#map" className="hover:text-amber-500 transition-colors">Treasure Map</a>
            <a href="#crew" className="hover:text-amber-500 transition-colors">The Crew</a>
            <button className="px-6 py-2 bg-amber-600 text-stone-950 font-bold rounded-sm hover:bg-amber-500 transition-all transform hover:-translate-y-0.5 active:translate-y-0">
              Join the Crew
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950/20 via-stone-950/60 to-stone-950 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2094&auto=format&fit=crop" 
            alt="Stormy Ocean" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-20 text-center px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-amber-500/10 text-amber-500 text-xs font-bold uppercase tracking-[0.2em] mb-6 border border-amber-500/20">
              Set Sail for Adventure
            </span>
            <h1 className="font-pirate text-7xl md:text-9xl text-stone-100 mb-8 leading-none">
              Fortune Favors <br />
              <span className="text-amber-500">The Bold</span>
            </h1>
            <p className="text-stone-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              Welcome to the Pirate's Cove, where the rum is never gone and the treasure is always just one horizon away. Join the most notorious fleet in the seven seas.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto px-10 py-4 bg-amber-600 text-stone-950 font-bold text-lg rounded-sm hover:bg-amber-500 transition-all flex items-center justify-center gap-2">
                <Ship className="w-5 h-5" />
                Board the Ship
              </button>
              <button className="w-full sm:w-auto px-10 py-4 border border-stone-700 text-stone-300 font-bold text-lg rounded-sm hover:bg-stone-800 transition-all flex items-center justify-center gap-2">
                <Map className="w-5 h-5" />
                View the Map
              </button>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
          <Waves className="w-8 h-8 text-stone-500" />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 bg-stone-950" id="ship">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="group">
              <div className="w-14 h-14 bg-stone-900 rounded-lg flex items-center justify-center mb-6 group-hover:bg-amber-500/10 transition-colors">
                <Anchor className="w-7 h-7 text-amber-500" />
              </div>
              <h3 className="text-2xl font-pirate text-stone-100 mb-4">Unbreakable Loyalty</h3>
              <p className="text-stone-400 leading-relaxed">
                A pirate's word is their bond. We sail together, we fight together, and we share the spoils of victory as equals.
              </p>
            </div>
            <div className="group">
              <div className="w-14 h-14 bg-stone-900 rounded-lg flex items-center justify-center mb-6 group-hover:bg-amber-500/10 transition-colors">
                <Coins className="w-7 h-7 text-amber-500" />
              </div>
              <h3 className="text-2xl font-pirate text-stone-100 mb-4">Infinite Riches</h3>
              <p className="text-stone-400 leading-relaxed">
                From the Spanish Main to the Far East, we know where the gold is buried. Join us and claim your share of the bounty.
              </p>
            </div>
            <div className="group">
              <div className="w-14 h-14 bg-stone-900 rounded-lg flex items-center justify-center mb-6 group-hover:bg-amber-500/10 transition-colors">
                <Compass className="w-7 h-7 text-amber-500" />
              </div>
              <h3 className="text-2xl font-pirate text-stone-100 mb-4">True Freedom</h3>
              <p className="text-stone-400 leading-relaxed">
                No kings, no masters. Only the open sea and the wind in our sails. Live the life you were meant to lead.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-amber-600/5" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="font-pirate text-5xl md:text-7xl text-stone-100 mb-8">Ready to Sign the Code?</h2>
          <p className="text-stone-400 text-lg mb-12">
            The tide is turning and the wind is in our favor. Don't let the chance for glory pass you by, matey.
          </p>
          <button className="px-12 py-5 bg-amber-600 text-stone-950 font-black text-xl rounded-sm hover:bg-amber-500 transition-all shadow-2xl shadow-amber-600/20">
            SIGN THE ARTICLES
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-stone-900 bg-stone-950">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <Skull className="w-6 h-6 text-stone-600" />
            <span className="font-pirate text-xl text-stone-600">Pirate's Cove</span>
          </div>
          <div className="text-stone-600 text-sm">
            &copy; 1726 Pirate's Cove. No Rights Reserved. Take what you can, give nothing back.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-stone-600 hover:text-amber-500 transition-colors">Twitter</a>
            <a href="#" className="text-stone-600 hover:text-amber-500 transition-colors">Discord</a>
            <a href="#" className="text-stone-600 hover:text-amber-500 transition-colors">Github</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
