import React from "react";
import { motion } from "framer-motion";
import {
    FaGithub,
    FaLinkedin,
    FaTwitter,
    FaDribbble,
    FaChevronDown,
} from "react-icons/fa";
import { Button } from "../ui/Button";
import { useSmoothScroll } from "../../lib/hooks";
import { portfolioData } from "../../data/portfolio-data";

const socialIcons = {
    FaGithub,
    FaLinkedin,
    FaTwitter,
    FaDribbble,
};

const HeroSection: React.FC = () => {
    const { scrollToSection } = useSmoothScroll();
    const { personalInfo } = portfolioData;

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                delayChildren: 0.3,
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.6,
                ease: "easeOut",
            },
        },
    };

    const avatarVariants = {
        hidden: { scale: 0, opacity: 0 },
        visible: {
            scale: 1,
            opacity: 1,
            transition: {
                duration: 0.8,
                ease: "easeOut",
            },
        },
    };

    const floatingAnimation = {
        y: [-10, 10, -10],
        transition: {
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
        },
    };

    return (
        <section
            id="hero"
            className="min-h-screen flex items-center justify-center relative overflow-hidden"
        >
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10" />

            {/* Animated Background Elements */}
            <motion.div
                animate={{
                    scale: [1, 1.1, 1],
                    rotate: [0, 180, 360],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
            />
            <motion.div
                animate={{
                    scale: [1.1, 1, 1.1],
                    rotate: [360, 180, 0],
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="text-center"
                >
                    {/* Avatar */}
                    <motion.div
                        variants={avatarVariants}
                        className="mb-8 flex justify-center"
                    >
                        <motion.div
                            animate={floatingAnimation}
                            className="relative"
                        >
                            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden ring-4 ring-primary/20 shadow-2xl">
                                <img
                                    src={personalInfo.avatar}
                                    alt={personalInfo.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <motion.div
                                animate={{
                                    scale: [1, 1.2, 1],
                                    opacity: [0.5, 1, 0.5],
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="absolute inset-0 rounded-full ring-4 ring-primary/30"
                            />
                        </motion.div>
                    </motion.div>

                    {/* Name and Title */}
                    <motion.h1
                        variants={itemVariants}
                        className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4"
                    >
                        <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                            {personalInfo.name}
                        </span>
                    </motion.h1>

                    <motion.h2
                        variants={itemVariants}
                        className="text-xl md:text-2xl lg:text-3xl text-muted-foreground mb-6"
                    >
                        {personalInfo.title}
                    </motion.h2>

                    {/* Tagline */}
                    <motion.p
                        variants={itemVariants}
                        className="text-lg md:text-xl text-foreground/80 mb-8 max-w-2xl mx-auto"
                    >
                        {personalInfo.tagline}
                    </motion.p>

                    {/* Bio */}
                    <motion.p
                        variants={itemVariants}
                        className="text-base md:text-lg text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed"
                    >
                        {personalInfo.bio}
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        variants={itemVariants}
                        className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
                    >
                        <Button
                            size="lg"
                            onClick={() => scrollToSection("projects")}
                            className="group"
                        >
                            View My Work
                            <motion.span
                                className="ml-2"
                                animate={{ x: [0, 5, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                →
                            </motion.span>
                        </Button>
                        <Button
                            variant="outline"
                            size="lg"
                            onClick={() => scrollToSection("contact")}
                        >
                            Get In Touch
                        </Button>
                    </motion.div>

                    {/* Social Links */}
                    <motion.div
                        variants={itemVariants}
                        className="flex justify-center space-x-6 mb-16"
                    >
                        {personalInfo.socialLinks.map((social, index) => {
                            const IconComponent =
                                socialIcons[
                                    social.icon as keyof typeof socialIcons
                                ];
                            return (
                                <motion.a
                                    key={social.platform}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ scale: 1.2, y: -2 }}
                                    whileTap={{ scale: 0.9 }}
                                    className="p-3 text-muted-foreground hover:text-primary transition-colors duration-200 hover:bg-primary/10 rounded-full"
                                >
                                    <IconComponent className="w-6 h-6" />
                                </motion.a>
                            );
                        })}
                    </motion.div>

                    {/* Scroll Indicator */}
                    <motion.div
                        variants={itemVariants}
                        className="flex flex-col items-center"
                    >
                        <p className="text-sm text-muted-foreground mb-4">
                            Scroll to explore
                        </p>
                        <motion.button
                            onClick={() => scrollToSection("tech-stack")}
                            animate={{ y: [0, 8, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="p-2 text-primary hover:text-primary/80 transition-colors"
                        >
                            <FaChevronDown className="w-6 h-6" />
                        </motion.button>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default HeroSection;
