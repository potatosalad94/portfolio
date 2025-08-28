import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HiMenu, HiX } from "react-icons/hi";
import { Button } from "./ui/Button";
import { useSmoothScroll, useScrollSpy } from "../lib/hooks";
import { portfolioData } from "../data/portfolio-data";
import { cn } from "../lib/utils";

const Navigation: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const { scrollToSection } = useSmoothScroll();

    const sectionIds = portfolioData.navigation.map((item) => item.id);
    const activeSection = useScrollSpy(sectionIds);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleNavClick = (href: string) => {
        const sectionId = href.replace("#", "");
        scrollToSection(sectionId);
        setIsMenuOpen(false);
    };

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={cn(
                "fixed top-0 right-0 left-0 z-50 transition-all duration-300",
                isScrolled
                    ? "border-b border-border bg-background/80 shadow-lg backdrop-blur-md"
                    : "bg-transparent"
            )}
        >
            <div
                className={`
                  mx-auto max-w-7xl px-4
                  sm:px-6
                  lg:px-8
                `}
            >
                <div className="flex h-16 items-center justify-between">
                    {/* Logo */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex-shrink-0"
                    >
                        <button
                            onClick={() => scrollToSection("hero")}
                            className={`
                              text-xl font-bold text-foreground transition-colors
                              hover:text-primary
                            `}
                        >
                            {portfolioData.personalInfo.name
                                .split(" ")
                                .map((word, index) => (
                                    <span key={index}>
                                        {index === 0 ? word : word.charAt(0)}
                                        {index === 0 && "."}
                                    </span>
                                ))}
                        </button>
                    </motion.div>

                    {/* Desktop Navigation */}
                    <div
                        className={`
                          hidden
                          md:block
                        `}
                    >
                        <div className="ml-10 flex items-baseline space-x-8">
                            {portfolioData.navigation.map((item, index) => (
                                <motion.button
                                    key={item.id}
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 * index }}
                                    onClick={() => handleNavClick(item.href)}
                                    className={cn(
                                        `
                                          relative px-3 py-2 text-sm font-medium transition-all
                                          duration-200
                                        `,
                                        activeSection === item.id
                                            ? "text-primary"
                                            : `
                                              text-foreground
                                              hover:text-primary
                                            `
                                    )}
                                >
                                    {item.label}
                                    {activeSection === item.id && (
                                        <motion.div
                                            layoutId="activeSection"
                                            className={`
                                              absolute right-0 bottom-0 left-0 h-0.5 bg-primary
                                            `}
                                            transition={{
                                                type: "spring",
                                                stiffness: 380,
                                                damping: 30,
                                            }}
                                        />
                                    )}
                                </motion.button>
                            ))}
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={toggleMenu}
                            className="text-foreground"
                        >
                            <AnimatePresence mode="wait">
                                {isMenuOpen ? (
                                    <motion.div
                                        key="close"
                                        initial={{ rotate: -90, opacity: 0 }}
                                        animate={{ rotate: 0, opacity: 1 }}
                                        exit={{ rotate: 90, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <HiX className="h-6 w-6" />
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="menu"
                                        initial={{ rotate: 90, opacity: 0 }}
                                        animate={{ rotate: 0, opacity: 1 }}
                                        exit={{ rotate: -90, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <HiMenu className="h-6 w-6" />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </Button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className={`
                          border-b border-border bg-background/95 backdrop-blur-md
                          md:hidden
                        `}
                    >
                        <div className="space-y-1 px-2 pt-2 pb-3">
                            {portfolioData.navigation.map((item, index) => (
                                <motion.button
                                    key={item.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 * index }}
                                    onClick={() => handleNavClick(item.href)}
                                    className={cn(
                                        `
                                          block w-full px-3 py-2 text-left text-base font-medium
                                          transition-colors duration-200
                                        `,
                                        activeSection === item.id
                                            ? "bg-primary/10 text-primary"
                                            : `
                                              text-foreground
                                              hover:bg-accent hover:text-primary
                                            `
                                    )}
                                >
                                    {item.label}
                                </motion.button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navigation;
