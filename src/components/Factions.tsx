import { motion } from 'motion/react';
import { factions } from '../data';
import CharacterCard from './CharacterCard';
import { Shield, Hammer, BookOpen, Wrench, User } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Shield: <Shield className="w-8 h-8" />,
  Hammer: <Hammer className="w-8 h-8" />,
  BookOpen: <BookOpen className="w-8 h-8" />,
  Wrench: <Wrench className="w-8 h-8" />,
  User: <User className="w-8 h-8" />,
};

export default function Factions() {
  return (
    <section className="py-24 px-6 md:px-12 bg-dr-panel">
      <div className="max-w-6xl mx-auto space-y-32">
        {factions.map((faction, fIndex) => (
          <div key={faction.id} className="space-y-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col md:flex-row gap-8 items-start md:items-center border-b border-dr-border pb-8"
            >
              <div className="p-4 bg-dr-bg rounded-2xl border border-dr-border shadow-lg text-dr-accent">
                {iconMap[faction.icon]}
              </div>
              <div className="flex-1">
                <h2 className="text-5xl font-display uppercase tracking-tight text-white mb-2">
                  {faction.name}
                </h2>
                <div className="flex items-center gap-4 text-sm font-mono text-dr-muted mb-4">
                  <span className="px-3 py-1 bg-dr-bg rounded-full border border-dr-border">
                    BASE: {faction.base}
                  </span>
                </div>
                <p className="text-lg text-gray-300 leading-relaxed max-w-3xl">
                  {faction.description}
                </p>
              </div>
            </motion.div>

            {Object.keys(faction.relations).length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-dr-bg p-6 rounded-xl border border-dr-border"
              >
                <h3 className="text-sm font-mono text-dr-muted mb-4 uppercase tracking-widest">Faction Relations</h3>
                <div className="flex flex-wrap gap-4">
                  {Object.entries(faction.relations).map(([key, value]) => (
                    <div key={key} className="flex items-center gap-2 bg-dr-panel px-4 py-2 rounded-lg border border-dr-border">
                      <span className="text-white font-medium capitalize">{key}</span>
                      <span className="text-dr-muted text-sm">→</span>
                      <span className="text-dr-accent text-sm font-mono">{value}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {faction.characters.map((char) => (
                <CharacterCard key={char.id} character={char} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
