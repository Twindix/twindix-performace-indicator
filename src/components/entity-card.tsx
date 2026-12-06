
import { Card, CardContent } from "@/atoms";
import { cn } from "@/utils";
import type { EntityCardProps } from "@/interfaces";

/** A card for one item in a grid (a project, a sprint): header with badge and menu, body, footer actions. */
export const EntityCard = ({ title, badge, leading, menu, children, footer, contentClassName, footerClassName }: EntityCardProps) => (
    <Card className="hover:shadow-md transition-shadow">
        <CardContent className={cn("p-5 space-y-3", contentClassName)}>
            <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                    {leading}
                    <div className="min-w-0 flex-1">
                        <h3 className="text-base font-semibold text-text-dark truncate">{title}</h3>
                        {badge && <div className="mt-1">{badge}</div>}
                    </div>
                </div>
                {menu}
            </div>
            {children}
            {footer && <div className={cn("flex items-center gap-2", footerClassName)}>{footer}</div>}
        </CardContent>
    </Card>
);
