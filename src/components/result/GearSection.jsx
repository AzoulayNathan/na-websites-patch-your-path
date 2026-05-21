import { motion } from 'framer-motion';
import { ShoppingBag, Clock, X } from 'lucide-react';

const SECTION_CONFIG = {
  now: {
    icon: ShoppingBag,
    label: "Get This Now",
    desc: "Essential starting gear. Don't skip these.",
    color: "text-accent",
    bg: "bg-accent/10 border-accent/30"
  },
  later: {
    icon: Clock,
    label: "Add This Later",
    desc: "Useful after your first month.",
    color: "text-primary",
    bg: "bg-primary/10 border-primary/30"
  },
  skip: {
    icon: X,
    label: "Skip For Now",
    desc: "Don't waste money on these yet.",
    color: "text-muted-foreground",
    bg: "bg-secondary border-border"
  }
};

function GearCard({ item, type, index }) {
  const config = SECTION_CONFIG[type];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className={`flex items-start gap-3 p-4 rounded-xl border ${config.bg}`}
    >
      <Icon className={`w-4 h-4 mt-0.5 flex-shrink-0 ${config.color}`} />
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <p className="font-display font-600 text-sm">{item.name}</p>
          {item.budget && (
            <span className="text-xs text-muted-foreground flex-shrink-0 font-body">{item.budget}</span>
          )}
        </div>
        <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{item.why || item.why_not_yet}</p>
      </div>
    </motion.div>
  );
}

export default function GearSection({ gearNow, gearLater, gearSkip }) {
  return (
    <div className="space-y-6">
      {['now', 'later', 'skip'].map(type => {
        const items = type === 'now' ? gearNow : type === 'later' ? gearLater : gearSkip;
        const config = SECTION_CONFIG[type];
        const Icon = config.icon;
        if (!items?.length) return null;

        return (
          <div key={type}>
            <div className="flex items-center gap-2 mb-3">
              <Icon className={`w-4 h-4 ${config.color}`} />
              <h3 className="font-display font-700 text-sm">{config.label}</h3>
              <span className="text-xs text-muted-foreground">— {config.desc}</span>
            </div>
            <div className="space-y-2">
              {items.map((item, i) => (
                <GearCard key={i} item={item} type={type} index={i} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}