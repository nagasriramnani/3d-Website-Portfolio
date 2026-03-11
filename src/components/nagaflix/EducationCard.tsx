import { Education } from '@/types';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

interface EducationCardProps {
    education: Education;
}

export default function EducationCard({ education }: EducationCardProps) {
    return (
        <motion.div
            whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(0, 255, 163, 0.1)' }}
            className="flex-shrink-0 w-[280px] md:w-[320px] glass-dark-panel hud-border hud-border-hover rounded-lg p-6 transition-all relative overflow-hidden group"
        >
            {/* Background glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none" />

            <div className="absolute top-0 right-0 p-2 opacity-5 group-hover:opacity-10 transition-opacity">
                <GraduationCap className="h-24 w-24 text-accent" />
            </div>

            <div className="relative z-10">
                <div className="flex items-start gap-4 mb-4">
                    <div className="p-2 bg-accent/10 rounded-md text-accent border border-accent/20">
                        <GraduationCap className="h-5 w-5" />
                    </div>
                    <div>
                        <h3 className="font-bold text-foreground leading-tight mb-1 text-base">
                            {education.degree}
                        </h3>
                        <p className="text-sm text-accent font-medium">
                            {education.institution}
                        </p>
                    </div>
                </div>
                <p className="text-[10px] text-muted-foreground mb-4 font-mono uppercase tracking-wider">
                    {education.period} • {education.location}
                </p>
                <div className="flex flex-wrap gap-2">
                    {education.highlights.map((highlight) => (
                        <span
                            key={highlight}
                            className="text-[10px] px-2 py-1 bg-accent/5 rounded-md text-muted-foreground border border-accent/10 group-hover:border-accent/30 transition-colors font-mono"
                        >
                            {highlight}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}
