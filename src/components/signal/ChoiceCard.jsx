import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function ChoiceCard({ choice, selected, onSelect, index }) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.08 }}
      onClick={() => onSelect(choice)}
      className={cn(
        "card-choice w-full text-left p-6 group",
        selected && "selected"
      )}
    >
      {/* Icon + connector dot */}
      <div className="flex items-start gap-4">
        <div className={cn(
          "w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 transition-all duration-200",
          selected
            ? "bg-primary/20 shadow-[0_0_16px_hsla(35,90%,58%,0.3)]"
            : "bg-secondary group-hover:bg-primary/10"
        )}>
          {choice.icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className={cn(
            "font-display font-600 text-base leading-tight mb-1.5 transition-colors",
            selected ? "text-primary" : "text-foreground group-hover:text-primary"
          )}>
            {choice.label}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {choice.description}
          </p>
        </div>
        {/* Selection indicator */}
        <div className={cn(
          "w-5 h-5 rounded-full border-2 flex-shrink-0 mt-0.5 transition-all duration-200",
          selected
            ? "border-primary bg-primary shadow-[0_0_8px_hsla(35,90%,58%,0.5)]"
            : "border-border group-hover:border-primary/50"
        )}>
          {selected && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="w-full h-full rounded-full bg-primary-foreground scale-[0.4]"
            />
          )}
        </div>
      </div>

      {/* Signal line at bottom when selected */}
      {selected && (
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.3 }}
          className="mt-4 signal-line origin-left"
        />
      )}
    </motion.button>
  );
}