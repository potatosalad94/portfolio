import React from "react";
import { motion } from "framer-motion";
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
    const isEven = index % 2 === 0;

    const cardVariants = {
        hidden: {
            opacity: 0,
            x: isEven ? -50 : 50,
            y: 20,
        },
        visible: {
            opacity: 1,
            x: 0,
            y: 0,
            transition: {
                duration: 0.6,
                delay: index * 0.2,
                ease: "easeOut",
            },
        },
    };

    const timelineVariants = {
        hidden: { height: 0 },
        visible: {
            height: "100%",
            transition: {
                duration: 0.8,
                delay: index * 0.2 + 0.3,
            },
        },
    };

    return (
        <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-border h-full">
                <motion.div
                    variants={timelineVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="w-full bg-gradient-to-b from-primary to-secondary"
                />
            </div>

            {/* Timeline dot */}
            <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 + 0.5 }}
                className="absolute left-1/2 top-8 transform -translate-x-1/2 -translate-y-1/2 z-10"
            >
                <div className="w-4 h-4 bg-primary rounded-full border-4 border-background shadow-lg">
                    <div className="w-full h-full bg-primary rounded-full animate-pulse" />
                </div>
            </motion.div>

            {/* Experience Card */}
            <motion.div
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 ${
                    !isLast ? "mb-16" : ""
                }`}
            >
                {/* Content */}
                <div className={`${isEven ? "lg:order-1" : "lg:order-2"}`}>
                    <Card
                        variant="elevated"
                        className="h-full group hover:shadow-xl transition-all duration-300"
                    >
                        <div className="p-6">
                            {/* Company Logo and Header */}
                            <div className="flex items-start gap-4 mb-4">
                                {experience.logo && (
                                    <div className="flex-shrink-0">
                                        <img
                                            src={experience.logo}
                                            alt={`${experience.company} logo`}
                                            className="w-12 h-12 rounded-lg object-cover"
                                        />
                                    </div>
                                )}
                                <div className="flex-grow">
                                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                                        {experience.position}
                                    </h3>
                                    <p className="text-lg font-semibold text-primary">
                                        {experience.company}
                                    </p>
                                </div>
                            </div>

                            {/* Duration and Location */}
                            <div className="flex flex-wrap gap-4 mb-4 text-sm text-muted-foreground">
                                <div className="flex items-center gap-2">
                                    <FaCalendarAlt className="w-4 h-4" />
                                    <span>
                                        {experience.duration.start} -{" "}
                                        {experience.duration.end}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <FaMapMarkerAlt className="w-4 h-4" />
                                    <span>{experience.location}</span>
                                </div>
                            </div>

                            {/* Description */}
                            <p className="text-muted-foreground mb-6 leading-relaxed">
                                {experience.description}
                            </p>

                            {/* Achievements */}
                            <div className="mb-6">
                                <h4 className="text-sm font-semibold text-foreground mb-3">
                                    Key Achievements:
                                </h4>
                                <ul className="space-y-2">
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
                                                        index * 0.2 +
                                                        achievementIndex * 0.1 +
                                                        0.8,
                                                }}
                                                className="flex items-start gap-3 text-sm text-muted-foreground"
                                            >
                                                <FaCheck className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                                                <span>{achievement}</span>
                                            </motion.li>
                                        )
                                    )}
                                </ul>
                            </div>

                            {/* Technologies */}
                            <div>
                                <h4 className="text-sm font-semibold text-foreground mb-3">
                                    Technologies Used:
                                </h4>
                                <div className="flex flex-wrap gap-2">
                                    {experience.technologies.map(
                                        (tech, techIndex) => (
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
                                                        index * 0.2 +
                                                        techIndex * 0.05 +
                                                        1,
                                                }}
                                                className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full"
                                            >
                                                {tech}
                                            </motion.span>
                                        )
                                    )}
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Spacer for timeline alignment */}
                <div
                    className={`hidden lg:block ${
                        isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                />
            </motion.div>
        </div>
    );
};

const ExperienceSection: React.FC = () => {
    const experiences = portfolioData.experiences;

    return (
        <section id="experience" className="py-20 bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                        Professional Experience
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        My journey through different roles and companies,
                        building expertise and delivering results
                    </p>
                </motion.div>

                {/* Timeline */}
                <div className="relative max-w-6xl mx-auto">
                    {experiences.map((experience, index) => (
                        <ExperienceCard
                            key={experience.id}
                            experience={experience}
                            index={index}
                            isLast={index === experiences.length - 1}
                        />
                    ))}
                </div>

                {/* Summary Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    <Card variant="outlined" className="text-center">
                        <div className="p-6">
                            <motion.div
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.7 }}
                                className="text-3xl font-bold text-primary mb-2"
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
                                className="text-3xl font-bold text-primary mb-2"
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
                                className="text-3xl font-bold text-primary mb-2"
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
                                className="text-3xl font-bold text-primary mb-2"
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
