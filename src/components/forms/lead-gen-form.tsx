"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Loader2, Send } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { LeadFormContent } from "@/types/content";
import { cn } from "@/lib/utils";

const formSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email address"),
    company: z.string().min(1, "Company name is required"),
    role: z.string().min(1, "Role is required"),
    challenge: z.string().min(1, "Please select a challenge"),
    whatsapp: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

interface LeadGenFormProps {
    content: LeadFormContent;
    className?: string;
    variant?: "default" | "sticky";
}

export function LeadGenForm({
    content,
    className,
    variant = "default",
}: LeadGenFormProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
        reset,
    } = useForm<FormData>({
        resolver: zodResolver(formSchema),
    });

    const onSubmit = async (data: FormData) => {
        setIsSubmitting(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));
        console.log("Form submitted:", data);
        setIsSubmitting(false);
        setIsSubmitted(true);
        reset();
        setTimeout(() => setIsSubmitted(false), 3000);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className={cn(
                "bg-white rounded-2xl shadow-xl border border-gray-100",
                variant === "sticky" && "lg:sticky lg:top-28",
                className
            )}
        >
            <div className="p-6 md:p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Request Free Consultation
                </h3>
                <p className="text-sm text-gray-500 mb-6">
                    Fill out the form and we&apos;ll get back to you within 24 hours.
                </p>

                {isSubmitted ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-8"
                    >
                        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
                            <svg
                                className="w-8 h-8 text-green-600"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M5 13l4 4L19 7"
                                />
                            </svg>
                        </div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-2">
                            Thank You!
                        </h4>
                        <p className="text-gray-600 text-sm">
                            We&apos;ll be in touch soon.
                        </p>
                    </motion.div>
                ) : (
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                        {/* Name */}
                        <div className="space-y-2">
                            <Label htmlFor="name" className="text-sm font-medium text-gray-700">
                                Name *
                            </Label>
                            <Input
                                id="name"
                                placeholder="John Doe"
                                {...register("name")}
                                className={cn(
                                    "transition-all duration-200 focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500",
                                    errors.name && "border-red-500 focus:ring-red-500/20"
                                )}
                            />
                            {errors.name && (
                                <p className="text-xs text-red-500">{errors.name.message}</p>
                            )}
                        </div>

                        {/* Email */}
                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                                Work Email *
                            </Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="john@company.com"
                                {...register("email")}
                                className={cn(
                                    "transition-all duration-200 focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500",
                                    errors.email && "border-red-500 focus:ring-red-500/20"
                                )}
                            />
                            {errors.email && (
                                <p className="text-xs text-red-500">{errors.email.message}</p>
                            )}
                        </div>

                        {/* Company */}
                        <div className="space-y-2">
                            <Label htmlFor="company" className="text-sm font-medium text-gray-700">
                                Company *
                            </Label>
                            <Input
                                id="company"
                                placeholder="Company Inc."
                                {...register("company")}
                                className={cn(
                                    "transition-all duration-200 focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500",
                                    errors.company && "border-red-500 focus:ring-red-500/20"
                                )}
                            />
                            {errors.company && (
                                <p className="text-xs text-red-500">{errors.company.message}</p>
                            )}
                        </div>

                        {/* Role */}
                        <div className="space-y-2">
                            <Label htmlFor="role" className="text-sm font-medium text-gray-700">
                                Role *
                            </Label>
                            <Input
                                id="role"
                                placeholder="Marketing Director"
                                {...register("role")}
                                className={cn(
                                    "transition-all duration-200 focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500",
                                    errors.role && "border-red-500 focus:ring-red-500/20"
                                )}
                            />
                            {errors.role && (
                                <p className="text-xs text-red-500">{errors.role.message}</p>
                            )}
                        </div>

                        {/* Challenge Dropdown */}
                        <div className="space-y-2">
                            <Label className="text-sm font-medium text-gray-700">
                                Primary Challenge *
                            </Label>
                            <Select onValueChange={(value) => setValue("challenge", value)}>
                                <SelectTrigger
                                    className={cn(
                                        "transition-all duration-200 focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500",
                                        errors.challenge && "border-red-500"
                                    )}
                                >
                                    <SelectValue placeholder="Select your challenge" />
                                </SelectTrigger>
                                <SelectContent>
                                    {content.fields
                                        .find((f) => f.name === "challenge")
                                        ?.options?.map((option) => (
                                            <SelectItem key={option} value={option}>
                                                {option}
                                            </SelectItem>
                                        ))}
                                </SelectContent>
                            </Select>
                            {errors.challenge && (
                                <p className="text-xs text-red-500">{errors.challenge.message}</p>
                            )}
                        </div>

                        {/* WhatsApp */}
                        <div className="space-y-2">
                            <Label htmlFor="whatsapp" className="text-sm font-medium text-gray-700">
                                WhatsApp Number (Optional)
                            </Label>
                            <Input
                                id="whatsapp"
                                placeholder="+1 234 567 8900"
                                {...register("whatsapp")}
                                className="transition-all duration-200 focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500"
                            />
                        </div>

                        {/* Submit Button */}
                        <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-all duration-300 h-12"
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Submitting...
                                </>
                            ) : (
                                <>
                                    {content.submitText}
                                    <Send className="ml-2 h-4 w-4" />
                                </>
                            )}
                        </Button>

                        {/* Microcopy */}
                        <p className="text-xs text-center text-gray-500">{content.microcopy}</p>
                    </form>
                )}
            </div>
        </motion.div>
    );
}
