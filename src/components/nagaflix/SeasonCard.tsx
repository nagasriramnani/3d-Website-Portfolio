import { Experience } from '@/types';
import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';

interface SeasonCardProps {
    experience: Experience;
    index: number;
}

/** Kept for backwards compatibility but restyled for AI Command Center theme */
export default function SeasonCard({ experience, index }: SeasonCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="flex-shrink-0 w-[300px] md:w-[400px] glass-dark-panel hud-border hud-border-hover rounded-lg overflow-hidden transition-all group relative"
        >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#06080F] to-[#0D1117] p-4 border-b border-primary/10 flex justify-between items-center">
                <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors font-mono">
                    Node {String(index + 1).padStart(2, '0')}
                </h3>
                <span className="text-[10px] font-mono text-muted-foreground border border-primary/20 px-2 py-0.5 rounded">
                    {experience.period.split(' – ')[0] || experience.period.split(' - ')[0]}
                </span>
            </div>

            <div className="p-5 space-y-4">
                <div>
                    <h4 className="text-lg font-bold text-foreground mb-1">{experience.role}</h4>
                    <p className="text-sm font-medium text-primary/80">{experience.company}</p>
                </div>

                <div className="flex items-center gap-4 text-[10px] text-muted-foreground font-mono">
                    <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>{experience.period}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        <span>{experience.location}</span>
                    </div>
                </div>

                <div className="space-y-2 pt-2">
                    {experience.achievements.slice(0, 2).map((achievement, i) => (
                        <p key={i} className="text-sm text-muted-foreground line-clamp-2 pl-3 border-l border-primary/20">
                            {achievement}
                        </p>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}
