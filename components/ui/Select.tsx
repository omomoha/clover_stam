"use client";

import { forwardRef, SelectHTMLAttributes } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children'> {
  label: string;
  error?: string;
  options: readonly SelectOption[];
  placeholder?: string;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, placeholder = "Select an option", className = "", ...props }, ref) => {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <label className="block text-sm font-medium text-gray-300">
          {label}
          {props.required && <span className="text-pink-400 ml-1">*</span>}
        </label>
        <div className="relative">
          <select
            ref={ref}
            className={`
              w-full px-4 py-3.5 rounded-xl glass-input text-white appearance-none cursor-pointer
              ${error ? "border-red-400/50 focus:border-red-400" : ""}
              ${className}
            `}
            {...props}
          >
            <option value="" className="bg-slate-900 text-gray-500">
              {placeholder}
            </option>
            {options.map((option) => (
              <option key={option.value} value={option.value} className="bg-slate-900">
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 pointer-events-none" />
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

Select.displayName = "Select";

export default Select;
