import { ReactNode } from "react";

interface BadgeProps {
    children: ReactNode;
    variant?: "default" | "secondary" | "success" | "warning" | "danger";
    size?: "sm" | "md" | "lg";
}

export const Badge = ({ 
    children, 
    variant = "default", 
    size = "md" 
}: BadgeProps) => {
    const baseClasses = "inline-flex items-center justify-center rounded-full font-medium";
    
    const variantClasses = {
        default: "bg-zinc-100 text-zinc-800 border border-zinc-300",
        secondary: "bg-zinc-200 text-zinc-700",
        success: "bg-green-100 text-green-800 border border-green-300",
        warning: "bg-yellow-100 text-yellow-800 border border-yellow-300",
        danger: "bg-red-100 text-red-800 border border-red-300"
    };
    
    const sizeClasses = {
        sm: "px-2 py-1 text-xs",
        md: "px-3 py-1 text-sm",
        lg: "px-4 py-2 text-base"
    };
    
    return (
        <span className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]}`}>
            {children}
        </span>
    );
};
