import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Layers } from 'lucide-react';
import UnicornHeroBackground from '@/components/UnicornHeroBackground';
import { heroContainerVariants, heroChildVariants } from '@/lib/motionVariants';

export default function HeroFeatured() {
    const scrollToProjects = () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    };

    const scrollToExperience = () => {
        document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="hero" className="relative h-screen w-full overflow-hidden">
            {/* Unicorn Studio WebGL Background — full bleed */}
            <UnicornHeroBackground />

            {/* Bottom fade into page background */}
            <div className="absolute inset-x-0 bottom-0 h-48 z-[1] bg-gradient-to-t from-[#06080F] to-transparent pointer-events-none" />

            {/* Left side dark fade for text readability */}
            <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#06080F]/80 via-[#06080F]/30 to-transparent pointer-events-none" />

            {/* Content overlay */}
            <div className="relative z-[3] h-full flex items-center px-4 md:px-12 max-w-7xl mx-auto">
                <motion.div
                    variants={heroContainerVariants}
                    initial="hidden"
                    animate="visible"
                    className="w-full lg:max-w-2xl space-y-6"
                >
                    <motion.div variants={heroChildVariants}>
                        <div className="flex items-center gap-3 mb-4">
                            <span className="status-active animate-neural-pulse" />
                            <span className="text-primary font-mono tracking-cinematic text-xs uppercase">
                                AI Systems Architect
                            </span>
                        </div>
                        <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-4 tracking-tight text-glow">
                            Architecting Intelligent{' '}
                            <br className="hidden md:block" />
                            Systems That{' '}
                            <span className="text-primary">Think</span>,{' '}
                            <span className="text-accent">Learn</span>,{' '}
                            <span className="text-secondary">Scale</span>.
                        </h1>
                    </motion.div>

                    <motion.p
                        variants={heroChildVariants}
                        className="text-sm md:text-lg text-muted-foreground max-w-xl leading-relaxed font-mono"
                    >
                        Real-Time AI Infrastructure{' '}
                        <span className="text-primary">•</span>{' '}
                        Reinforcement Learning{' '}
                        <span className="text-primary">•</span>{' '}
                        Enterprise GenAI Systems
                    </motion.p>

                    <motion.div
                        variants={heroChildVariants}
                        className="flex flex-wrap gap-4 pt-4"
                    >
                        <Button
                            size="lg"
                            onClick={scrollToProjects}
                            className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-sm md:text-base px-6 md:px-8 py-5 h-auto rounded-md flex items-center gap-2 transition-all hover:shadow-[0_0_20px_rgba(0,229,255,0.3)]"
                        >
                            <Layers className="h-4 w-4 md:h-5 md:w-5" />
                            View Systems
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            className="border-primary/30 bg-primary/5 text-primary hover:bg-primary/10 hover:border-primary/50 font-bold text-sm md:text-base px-6 md:px-8 py-5 h-auto rounded-md flex items-center gap-2 transition-all"
                            onClick={scrollToExperience}
                        >
                            <ArrowRight className="h-4 w-4 md:h-5 md:w-5" />
                            Explore Architecture
                        </Button>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
