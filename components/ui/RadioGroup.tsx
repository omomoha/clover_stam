"use client";

import { forwardRef } from "react";
import { motion } from "framer-motion";
import { Globe, Smartphone, Layers, Sparkles, LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Globe,
  Smartphone,
  Layers,
  Sparkles,
};

interface RadioOption {
  value: string;
  label: string;
  icon?: string;
}

interface RadioGroupProps {
  label: string;
  name: string;
  options: readonly RadioOption[];
  value?: string;
  onChange?: (value: string) => void;
  error?: string;
  required?: boolean;
}

const RadioGroup = forwardRef<HTMLDivElement, RadioGroupProps>(
  ({ label, name, options, value, onChange, error, required }, ref) => {
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-3"
      >
        <label className="block text-sm font-medium text-gray-300">
          {label}
          {required && <span className="text-pink-400 ml-1">*</span>}
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {options.map((option) => {
            const Icon = option.icon ? iconMap[option.icon] : null;
            const isSelected = value === option.value;

            return (
              <motion.label
                key={option.value}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`
                  relative flex flex-col items-center gap-2 p-4 rounded-xl cursor-pointer
                  transition-all duration-300
                  ${
                    isSelected
                      ? "glass-strong border-cyan-400/50 shadow-lg shadow-cyan-500/10"
                      : "glass border-transparent hover:bg-white/5"
                  }
                `}
              >
                <input
                  type="radio"
                  name={name}
                  value={option.value}
                  checked={isSelected}
                  onChange={(e) => onChange?.(e.target.value)}
                  className="sr-only"
                />
                {Icon && (
                  <Icon
                    className={`w-6 h-6 ${
                      isSelected ? "text-cyan-400" : "text-gray-500"
                    }`}
                  />
                )}
                <span
                  className={`text-sm font-medium text-center ${
                    isSelected ? "text-white" : "text-gray-400"
                  }`}
                >
                  {option.label}
                </span>
                {isSelected && (
                  <motion.div
                    layoutId={`${name}-indicator`}
                    className="absolute inset-0 border-2 border-cyan-400/30 rounded-xl"
                    initial={false}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </motion.label>
            );
          })}
        </div>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm text-red-400"
          >
            {error}
          </motion.p>
        )}
      </motion.div>
    );
  }
);

RadioGroup.displayName = "RadioGroup";

export default RadioGroup;
