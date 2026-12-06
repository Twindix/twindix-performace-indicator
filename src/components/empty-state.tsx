
import { cn } from "@/utils";
import type { EmptyStateProps } from "@/interfaces";

export const EmptyState = ({ icon: Icon, title, description, action, tone = "default" }: EmptyStateProps) => (
    <div className="flex flex-col items-center justify-center py-8 sm:py-12 text-center px-4">
        <div className={cn("flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-full mb-4", tone === "error" ? "bg-error-light" : "bg-muted")}>
            <Icon className={cn("h-6 w-6 sm:h-8 sm:w-8", tone === "error" ? "text-error" : "text-text-muted")} />
        </div>
        <h3 className="text-base sm:text-lg font-semibold text-text-dark mb-1">{title}</h3>
        <p className="text-xs sm:text-sm text-text-secondary max-w-sm">{description}</p>
        {action && <div className="mt-4">{action}</div>}
    </div>
);
