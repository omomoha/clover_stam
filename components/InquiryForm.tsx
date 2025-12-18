"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Mail,
  Building2,
  Phone,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import Input from "./ui/Input";
import Textarea from "./ui/Textarea";
import Select from "./ui/Select";
import Button from "./ui/Button";
import RadioGroup from "./ui/RadioGroup";

import {
  inquirySchema,
  InquiryFormData,
  projectTypeOptions,
  budgetOptions,
  timelineOptions,
  contactMethodOptions,
} from "@/lib/validations";

type FormStatus = "idle" | "loading" | "success" | "error";

export default function InquiryForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<InquiryFormData>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      fullName: "",
      email: "",
      company: "",
      phone: "",
      projectType: undefined,
      description: "",
      features: "",
      references: "",
      budget: undefined,
      timeline: undefined,
      contactMethod: "email",
    },
  });

  const onSubmit = async (data: InquiryFormData) => {
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to send message");
      }

      setStatus("success");
      reset();
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong"
      );
    }
  };

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-strong rounded-3xl p-8 sm:p-12 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        >
          <CheckCircle2 className="w-20 h-20 text-emerald-400 mx-auto mb-6" />
        </motion.div>
        <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
          Message Sent Successfully!
        </h3>
        <p className="text-gray-400 mb-8 max-w-md mx-auto">
          Thank you for reaching out. I'll review your project details and get
          back to you within 24 hours.
        </p>
        <Button
          variant="secondary"
          onClick={() => setStatus("idle")}
        >
          Submit Another Inquiry
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit(onSubmit)}
      className="glass-strong rounded-3xl p-6 sm:p-8 lg:p-12 space-y-8"
    >
      {/* Section: Contact Information */}
      <div className="space-y-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center">
            <User className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Contact Information</h3>
            <p className="text-sm text-gray-500">How can we reach you?</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Full Name"
            placeholder="John Doe"
            icon={<User className="w-5 h-5" />}
            error={errors.fullName?.message}
            required
            {...register("fullName")}
          />
          <Input
            label="Email Address"
            type="email"
            placeholder="john@example.com"
            icon={<Mail className="w-5 h-5" />}
            error={errors.email?.message}
            required
            {...register("email")}
          />
          <Input
            label="Company / Organization"
            placeholder="Acme Inc. (Optional)"
            icon={<Building2 className="w-5 h-5" />}
            error={errors.company?.message}
            {...register("company")}
          />
          <Input
            label="Phone Number"
            type="tel"
            placeholder="+1 (555) 000-0000 (Optional)"
            icon={<Phone className="w-5 h-5" />}
            error={errors.phone?.message}
            {...register("phone")}
          />
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-white/5" />

      {/* Section: Project Details */}
      <div className="space-y-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
            <Send className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Project Details</h3>
            <p className="text-sm text-gray-500">Tell us about your project</p>
          </div>
        </div>

        <Controller
          name="projectType"
          control={control}
          render={({ field }) => (
            <RadioGroup
              label="What type of project do you need?"
              name="projectType"
              options={projectTypeOptions}
              value={field.value}
              onChange={field.onChange}
              error={errors.projectType?.message}
              required
            />
          )}
        />

        <Textarea
          label="Project Description"
          placeholder="Describe your project idea, goals, and any specific requirements you have in mind..."
          error={errors.description?.message}
          required
          {...register("description")}
        />

        <Textarea
          label="Key Features Needed"
          placeholder="E.g., User authentication, Payment integration, Real-time notifications, Admin dashboard... (Optional)"
          error={errors.features?.message}
          {...register("features")}
        />

        <Input
          label="Reference Links / Inspiration"
          placeholder="https://example.com, https://inspiration.com (Optional)"
          error={errors.references?.message}
          {...register("references")}
        />
      </div>

      {/* Divider */}
      <div className="border-t border-white/5" />

      {/* Section: Budget & Timeline */}
      <div className="space-y-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500/20 to-orange-500/20 flex items-center justify-center">
            <span className="text-pink-400 font-bold">$</span>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Budget & Timeline</h3>
            <p className="text-sm text-gray-500">Help us understand your constraints</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Select
            label="Budget Range"
            placeholder="Select budget"
            options={budgetOptions}
            error={errors.budget?.message}
            required
            {...register("budget")}
          />
          <Select
            label="Expected Timeline"
            placeholder="Select timeline"
            options={timelineOptions}
            error={errors.timeline?.message}
            required
            {...register("timeline")}
          />
          <Select
            label="Preferred Contact Method"
            placeholder="Select method"
            options={contactMethodOptions}
            error={errors.contactMethod?.message}
            required
            {...register("contactMethod")}
          />
        </div>
      </div>

      {/* Error Message */}
      <AnimatePresence>
        {status === "error" && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20"
          >
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
            <p className="text-sm text-red-400">{errorMessage}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Submit Button */}
      <div className="pt-4">
        <Button
          type="submit"
          size="lg"
          isLoading={status === "loading"}
          className="w-full sm:w-auto"
        >
          <span className="flex items-center gap-2">
            <Send className="w-5 h-5" />
            Send Inquiry
          </span>
        </Button>
        <p className="text-xs text-gray-500 mt-4">
          By submitting this form, you agree to be contacted regarding your project inquiry.
        </p>
      </div>
    </motion.form>
  );
}
