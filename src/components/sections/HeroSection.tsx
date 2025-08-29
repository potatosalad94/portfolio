import React from "react";
import { motion } from "motion/react";
import { FaGithub, FaLinkedin, FaArrowDown } from "react-icons/fa";
import { Button } from "../ui/Button";
import { useSmoothScroll } from "../../lib/hooks";
import { portfolioData } from "../../data/portfolio-data";

const socialIcons = {
    FaGithub,
    FaLinkedin,
};

const HeroSection: React.FC = () => {
    const { scrollToSection } = useSmoothScroll();
    const { personalInfo } = portfolioData;

    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center bg-background"
        >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="space-y-6"
                    >
                        <div className="space-y-2">
                            <p className="text-sm font-medium text-primary tracking-wide uppercase">
                                Frontend Developer
                            </p>
                            <h1 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                                Hi, I'm{" "}
                                <span className="text-primary">
                                    {personalInfo.name.split(" ")[0]}
                                </span>
                            </h1>
                        </div>

                        <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                            I craft exceptional digital experiences using modern
                            technologies. Currently building financial products
                            in Dubai with a focus on performance, accessibility,
                            and user experience.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Button
                                size="lg"
                                onClick={() => scrollToSection("projects")}
                                className="shadow-lg"
                            >
                                View Projects
                            </Button>
                            <Button
                                variant="outline"
                                size="lg"
                                onClick={() => scrollToSection("contact")}
                            >
                                Let's Talk
                            </Button>
                        </div>

                        {/* Social Links */}
                        <div className="flex items-center gap-4 pt-4">
                            <span className="text-sm text-muted-foreground">
                                Connect:
                            </span>
                            {personalInfo.socialLinks.map((social) => {
                                const IconComponent =
                                    socialIcons[
                                        social.icon as keyof typeof socialIcons
                                    ];
                                return (
                                    <a
                                        key={social.platform}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-2 text-muted-foreground hover:text-primary transition-colors"
                                    >
                                        <IconComponent className="h-5 w-5" />
                                    </a>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* Profile Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="flex justify-center lg:justify-end"
                    >
                        <div className="relative">
                            <div className="w-80 h-80 rounded-2xl overflow-hidden shadow-2xl">
                                <img
                                    src={personalInfo.avatar}
                                    alt={personalInfo.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            {/* Subtle accent */}
                            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/10 rounded-2xl -z-10"></div>
                        </div>
                    </motion.div>
                </div>

                {/* Scroll indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
                >
                    <button
                        onClick={() => scrollToSection("tech-stack")}
                        className="p-2 text-muted-foreground hover:text-primary transition-colors"
                        aria-label="Scroll to next section"
                    >
                        <FaArrowDown className="h-4 w-4" />
                    </button>
                </motion.div>
            </div>
        </section>
    );
};

export default HeroSection;
