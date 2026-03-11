import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Download, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export default function NavBar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 0);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Command', href: '#hero' },
        { name: 'Systems', href: '#projects' },
        { name: 'Timeline', href: '#experience' },
        { name: 'Training', href: '#education' },
        { name: 'Stack', href: '#skills' },
    ];

    const scrollToSection = (id: string) => {
        const element = document.querySelector(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsMobileMenuOpen(false);
        }
    };

    return (
        <nav
            className={cn(
                'fixed top-0 w-full z-50 transition-all duration-500 px-4 md:px-12 py-4',
                isScrolled
                    ? 'bg-[#06080F]/95 backdrop-blur-md shadow-[0_1px_0_rgba(0,229,255,0.1)]'
                    : 'bg-gradient-to-b from-[#06080F]/80 to-transparent'
            )}
        >
            <div className="flex items-center justify-between max-w-7xl mx-auto">
                {/* Logo */}
                <div className="flex items-center gap-2 cursor-pointer group" onClick={() => scrollToSection('#hero')}>
                    <span className="text-2xl font-bold font-mono tracking-tight text-primary group-hover:text-glow transition-all">
                        NAGA<span className="text-muted-foreground">.AI</span>
                    </span>
                    <span className="status-online animate-neural-pulse" />
                </div>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <button
                            key={link.name}
                            onClick={() => scrollToSection(link.href)}
                            className="text-xs font-mono font-medium text-muted-foreground hover:text-primary transition-colors tracking-wider uppercase"
                        >
                            {link.name}
                        </button>
                    ))}
                </div>

                {/* Right Actions */}
                <div className="hidden md:flex items-center gap-4">
                    <Button
                        size="sm"
                        className="bg-primary/10 text-primary border border-primary/30 hover:bg-primary/20 hover:border-primary/50 font-mono text-xs"
                        asChild
                    >
                        <a href="/NAGA_SRI_RAM__KOCHETTI_-_AI_Experience_Analyst__Conversational_Analytics__Customer_Insight__NLP_&_LLM_Evaluation.pdf" download>
                            <Download className="mr-2 h-3 w-3" />
                            Download CV
                        </a>
                    </Button>
                </div>

                {/* Mobile Menu Toggle */}
                <div className="md:hidden">
                    <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-muted-foreground hover:text-primary transition-colors">
                        {isMobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 w-full glass-dark-panel p-4 md:hidden flex flex-col gap-3 shadow-2xl"
                    >
                        {navLinks.map((link) => (
                            <button
                                key={link.name}
                                onClick={() => scrollToSection(link.href)}
                                className="text-left text-sm font-mono font-medium text-muted-foreground hover:text-primary py-2 uppercase tracking-wider transition-colors"
                            >
                                {link.name}
                            </button>
                        ))}
                        <Button
                            size="sm"
                            className="bg-primary/10 text-primary border border-primary/30 hover:bg-primary/20 font-mono text-xs w-full"
                            asChild
                        >
                            <a href="/NAGA_SRI_RAM__KOCHETTI_-_AI_Experience_Analyst__Conversational_Analytics__Customer_Insight__NLP_&_LLM_Evaluation.pdf" download>
                                <Download className="mr-2 h-3 w-3" />
                                Download CV
                            </a>
                        </Button>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
