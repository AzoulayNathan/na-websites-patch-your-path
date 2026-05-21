import { motion } from 'framer-motion';
import { BookOpen, Calendar, Mic, ArrowRight } from 'lucide-react';

export default function LearningRoute({ learningRoute }) {
  if (!learningRoute) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="card-patch p-6 space-y-5"
    >
      {/* Learning path */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <BookOpen className="w-4 h-4 text-accent" />
          <h3 className="font-display font-700 text-sm">{learningRoute.label}</h3>
        </div>
        <p className="text-sm text-muted-foreground mb-4">{learningRoute.description}</p>

        <div className="space-y-2">
          {learningRoute.resources?.map((resource, i) => (
            <div key={i} className="flex items-start gap-2 text-sm">
              <ArrowRight className="w-3.5 h-3.5 text-primary mt-0.5 flex-shrink-0" />
              <span className="text-muted-foreground">{resource}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Weekly plan */}
      {learningRoute.weekly_plan && (
        <div className="pt-4 border-t border-border">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-4 h-4 text-primary" />
            <h4 className="font-display font-600 text-sm">Weekly practice plan</h4>
          </div>
          <p className="text-sm text-muted-foreground">{learningRoute.weekly_plan}</p>
        </div>
      )}

      {/* Recording path */}
      {learningRoute.recording_path && (
        <div className="pt-4 border-t border-border">
          <div className="flex items-center gap-2 mb-3">
            <Mic className="w-4 h-4 text-primary" />
            <h4 className="font-display font-600 text-sm">{learningRoute.recording_path.label}</h4>
          </div>
          <div className="space-y-2">
            {learningRoute.recording_path.items.map((item, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 border border-border">
                <div>
                  <p className="text-sm font-medium">{item.name}</p>
                  <span className={`text-xs ${item.priority === 'now' ? 'text-accent' : 'text-muted-foreground'}`}>
                    {item.priority === 'now' ? 'Start with this' : 'Add when ready'}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground">{item.budget}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}