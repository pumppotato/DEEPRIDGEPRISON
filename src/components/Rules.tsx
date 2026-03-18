import { motion } from 'motion/react';
import { Coins, Star, Skull, ShieldAlert } from 'lucide-react';

const rules = [
  {
    title: '크레딧 만능주의',
    icon: <Coins className="w-8 h-8 text-yellow-500" />,
    description: '물, 잠자리, 안전, 심지어 목숨도 돈으로 산다. 교도소 내 유일한 화폐.',
  },
  {
    title: '스티커 제도',
    icon: <Star className="w-8 h-8 text-blue-400" />,
    description: '상벌점제에 기반. 유치원생이나 받을 법한 "참 잘했어요"(상점) 스티커와 "좀 더 열심히"(벌점) 스티커로 죄수들 통제.',
  },
  {
    title: '모범수',
    icon: <Star className="w-8 h-8 text-green-500" />,
    description: '상점 10점 이상. 교도관의 개가 되어 얻는 알량한 특권.',
  },
  {
    title: '징벌방 (관짝)',
    icon: <Skull className="w-8 h-8 text-red-600" />,
    description: '벌점 10점 이상. 빛 한 점 없는 독방. 살아나오기 힘들다.',
  },
];

export default function Rules() {
  return (
    <section className="py-24 px-6 md:px-12 bg-dr-bg border-b border-dr-border relative">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tight text-white flex items-center justify-center md:justify-start gap-4">
            <ShieldAlert className="w-10 h-10 text-dr-accent" />
            Core Rules
          </h2>
          <p className="mt-4 text-dr-muted font-mono text-lg">
            이곳에서 살아남기 위해 반드시 알아야 할 법칙들.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {rules.map((rule, index) => (
            <motion.div
              key={rule.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-dr-panel p-6 rounded-xl border border-dr-border hover:border-dr-accent/50 transition-colors group"
            >
              <div className="mb-4 p-3 bg-dr-bg rounded-lg inline-block border border-dr-border group-hover:border-dr-accent/30">
                {rule.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-2 font-sans">{rule.title}</h3>
              <p className="text-dr-muted text-sm leading-relaxed">{rule.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
