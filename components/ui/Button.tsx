'use client';
import clsx from "clsx";
import { ButtonHTMLAttributes, forwardRef } from "react";

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'success' | 'warning' | 'info';
type ButtonSize = 'sm' | 'md' | 'lg';


interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children?: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className, leftIcon, rightIcon, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={clsx(
          "px-4 py-2 rounded-lg transition font-medium",
          "flex items-center gap-2",
          size === 'sm' ? "text-sm px-2 py-1" :
          size === 'lg' ? "text-lg px-6 py-3" :
          "text-base px-4 py-2",
          variant === 'primary' ? "bg-blue-300 text-black hover:bg-blue-200" :
          variant === 'secondary' ? "bg-zinc-200 text-black hover:bg-zinc-100" :
          variant === 'danger' ? "bg-red-400 text-black hover:bg-red-300" :
          variant === 'success' ? "bg-green-600 text-black hover:bg-green-500" :
          variant === 'warning' ? "bg-yellow-600 text-black hover:bg-yellow-500" :
          className
        )}
        {...props}
      >
        {leftIcon}
        {children}
        {rightIcon}
      </button>
    );
  }
);

Button.displayName = 'Button';
