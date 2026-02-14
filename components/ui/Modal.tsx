import { useEffect } from "react";
import { createPortal } from "react-dom";
import { ReactNode } from "react";

interface ModalProps {
    children: ReactNode;
    isOpen: boolean;
    onClose: () => void;
}

export default function Modal({ children, isOpen, onClose }: ModalProps) {
    
    // ESC key close
    useEffect(() => {

        if (!isOpen) return;

        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };

        document.addEventListener("keydown", handleEsc);

        return () => {
            document.removeEventListener("keydown", handleEsc);
          }; 

    }, [isOpen, onClose]);

    // Lock scroll
    useEffect(() => {

        if (isOpen) {
            document.body.style.overflow = "hidden";
        }

        return () => {
            document.body.style.overflow = "";
        }
    }, [isOpen]);

    if (!isOpen) return null;


    return createPortal(
        <div className="flex fixed inset-0 justify-center items-center z-100 bg-zinc-900/50" onClick={onClose}>
          <div
            className="relative w-full min-w-3/4 max-w-fit rounded-xl bg-white p-6 shadow-xl"
            onClick={(e: React.MouseEvent) => e.stopPropagation()}
          >
            {children}
          </div>
        </div>,
        document.body
      );
}