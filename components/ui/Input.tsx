"use client";
import clsx from "clsx";
import { InputHTMLAttributes, forwardRef } from "react";

type InputVariant = 'default' | 'error' | 'success' | 'warning' | 'info';
type InputSize = 'sm' | 'md' | 'lg';


interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  className?: string;
  variant?: InputVariant;
  size?: InputSize;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant = "default", size = "md", ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={clsx(
          "w-full rounded-lg bg-zinc-100 transition focus:outline-none focus:ring-2",
          size === 'sm' ? "px-2 py-1 text-sm" :
          size === 'lg' ? "px-4 py-3 text-lg" :
          "px-3 py-2 text-base",
          variant === 'default' ? "border-zinc-300 focus:ring-zinc-500" :
          variant === 'error' ? "border-red-500 focus:ring-red-500" :
          variant === 'success' ? "border-green-500 focus:ring-green-500" :
          variant === 'warning' ? "border-yellow-500 focus:ring-yellow-500" :
                          "border-blue-500 focus:ring-blue-500",
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = 'Input';