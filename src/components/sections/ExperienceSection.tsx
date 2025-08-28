import React from "react";
import { motion } from "motion/react";
import { FaCalendarAlt, FaMapMarkerAlt, FaCheck } from "react-icons/fa";
import { Card } from "../ui/Card";
import { portfolioData } from "../../data/portfolio-data";
import type { Experience } from "../../types";

interface ExperienceCardProps {
    experience: Experience;
    index: number;
    isLast: boolean;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({
    experience,
    index,
    isLast,
}) => {
    const cardVariants = {
        hidden: {
            opacity: 0,
            y: 30,
            scale: 0.95,
        },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.6,
                delay: index * 0.15,
                ease: "easeOut" as const,
            },
        },
    };

    return (
        <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className={`
              ${!isLast ? "mb-8" : ""}
            `}
        >
            <Card variant="elevated" className="h-full">
                <div className="p-6">
                    {/* Header with better spacing */}
                    <div className="mb-6">
                        <div className="mb-2 flex items-start justify-between gap-4">
                            <div className="flex-1">
                                <h3
                                    className={`
                                      text-xl font-bold text-foreground transition-colors
                                      duration-300
                                      group-hover:text-primary
                                    `}
                                >
                                    {experience.position}
                                </h3>
                                <p className="text-lg font-semibold text-primary">
                                    {experience.company}
                                </p>
                            </div>
                            {experience.logo && (
                                <div
                                    className={`
                                      hidden flex-shrink-0
                                      sm:block
                                    `}
                                >
                                    <img
                                        src={experience.logo}
                                        alt={`${experience.company} logo`}
                                        className="h-12 w-12 rounded-lg object-cover shadow-sm"
                                    />
                                </div>
                            )}
                        </div>

                        {/* Duration and Location */}
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                                <FaCalendarAlt className="h-3.5 w-3.5" />
                                <span className="font-medium">
                                    {experience.duration.start} -{" "}
                                    {experience.duration.end}
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <FaMapMarkerAlt className="h-3.5 w-3.5" />
                                <span>{experience.location}</span>
                            </div>
                        </div>
                    </div>

                    {/* Description */}
                    <p className="mb-6 leading-relaxed text-muted-foreground">
                        {experience.description}
                    </p>

                    {/* Achievements with improved styling */}
                    <div className="mb-6">
                        <h4
                            className={`
                              mb-3 text-sm font-semibold tracking-wide text-foreground uppercase
                            `}
                        >
                            Key Achievements
                        </h4>
                        <ul className="space-y-3">
                            {experience.achievements.map(
                                (achievement, achievementIndex) => (
                                    <motion.li
                                        key={achievementIndex}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{
                                            opacity: 1,
                                            x: 0,
                                        }}
                                        viewport={{ once: true }}
                                        transition={{
                                            duration: 0.4,
                                            delay:
                                                index * 0.15 +
                                                achievementIndex * 0.08 +
                                                0.5,
                                        }}
                                        className={`
                                          flex items-start gap-3 text-sm leading-relaxed
                                          text-muted-foreground
                                        `}
                                    >
                                        <FaCheck
                                            className={`mt-1 h-3.5 w-3.5 flex-shrink-0 text-primary`}
                                        />
                                        <span>{achievement}</span>
                                    </motion.li>
                                )
                            )}
                        </ul>
                    </div>

                    {/* Technologies */}
                    <div>
                        <h4
                            className={`
                              mb-3 text-sm font-semibold tracking-wide text-foreground uppercase
                            `}
                        >
                            Technologies
                        </h4>
                        <div className="flex flex-wrap gap-2">
                            {experience.technologies.map((tech, techIndex) => (
                                <motion.span
                                    key={techIndex}
                                    initial={{
                                        opacity: 0,
                                        scale: 0.8,
                                    }}
                                    whileInView={{
                                        opacity: 1,
                                        scale: 1,
                                    }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.3,
                                        delay:
                                            index * 0.15 +
                                            techIndex * 0.03 +
                                            0.7,
                                    }}
                                    className={`
                                      rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-medium
                                      text-primary transition-colors
                                      hover:bg-primary/20
                                    `}
                                >
                                    {tech}
                                </motion.span>
                            ))}
                        </div>
                    </div>
                </div>
            </Card>
        </motion.div>
    );
};

const ExperienceSection: React.FC = () => {
    const experiences = portfolioData.experiences;

    return (
        <section id="experience" className="bg-background py-20">
            <div
                className={`
                  mx-auto max-w-7xl px-4
                  sm:px-6
                  lg:px-8
                `}
            >
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 text-center"
                >
                    <h2
                        className={`
                          mb-4 text-3xl font-bold text-foreground
                          md:text-4xl
                        `}
                    >
                        Professional Experience
                    </h2>
                    <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                        My journey through different roles and companies,
                        building expertise and delivering results
                    </p>
                </motion.div>

                {/* Experience Cards */}
                <div className="mx-auto max-w-4xl">
                    <div className="space-y-6">
                        {experiences.map((experience, index) => (
                            <ExperienceCard
                                key={experience.id}
                                experience={experience}
                                index={index}
                                isLast={index === experiences.length - 1}
                            />
                        ))}
                    </div>
                </div>

                {/* Summary Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className={`
                      mt-20 grid grid-cols-1 gap-6
                      md:grid-cols-2
                      lg:grid-cols-4
                    `}
                >
                    <Card variant="outlined" className="text-center">
                        <div className="p-6">
                            <motion.div
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.7 }}
                                className="mb-2 text-3xl font-bold text-primary"
                            >
                                5+
                            </motion.div>
                            <p className="text-muted-foreground">
                                Years Experience
                            </p>
                        </div>
                    </Card>

                    <Card variant="outlined" className="text-center">
                        <div className="p-6">
                            <motion.div
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.8 }}
                                className="mb-2 text-3xl font-bold text-primary"
                            >
                                {experiences.length}
                            </motion.div>
                            <p className="text-muted-foreground">Companies</p>
                        </div>
                    </Card>

                    <Card variant="outlined" className="text-center">
                        <div className="p-6">
                            <motion.div
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.9 }}
                                className="mb-2 text-3xl font-bold text-primary"
                            >
                                50+
                            </motion.div>
                            <p className="text-muted-foreground">
                                Projects Delivered
                            </p>
                        </div>
                    </Card>

                    <Card variant="outlined" className="text-center">
                        <div className="p-6">
                            <motion.div
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 1.0 }}
                                className="mb-2 text-3xl font-bold text-primary"
                            >
                                100K+
                            </motion.div>
                            <p className="text-muted-foreground">
                                Users Impacted
                            </p>
                        </div>
                    </Card>
                </motion.div>
            </div>
        </section>
    );
};

export default ExperienceSection;
