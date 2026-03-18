import { motion } from 'motion/react';

export default function Landing({ onEnter }: { onEnter: () => void }) {
  return (
    <div 
      className="h-screen w-full flex flex-col items-center justify-center bg-black cursor-pointer group relative overflow-hidden" 
      onClick={onEnter}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-dr-border/20 to-black opacity-50" />
      
      <motion.h1 
        initial={{ opacity: 0, filter: 'blur(10px)' }} 
        animate={{ opacity: 1, filter: 'blur(0px)' }} 
        transition={{ duration: 3, ease: "easeOut" }}
        className="text-4xl md:text-6xl font-display uppercase tracking-[0.3em] text-zinc-800 group-hover:text-dr-accent transition-all duration-1000 z-10"
      >
        Deepridge prison
      </motion.h1>
      
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 2 }}
        className="absolute bottom-12 text-[10px] font-mono text-zinc-800 tracking-widest uppercase group-hover:text-dr-accent/50 transition-colors duration-1000 z-10"
      >
        Click to access civil services
      </motion.p>
    </div>
  );
}
