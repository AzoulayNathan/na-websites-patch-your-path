import { motion } from 'framer-motion';
import { Check, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function ChainProgress({ steps, currentIndex, completedChoices }) {
  return (
    <div className="w-full">
      {/* Mobile: compact pill progress */}
      <div className="md:hidden flex items-center gap-2 px-4 py-3">
        <Zap className="w-4 h-4 text-primary flex-shrink-0" />
        <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${(completedChoices.length / steps.length) * 100}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
        <span className="text-xs text-muted-foreground font-display">
          {completedChoices.length}/{steps.length}
        </span>
      </div>

      {/* Desktop: full step-by-step chain */}
      <div className="hidden md:flex items-center gap-0 w-full overflow-x-auto pb-2">
        {steps.map((step, i) => {
          const isDone = i < currentIndex;
          const isCurrent = i === currentIndex;
          const isPending = i > currentIndex;

          return (
            <div key={step.id} className="flex items-center flex-1 min-w-0">
              {/* Node */}
              <div className="flex flex-col items-center flex-shrink-0">
                <motion.div
                  animate={{
                    scale: isCurrent ? 1.1 : 1,
                  }}
                  className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300",
                    isDone && "bg-accent border-accent",
                    isCurrent && "bg-primary border-primary shadow-[0_0_12px_hsla(35,90%,58%,0.4)]",
                    isPending && "bg-transparent border-border"
                  )}
                >
                  {isDone ? (
                    <Check className="w-4 h-4 text-accent-foreground" />
                  ) : (
                    <span className={cn(
                      "text-xs font-display font-700",
                      isCurrent ? "text-primary-foreground" : "text-muted-foreground"
                    )}>
                      {i + 1}
                    </span>
                  )}
                </motion.div>
                <span className={cn(
                  "text-[10px] font-display mt-1 text-center max-w-[64px] leading-tight",
                  isCurrent ? "text-primary font-600" : isDone ? "text-accent" : "text-muted-foreground/50"
                )}>
                  {step.label}
                </span>
              </div>

              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="flex-1 h-0.5 mx-1 mt-[-12px] relative overflow-hidden">
                  <div className="absolute inset-0 bg-border rounded-full" />
                  {i < currentIndex && (
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.4, delay: 0.1 }}
                      className="absolute inset-0 bg-gradient-to-r from-accent to-primary/60 rounded-full origin-left"
                    />
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}