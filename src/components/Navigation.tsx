import React, { useState, useEffect } from "react";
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
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-200",
                isScrolled
                    ? "bg-background/95 backdrop-blur-sm border-b border-border/50 shadow-sm"
                    : "bg-transparent"
            )}
        >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    {/* Logo */}
                    <button
                        onClick={() => scrollToSection("hero")}
                        className="text-xl font-semibold text-foreground hover:text-primary transition-colors"
                    >
                        R.A
                    </button>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        {portfolioData.navigation.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => handleNavClick(item.href)}
                                className={cn(
                                    "relative text-sm font-medium transition-colors py-2",
                                    activeSection === item.id
                                        ? "text-primary"
                                        : "text-muted-foreground hover:text-foreground"
                                )}
                            >
                                {item.label}
                                {activeSection === item.id && (
                                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Mobile menu button */}
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={toggleMenu}
                        className="md:hidden"
                    >
                        {isMenuOpen ? (
                            <HiX className="h-5 w-5" />
                        ) : (
                            <HiMenu className="h-5 w-5" />
                        )}
                    </Button>
                </div>
            </div>

            {/* Mobile Navigation Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-background/95 backdrop-blur-sm border-b border-border/50">
                    <div className="px-4 py-2 space-y-1">
                        {portfolioData.navigation.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => handleNavClick(item.href)}
                                className={cn(
                                    "block w-full text-left px-3 py-2 text-sm font-medium transition-colors rounded-md",
                                    activeSection === item.id
                                        ? "text-primary bg-primary/10"
                                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                                )}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navigation;
