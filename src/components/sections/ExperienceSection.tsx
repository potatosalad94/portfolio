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
            <div className="absolute left-1/2 h-full w-1 -translate-x-1/2 transform bg-border">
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
                className="absolute top-8 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 transform"
            >
                <div
                    className={`
                      h-4 w-4 rounded-full border-4 border-background bg-primary shadow-lg
                    `}
                >
                    <div className="h-full w-full animate-pulse rounded-full bg-primary" />
                </div>
            </motion.div>

            {/* Experience Card */}
            <motion.div
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className={`
                  grid grid-cols-1 gap-8
                  lg:grid-cols-2
                  ${!isLast ? "mb-16" : ""}
                `}
            >
                {/* Content */}
                <div
                    className={`
                      ${isEven ? "lg:order-1" : "lg:order-2"}
                    `}
                >
                    <Card
                        variant="elevated"
                        className={`
                          group h-full transition-all duration-300
                          hover:shadow-xl
                        `}
                    >
                        <div className="p-6">
                            {/* Company Logo and Header */}
                            <div className="mb-4 flex items-start gap-4">
                                {experience.logo && (
                                    <div className="flex-shrink-0">
                                        <img
                                            src={experience.logo}
                                            alt={`${experience.company} logo`}
                                            className="h-12 w-12 rounded-lg object-cover"
                                        />
                                    </div>
                                )}
                                <div className="flex-grow">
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
                            </div>

                            {/* Duration and Location */}
                            <div className="mb-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
                                <div className="flex items-center gap-2">
                                    <FaCalendarAlt className="h-4 w-4" />
                                    <span>
                                        {experience.duration.start} -{" "}
                                        {experience.duration.end}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <FaMapMarkerAlt className="h-4 w-4" />
                                    <span>{experience.location}</span>
                                </div>
                            </div>

                            {/* Description */}
                            <p className="mb-6 leading-relaxed text-muted-foreground">
                                {experience.description}
                            </p>

                            {/* Achievements */}
                            <div className="mb-6">
                                <h4 className="mb-3 text-sm font-semibold text-foreground">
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
                                                className={`
                                                  flex items-start gap-3 text-sm
                                                  text-muted-foreground
                                                `}
                                            >
                                                <FaCheck
                                                    className={`
                                                      mt-0.5 h-4 w-4 flex-shrink-0 text-primary
                                                    `}
                                                />
                                                <span>{achievement}</span>
                                            </motion.li>
                                        )
                                    )}
                                </ul>
                            </div>

                            {/* Technologies */}
                            <div>
                                <h4 className="mb-3 text-sm font-semibold text-foreground">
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
                                                className={`
                                                  rounded-full bg-primary/10 px-3 py-1 text-xs
                                                  font-medium text-primary
                                                `}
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
                    className={`
                      hidden
                      lg:block
                      ${isEven ? "lg:order-2" : "lg:order-1"}
                    `}
                />
            </motion.div>
        </div>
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

                {/* Timeline */}
                <div className="relative mx-auto max-w-6xl">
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
