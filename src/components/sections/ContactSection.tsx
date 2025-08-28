import React, { useState } from "react";
import { motion } from "motion/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    FaEnvelope,
    FaPhone,
    FaMapMarkerAlt,
    FaGithub,
    FaLinkedin,
    FaTwitter,
    FaDribbble,
    FaPaperPlane,
    FaCheckCircle,
} from "react-icons/fa";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { FormField } from "../ui/FormField";
import {
    contactFormSchema,
    type ContactFormSchema,
} from "../../lib/validations";
import { portfolioData } from "../../data/portfolio-data";

const socialIcons = {
    FaGithub,
    FaLinkedin,
    FaTwitter,
    FaDribbble,
};

const ContactSection: React.FC = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const { personalInfo } = portfolioData;

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
        watch,
    } = useForm<ContactFormSchema>({
        resolver: zodResolver(contactFormSchema),
        defaultValues: {
            name: "",
            email: "",
            subject: "",
            message: "",
        },
    });

    const watchedValues = watch();

    const onSubmit = async (data: ContactFormSchema) => {
        setIsSubmitting(true);

        try {
            // Simulate API call
            await new Promise((resolve) => setTimeout(resolve, 2000));

            console.log("Form submitted:", data);
            setIsSubmitted(true);
            reset();

            // Reset success message after 5 seconds
            setTimeout(() => setIsSubmitted(false), 5000);
        } catch (error) {
            console.error("Error submitting form:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const contactInfo = [
        {
            icon: FaEnvelope,
            label: "Email",
            value: personalInfo.email,
            href: `mailto:${personalInfo.email}`,
        },
        {
            icon: FaPhone,
            label: "Phone",
            value: personalInfo.phone,
            href: `tel:${personalInfo.phone}`,
        },
        {
            icon: FaMapMarkerAlt,
            label: "Location",
            value: personalInfo.location,
            href: `https://maps.google.com/?q=${encodeURIComponent(
                personalInfo.location
            )}`,
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut" as const,
            },
        },
    };

    return (
        <section id="contact" className="bg-background py-20">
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
                        Let's Work Together
                    </h2>
                    <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                        Have a project in mind or want to discuss opportunities?
                        I'd love to hear from you.
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className={`
                      grid grid-cols-1 gap-12
                      lg:grid-cols-2
                    `}
                >
                    {/* Contact Information */}
                    <motion.div variants={itemVariants}>
                        <Card variant="outlined" className="h-full">
                            <div className="p-8">
                                <h3 className="mb-6 text-2xl font-bold text-foreground">
                                    Get In Touch
                                </h3>
                                <p className="mb-8 leading-relaxed text-muted-foreground">
                                    I'm always open to discussing new
                                    opportunities, interesting projects, or just
                                    having a conversation about technology and
                                    development.
                                </p>

                                {/* Contact Details */}
                                <div className="mb-8 space-y-6">
                                    {contactInfo.map((contact, index) => (
                                        <motion.a
                                            key={contact.label}
                                            href={contact.href}
                                            target={
                                                contact.label === "Location"
                                                    ? "_blank"
                                                    : undefined
                                            }
                                            rel={
                                                contact.label === "Location"
                                                    ? "noopener noreferrer"
                                                    : undefined
                                            }
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{
                                                duration: 0.5,
                                                delay: index * 0.1 + 0.3,
                                            }}
                                            whileHover={{ x: 5 }}
                                            className={`
                                              group flex items-center gap-4 rounded-lg p-4
                                              transition-all duration-300
                                              hover:bg-muted/50
                                            `}
                                        >
                                            <div
                                                className={`
                                                  rounded-full bg-primary/10 p-3 transition-colors
                                                  duration-300
                                                  group-hover:bg-primary/20
                                                `}
                                            >
                                                <contact.icon className="h-5 w-5 text-primary" />
                                            </div>
                                            <div>
                                                <p className="font-medium text-foreground">
                                                    {contact.label}
                                                </p>
                                                <p className="text-muted-foreground">
                                                    {contact.value}
                                                </p>
                                            </div>
                                        </motion.a>
                                    ))}
                                </div>

                                {/* Social Links */}
                                <div>
                                    <h4 className="mb-4 font-semibold text-foreground">
                                        Follow Me
                                    </h4>
                                    <div className="flex gap-4">
                                        {personalInfo.socialLinks.map(
                                            (social, index) => {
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
                                                        initial={{
                                                            opacity: 0,
                                                            scale: 0.8,
                                                        }}
                                                        whileInView={{
                                                            opacity: 1,
                                                            scale: 1,
                                                        }}
                                                        viewport={{
                                                            once: true,
                                                        }}
                                                        transition={{
                                                            duration: 0.3,
                                                            delay:
                                                                index * 0.1 +
                                                                0.6,
                                                        }}
                                                        whileHover={{
                                                            scale: 1.1,
                                                            y: -2,
                                                        }}
                                                        whileTap={{
                                                            scale: 0.95,
                                                        }}
                                                        className={`
                                                          rounded-full bg-muted p-3
                                                          text-muted-foreground transition-all
                                                          duration-300
                                                          hover:bg-primary/10 hover:text-primary
                                                        `}
                                                    >
                                                        <IconComponent className="h-5 w-5" />
                                                    </motion.a>
                                                );
                                            }
                                        )}
                                    </div>
                                </div>
                            </div>
                        </Card>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div variants={itemVariants}>
                        <Card variant="outlined" className="h-full">
                            <div className="p-8">
                                <h3 className="mb-6 text-2xl font-bold text-foreground">
                                    Send a Message
                                </h3>

                                {/* Success Message */}
                                {isSubmitted && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className={`
                                          mb-6 flex items-center gap-3 rounded-lg border
                                          border-green-500/20 bg-green-500/10 p-4
                                        `}
                                    >
                                        <FaCheckCircle className="h-5 w-5 text-green-600" />
                                        <p className="font-medium text-green-600">
                                            Thank you! Your message has been
                                            sent successfully.
                                        </p>
                                    </motion.div>
                                )}

                                <form
                                    onSubmit={handleSubmit(onSubmit)}
                                    className="space-y-6"
                                >
                                    <div
                                        className={`
                                          grid grid-cols-1 gap-6
                                          md:grid-cols-2
                                        `}
                                    >
                                        <FormField
                                            id="name"
                                            label="Name"
                                            type="text"
                                            placeholder="Your full name"
                                            value={watchedValues.name}
                                            onChange={(value) => {}}
                                            error={errors.name?.message}
                                            required
                                            {...register("name")}
                                        />
                                        <FormField
                                            id="email"
                                            label="Email"
                                            type="email"
                                            placeholder="your.email@example.com"
                                            value={watchedValues.email}
                                            onChange={(value) => {}}
                                            error={errors.email?.message}
                                            required
                                            {...register("email")}
                                        />
                                    </div>

                                    <FormField
                                        id="subject"
                                        label="Subject"
                                        type="text"
                                        placeholder="What would you like to discuss?"
                                        value={watchedValues.subject}
                                        onChange={(value) => {}}
                                        error={errors.subject?.message}
                                        required
                                        {...register("subject")}
                                    />

                                    <FormField
                                        id="message"
                                        label="Message"
                                        type="textarea"
                                        placeholder="Tell me about your project or what you'd like to discuss..."
                                        value={watchedValues.message}
                                        onChange={(value) => {}}
                                        error={errors.message?.message}
                                        required
                                        rows={6}
                                        {...register("message")}
                                    />

                                    <Button
                                        type="submit"
                                        size="lg"
                                        className="w-full"
                                        isLoading={isSubmitting}
                                        leftIcon={
                                            !isSubmitting ? (
                                                <FaPaperPlane className="h-4 w-4" />
                                            ) : undefined
                                        }
                                    >
                                        {isSubmitting
                                            ? "Sending..."
                                            : "Send Message"}
                                    </Button>
                                </form>
                            </div>
                        </Card>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default ContactSection;
