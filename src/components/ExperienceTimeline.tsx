import { motion } from 'framer-motion';
import { Experience } from '@/types';
import { Calendar, MapPin } from 'lucide-react';
import { timelineNodeVariants, timelineCardVariants } from '@/lib/motionVariants';

interface ExperienceTimelineProps {
    experiences: Experience[];
}

/** Map experience IDs to upgraded role titles */
const roleLabels: Record<string, string> = {
    'dwp': 'Enterprise Secure AI Systems',
    'pareto-ai': 'Production RAG Infrastructure',
    'mars-inno': 'ML + Data Engineering Foundations',
};

export default function ExperienceTimeline({ experiences }: ExperienceTimelineProps) {
    return (
        <div className="relative max-w-3xl mx-auto">
            {/* Vertical line */}
            <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px">
                <div className="h-full bg-gradient-to-b from-primary/50 via-primary/20 to-transparent animate-timeline-trace" />
            </div>

            <div className="space-y-10">
                {experiences.map((exp, index) => (
                    <motion.div
                        key={exp.id}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        className="relative flex gap-6 md:gap-8"
                    >
                        {/* Timeline node */}
                        <div className="flex-shrink-0 relative z-10">
                            <motion.div
                                variants={timelineNodeVariants}
                                className="w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center glass-dark-panel hud-border"
                            >
                                <span className="text-primary font-mono font-bold text-sm md:text-base">
                                    {String(index + 1).padStart(2, '0')}
                                </span>
                            </motion.div>
                            {/* Pulse ring */}
                            <div className="absolute inset-0 rounded-full border border-primary/20 animate-neural-pulse pointer-events-none" />
                        </div>

                        {/* Card content */}
                        <motion.div
                            variants={timelineCardVariants}
                            className="flex-1 glass-dark-panel hud-border hud-border-hover rounded-lg p-5 md:p-6 transition-all"
                        >
                            {/* System label */}
                            <div className="flex items-center gap-2 mb-2">
                                <span className="status-active" />
                                <span className="text-[10px] font-mono text-primary uppercase tracking-wider">
                                    {roleLabels[exp.id] || exp.title}
                                </span>
                            </div>

                            <h3 className="text-lg md:text-xl font-bold text-foreground mb-1">
                                {exp.role}
                            </h3>
                            <p className="text-sm font-medium text-primary/80 mb-3">
                                {exp.company}
                            </p>

                            <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4 font-mono">
                                <div className="flex items-center gap-1">
                                    <Calendar className="h-3 w-3" />
                                    <span>{exp.period}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <MapPin className="h-3 w-3" />
                                    <span>{exp.location}</span>
                                </div>
                            </div>

                            <div className="space-y-2">
                                {exp.achievements.map((achievement, i) => (
                                    <p key={i} className="text-sm text-muted-foreground pl-3 border-l border-primary/20 leading-relaxed">
                                        {achievement}
                                    </p>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
