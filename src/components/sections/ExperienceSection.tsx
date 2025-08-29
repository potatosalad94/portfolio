import React from "react";
import { FaCalendarAlt, FaMapMarkerAlt, FaCheck } from "react-icons/fa";
import { Card } from "../ui/Card";
import { portfolioData } from "../../data/portfolio-data";
import type { Experience } from "../../types";

interface ExperienceCardProps {
    experience: Experience;
    isLast: boolean;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({
    experience,
    isLast,
}) => {
    return (
        <div className={!isLast ? "mb-8" : ""}>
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
                                    <li
                                        key={achievementIndex}
                                        className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
                                    >
                                        <FaCheck className="mt-1 h-3.5 w-3.5 flex-shrink-0 text-primary" />
                                        <span>{achievement}</span>
                                    </li>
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
                                <span
                                    key={techIndex}
                                    className="rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/20"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </Card>
        </div>
    );
};

const ExperienceSection: React.FC = () => {
    const experiences = portfolioData.experiences;

    return (
        <section id="experience" className="bg-background py-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="mb-16 text-center">
                    <h2 className="mb-4 text-3xl font-bold text-foreground">
                        Professional Experience
                    </h2>
                    <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                        Building exceptional products and leading teams across
                        diverse industries
                    </p>
                </div>

                {/* Experience Cards */}
                <div className="mx-auto max-w-4xl">
                    <div className="space-y-6">
                        {experiences.map((experience, index) => (
                            <ExperienceCard
                                key={experience.id}
                                experience={experience}
                                isLast={index === experiences.length - 1}
                            />
                        ))}
                    </div>
                </div>

                {/* Summary Stats */}
                <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="text-center">
                        <div className="text-2xl font-bold text-primary mb-1">
                            5+
                        </div>
                        <p className="text-sm text-muted-foreground">
                            Years Experience
                        </p>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-primary mb-1">
                            {experiences.length}
                        </div>
                        <p className="text-sm text-muted-foreground">
                            Companies
                        </p>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-primary mb-1">
                            50+
                        </div>
                        <p className="text-sm text-muted-foreground">
                            Projects
                        </p>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-primary mb-1">
                            100K+
                        </div>
                        <p className="text-sm text-muted-foreground">
                            Users Reached
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ExperienceSection;
