import { motion } from 'framer-motion';
import { Project } from '@/types';
import { Terminal, ExternalLink } from 'lucide-react';
import { cardHoverVariants } from '@/lib/motionVariants';

interface ProjectCardProps {
    project: Project;
    onClick: (project: Project) => void;
}

export default function ProjectCard({ project, onClick }: ProjectCardProps) {
    return (
        <motion.div
            initial="rest"
            whileHover="hover"
            animate="rest"
            variants={cardHoverVariants}
            className="relative flex-shrink-0 w-[220px] h-[330px] rounded-lg overflow-hidden cursor-pointer group glass-dark-panel hud-border hud-border-hover"
            onClick={() => onClick(project)}
        >
            {/* Background gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} transition-all duration-500 group-hover:opacity-80 opacity-60`} />

            {/* Scan line effect */}
            <div className="absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent animate-scan-line" />
            </div>

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#06080F] via-[#06080F]/40 to-transparent" />

            {/* Status indicator */}
            <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
                <span className="status-online" />
                <span className="text-[9px] font-mono uppercase tracking-wider text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                    Active
                </span>
            </div>

            {/* Content */}
            <div className="absolute inset-0 p-5 flex flex-col justify-end relative z-[2]">
                <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors leading-tight mb-2">
                    {project.title}
                </h3>

                {/* Category badge */}
                <div className="flex flex-wrap gap-1 mb-3">
                    <span className="text-[10px] font-mono text-primary/80 px-2 py-0.5 bg-primary/5 rounded border border-primary/20 uppercase tracking-wider">
                        {project.category}
                    </span>
                </div>

                {/* Hover actions */}
                <div className="space-y-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-3 group-hover:translate-y-0">
                    <div className="flex items-center gap-2">
                        <button className="p-2 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
                            <Terminal className="h-3.5 w-3.5" />
                        </button>
                        <button className="p-2 rounded-md border border-primary/30 text-primary hover:bg-primary/10 transition-colors">
                            <ExternalLink className="h-3.5 w-3.5" />
                        </button>
                    </div>

                    <div className="flex flex-wrap gap-1">
                        {project.techStack.slice(0, 3).map(tech => (
                            <span key={tech} className="text-[9px] font-mono text-muted-foreground">
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
