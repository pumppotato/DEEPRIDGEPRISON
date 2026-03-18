import { motion } from 'motion/react';
import { Skull } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden border-b border-dr-border">
      {/* Gritty background overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-dr-panel to-dr-bg opacity-80" />
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          <Skull className="w-16 h-16 text-dr-accent mb-6 opacity-80" />
          <h1 className="text-6xl md:text-8xl font-display uppercase tracking-tighter text-white mb-4 drop-shadow-lg">
            Deep Ridge
            <span className="block text-dr-accent text-4xl md:text-6xl mt-2">Penitentiary</span>
          </h1>
          
          <div className="w-24 h-1 bg-dr-accent mx-auto my-8 opacity-50" />
          
          <p className="text-lg md:text-xl text-dr-muted font-mono max-w-2xl mx-auto leading-relaxed">
            망망대해 한가운데 솟아오른 거대한 해상 감옥이자 쓰레기통.
            최첨단 전자 감시 시스템과 녹슬어가는 낙후된 시설의 기괴한 공존.
          </p>
          
          <div className="mt-12 flex items-center justify-center gap-4 text-sm font-mono text-dr-muted">
            <span className="px-3 py-1 border border-dr-border rounded-full bg-dr-panel">WARNING: HIGH SECURITY</span>
            <span className="px-3 py-1 border border-dr-border rounded-full bg-dr-panel">NO ESCAPE</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
