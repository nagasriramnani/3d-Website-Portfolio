import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Project } from '@/types';
import { modalBackdropVariants, modalContentVariants } from '@/lib/motionVariants';
import AquilaArchDiagram from '@/components/AquilaArchDiagram';

interface ProjectDetailModalProps {
    project: Project | null;
    isOpen: boolean;
    onClose: () => void;
}

const AQUILA_PROJECT_ID = 'aws-erp-crm';

export default function ProjectDetailModal({ project, isOpen, onClose }: ProjectDetailModalProps) {
    if (!project) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
                    {/* Backdrop */}
                    <motion.div
                        variants={modalBackdropVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        onClick={onClose}
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                    />

                    {/* Modal Content */}
                    <motion.div
                        variants={modalContentVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="relative w-full max-w-4xl glass-dark-panel rounded-xl overflow-hidden shadow-[0_0_40px_rgba(0,229,255,0.08)] hud-border max-h-[90vh] overflow-y-auto hide-scrollbar"
                    >
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 z-10 p-2 rounded-md bg-[#06080F]/60 hover:bg-[#06080F]/80 text-muted-foreground hover:text-primary transition-colors border border-primary/10"
                        >
                            <X className="h-5 w-5" />
                        </button>

                        {/* Hero gradient area */}
                        <div className={`relative h-56 md:h-72 w-full bg-gradient-to-br ${project.gradient}`}>
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117] via-transparent to-transparent" />
                            <div className="absolute inset-0 neural-grid-bg opacity-20" />
                            <div className="absolute bottom-0 left-0 p-8 w-full">
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="status-active" />
                                    <span className="text-[10px] font-mono text-primary uppercase tracking-wider">
                                        System Active
                                    </span>
                                </div>
                                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2 text-glow">
                                    {project.title}
                                </h2>
                                <p className="text-sm text-primary font-mono mb-4">
                                    {project.shortTagline}
                                </p>
                                <div className="flex gap-3">
                                    <Button
                                        size="sm"
                                        className="bg-primary text-primary-foreground hover:bg-primary/90 font-mono text-xs"
                                        asChild
                                    >
                                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                                            <Github className="mr-2 h-3.5 w-3.5" />
                                            View Source
                                        </a>
                                    </Button>
                                    {project.demoUrl && (
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            className="border-primary/30 text-primary hover:bg-primary/10 font-mono text-xs"
                                            asChild
                                        >
                                            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                                                <ExternalLink className="mr-2 h-3.5 w-3.5" />
                                                Live Demo
                                            </a>
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Details */}
                        <div className="p-8 grid md:grid-cols-3 gap-8">
                            <div className="md:col-span-2 space-y-6">
                                <div>
                                    <p className="text-base text-muted-foreground leading-relaxed">
                                        {project.description}
                                    </p>
                                </div>

                                <div>
                                    <h3 className="text-sm font-mono text-primary uppercase tracking-wider mb-2">
                                        Impact
                                    </h3>
                                    <p className="text-muted-foreground italic border-l-2 border-primary/30 pl-4">
                                        {project.impact}
                                    </p>
                                </div>

                                {/* Aquila Architecture Diagram */}
                                {project.id === AQUILA_PROJECT_ID && (
                                    <AquilaArchDiagram />
                                )}
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider mb-3">
                                        Tech Stack
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {project.techStack.map((tech) => (
                                            <Badge
                                                key={tech}
                                                variant="outline"
                                                className="border-primary/20 text-muted-foreground hover:text-primary hover:border-primary/40 font-mono text-[10px] transition-colors"
                                            >
                                                {tech}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider mb-2">
                                        Domain
                                    </h3>
                                    <span className="text-muted-foreground font-mono text-sm">
                                        {project.category}
                                    </span>
                                </div>

                                <div>
                                    <h3 className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider mb-2">
                                        Links
                                    </h3>
                                    <div className="flex flex-col gap-2">
                                        <a
                                            href={project.githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-primary transition-colors"
                                        >
                                            <Github className="h-3.5 w-3.5" />
                                            GitHub Repository
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
