import { motion } from 'motion/react';
import { User, ShieldAlert, Hash, Brain, MessageSquare } from 'lucide-react';

interface Character {
  id: string;
  name: string;
  age: number | string;
  role: string;
  number?: string;
  traits: string;
  personality: string;
  quote: string;
  tone: string;
  imageCode: string;
}

export default function CharacterCard({ character }: { character: Character }) {
  // Using a placeholder image with the character's imageCode as a seed
  const imageUrl = `https://picsum.photos/seed/${character.imageCode}/400/400?grayscale&blur=1`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="bg-dr-bg border border-dr-border rounded-2xl overflow-hidden shadow-xl hover:border-dr-accent/50 transition-all duration-300 group"
    >
      <div className="relative h-48 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-dr-bg to-transparent z-10" />
        <img
          src={imageUrl}
          alt={character.name}
          className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute bottom-4 left-4 z-20">
          <h4 className="text-3xl font-display text-white uppercase tracking-tight drop-shadow-md">
            {character.name}
          </h4>
          <div className="flex items-center gap-2 mt-1 text-xs font-mono text-dr-accent">
            <span className="bg-dr-accent/10 px-2 py-0.5 rounded border border-dr-accent/20">
              {character.role}
            </span>
            {character.number && (
              <span className="flex items-center gap-1 text-dr-muted">
                <Hash className="w-3 h-3" />
                {character.number}
              </span>
            )}
            <span className="text-dr-muted">Age: {character.age}</span>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-4">
        <div className="space-y-2">
          <div className="flex items-start gap-2 text-sm">
            <User className="w-4 h-4 text-dr-muted mt-0.5 shrink-0" />
            <p className="text-gray-300 leading-relaxed"><span className="text-dr-muted font-mono text-xs block mb-1">TRAITS</span>{character.traits}</p>
          </div>
          
          <div className="flex items-start gap-2 text-sm">
            <Brain className="w-4 h-4 text-dr-muted mt-0.5 shrink-0" />
            <p className="text-gray-300 leading-relaxed"><span className="text-dr-muted font-mono text-xs block mb-1">PERSONALITY</span>{character.personality}</p>
          </div>
        </div>

        <div className="pt-4 border-t border-dr-border">
          <div className="flex items-start gap-2">
            <MessageSquare className="w-4 h-4 text-dr-accent mt-1 shrink-0 opacity-70" />
            <div>
              <p className="text-sm italic text-gray-400 leading-relaxed">
                "{character.quote}"
              </p>
              <p className="text-xs font-mono text-dr-muted mt-2">
                TONE: {character.tone}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
