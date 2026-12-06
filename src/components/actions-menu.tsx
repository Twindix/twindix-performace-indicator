import { MoreHorizontal } from "lucide-react";
import { Fragment } from "react";

import { Button } from "@/atoms";
import { t } from "@/hooks";
import { cn } from "@/utils";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from "./dropdown-menu";
import type { ActionsMenuProps } from "@/interfaces";

/** The "⋯" row menu used on cards and list rows. Renders nothing when every item is hidden. */
export const ActionsMenu = ({ items, contentClassName }: ActionsMenuProps) => {
    const visible = items.filter((i) => !i.hidden);
    if (visible.length === 0) return null;

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="subtle" size="icon-sm" className="shrink-0" aria-label={t("Actions")}>
                    <MoreHorizontal className="h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className={contentClassName}>
                {visible.map((item, idx) => {
                    const Icon = item.icon;
                    const inner = <>{Icon && <Icon className={cn("h-4 w-4", item.iconClassName)} />}{t(item.label)}</>;
                    return (
                        <Fragment key={item.label}>
                            {item.separatorBefore && idx > 0 && <DropdownMenuSeparator />}
                            {item.submenu ? (
                                <DropdownMenuSub>
                                    <DropdownMenuSubTrigger className="gap-2">{inner}</DropdownMenuSubTrigger>
                                    <DropdownMenuSubContent>
                                        {item.submenu.label && <DropdownMenuLabel>{t(item.submenu.label)}</DropdownMenuLabel>}
                                        {item.submenu.items.map((sub) => (
                                            <DropdownMenuItem key={sub.key} disabled={sub.disabled} onClick={sub.onSelect} className="gap-2">
                                                {sub.content}
                                            </DropdownMenuItem>
                                        ))}
                                    </DropdownMenuSubContent>
                                </DropdownMenuSub>
                            ) : (
                                <DropdownMenuItem
                                    onClick={item.onSelect}
                                    disabled={item.disabled}
                                    className={cn("gap-2", item.danger && "text-error focus:text-error")}
                                >
                                    {inner}
                                </DropdownMenuItem>
                            )}
                        </Fragment>
                    );
                })}
            </DropdownMenuContent>
        </DropdownMenu>
    );
};
