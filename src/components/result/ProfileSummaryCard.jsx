import { motion } from 'framer-motion';

export default function ProfileSummaryCard({ summary, certainty }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="card-patch p-6 mb-6"
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <p className="text-xs font-display font-600 text-primary uppercase tracking-widest mb-1">Your Profile</p>
          <h2 className="font-display text-2xl font-700">{summary.instrument_fit}</h2>
          <p className="text-sm text-muted-foreground mt-1">{summary.budget_label}</p>
        </div>
        <div className="text-center flex-shrink-0">
          <div className="relative w-16 h-16">
            <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="26" fill="none" stroke="hsl(var(--border))" strokeWidth="4" />
              <circle
                cx="32" cy="32" r="26" fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={`${(certainty / 100) * 163} 163`}
                style={{ filter: 'drop-shadow(0 0 4px hsl(var(--primary)))' }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-display font-700 text-sm text-primary">{certainty}%</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-1">match</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {summary.dimensions.map((dim, i) => (
          <span key={i} className="px-3 py-1 rounded-full bg-secondary text-xs text-secondary-foreground border border-border">
            {dim}
          </span>
        ))}
      </div>
    </motion.div>
  );
}