import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { portfolioData } from "../../data/portfolio-data";
import {
    contactFormSchema,
    type ContactFormSchema,
} from "../../lib/validations";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "../ui/form";

const MinimalContactSection: React.FC = () => {
    const { personalInfo } = portfolioData;
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const form = useForm<ContactFormSchema>({
        resolver: zodResolver(contactFormSchema),
        defaultValues: {
            name: "",
            email: "",
            subject: "",
            message: "",
        },
    });

    const onSubmit = async (data: ContactFormSchema) => {
        setIsSubmitting(true);

        try {
            // Simulate API call
            await new Promise((resolve) => setTimeout(resolve, 2000));

            console.log("Form submitted:", data);
            setIsSubmitted(true);
            form.reset();

            // Reset success message after 5 seconds
            setTimeout(() => setIsSubmitted(false), 5000);
        } catch (error) {
            console.error("Error submitting form:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="section-spacing bg-white">
            <div className="container-minimal">
                {/* Section Title */}
                <div className="text-center mb-16">
                    <h2 className="text-section-title text-black mb-4">
                        Have a project in mind?
                    </h2>
                </div>

                {/* Contact Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <div>
                        <h3 className="text-xl font-semibold text-black mb-8">
                            Get In Touch
                        </h3>

                        <div className="space-y-6 mb-8">
                            <div>
                                <p className="text-sm font-medium text-black mb-1">
                                    Email
                                </p>
                                <a
                                    href={`mailto:${personalInfo.email}`}
                                    className="text-lg text-gray-600 hover:text-black transition-colors"
                                >
                                    {personalInfo.email}
                                </a>
                            </div>

                            <div>
                                <p className="text-sm font-medium text-black mb-1">
                                    Location
                                </p>
                                <p className="text-lg text-gray-600">
                                    {personalInfo.location}
                                </p>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div>
                            <p className="text-sm font-medium text-black mb-4">
                                Follow Me
                            </p>
                            <div className="flex gap-4">
                                {personalInfo.socialLinks.map((social) => (
                                    <a
                                        key={social.platform}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm text-black hover:text-gray-600 transition-colors lowercase border border-gray-300 px-3 py-2"
                                    >
                                        {social.platform}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div>
                        <h3 className="text-xl font-semibold text-black mb-8">
                            Send a Message
                        </h3>

                        {/* Success Message */}
                        {isSubmitted && (
                            <div className="mb-6 p-4 border border-green-500 bg-green-50 text-green-700">
                                Thank you! Your message has been sent
                                successfully.
                            </div>
                        )}

                        <Form {...form}>
                            <form
                                onSubmit={form.handleSubmit(onSubmit)}
                                className="space-y-6"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <FormField
                                        control={form.control}
                                        name="name"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-sm font-medium text-black">
                                                    Name*
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Your full name"
                                                        className="border-gray-300 rounded-none"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="email"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-sm font-medium text-black">
                                                    Email*
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        type="email"
                                                        placeholder="your.email@example.com"
                                                        className="border-gray-300 rounded-none"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                <FormField
                                    control={form.control}
                                    name="subject"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-sm font-medium text-black">
                                                Subject*
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="What would you like to discuss?"
                                                    className="border-gray-300 rounded-none"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="message"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-sm font-medium text-black">
                                                Message*
                                            </FormLabel>
                                            <FormControl>
                                                <Textarea
                                                    placeholder="Tell me about your project or what you'd like to discuss..."
                                                    rows={6}
                                                    className="border-gray-300 rounded-none resize-none"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="btn-minimal w-full"
                                >
                                    {isSubmitting
                                        ? "Sending..."
                                        : "Send Message"}
                                </button>
                            </form>
                        </Form>
                    </div>
                </div>

                {/* Footer Info */}
                <div className="border-t border-gray-200 mt-16 pt-12">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
                        <div className="text-sm text-gray-600">
                            Design & built by {personalInfo.name} ©{" "}
                            {new Date().getFullYear()}
                        </div>
                        <div className="text-sm text-gray-600">
                            {personalInfo.email}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MinimalContactSection;
