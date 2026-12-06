import { Eye, EyeOff } from "lucide-react";
import { type InputHTMLAttributes, forwardRef, useState } from "react";

import { cn } from "@/utils";

import { Input } from "./input";

/** A password field with a show/hide eye button at the end. */
export const PasswordInput = forwardRef<HTMLInputElement, Omit<InputHTMLAttributes<HTMLInputElement>, "type">>(({ className, ...props }, ref) => {
    const [visible, setVisible] = useState(false);
    return (
        <div className="relative">
            <Input ref={ref} type={visible ? "text" : "password"} className={cn("pe-10", className)} {...props} />
            <button
                type="button"
                onClick={() => setVisible((v) => !v)}
                className="absolute top-1/2 -translate-y-1/2 end-3 text-text-muted hover:text-text-dark transition-colors"
                tabIndex={-1}
            >
                {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
        </div>
    );
});
PasswordInput.displayName = "PasswordInput";
