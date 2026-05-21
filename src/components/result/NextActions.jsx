import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

const TIMEFRAME_STYLES = {
  Today: "text-primary bg-primary/10 border-primary/30",
  "This week": "text-accent bg-accent/10 border-accent/30",
  "This month": "text-muted-foreground bg-secondary border-border"
};

export default function NextActions({ actions }) {
  if (!actions?.length) return null;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 mb-4">
        <Zap className="w-4 h-4 text-primary" />
        <h3 className="font-display font-700 text-sm">Your next moves</h3>
      </div>
      {actions.map((action, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1 + 0.2 }}
          className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border"
        >
          <span className={`px-2.5 py-1 rounded-full text-xs font-display font-600 border flex-shrink-0 ${TIMEFRAME_STYLES[action.timeframe] || TIMEFRAME_STYLES["This month"]}`}>
            {action.timeframe}
          </span>
          <p className="text-sm text-foreground pt-0.5">{action.label}</p>
        </motion.div>
      ))}
    </div>
  );
}