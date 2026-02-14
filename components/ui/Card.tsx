import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
    children: ReactNode;
    className?: string;
    hover?: boolean;
}

export const Card = ({ children, className, hover = false }: CardProps) => {
    return (
        <div 
            className={cn(
                "bg-white rounded-xl border border-zinc-200 shadow-sm",
                hover && "hover:shadow-md hover:border-zinc-300 transition-all duration-200",
                className
            )}
        >
            {children}
        </div>
    );
};

interface CardHeaderProps {
    children: ReactNode;
    className?: string;
}

export const CardHeader = ({ children, className }: CardHeaderProps) => {
    return (
        <div className={cn("p-6 pb-4", className)}>
            {children}
        </div>
    );
};

interface CardContentProps {
    children: ReactNode;
    className?: string;
}

export const CardContent = ({ children, className }: CardContentProps) => {
    return (
        <div className={cn("p-6 pt-0", className)}>
            {children}
        </div>
    );
};

interface CardFooterProps {
    children: ReactNode;
    className?: string;
}

export const CardFooter = ({ children, className }: CardFooterProps) => {
    return (
        <div className={cn("p-6 pt-0", className)}>
            {children}
        </div>
    );
};
