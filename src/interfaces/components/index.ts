import type { UserBrief } from "@/interfaces/common";
import type { SprintProgressInterface } from "@/interfaces/dashboard";
import type { VariantProps } from "class-variance-authority";
import type { badgeVariants } from "@/atoms/badge";
import type { buttonVariants } from "@/atoms/button";
import type { ERROR_SCREEN_TONES } from "@/constants/components/error-screen";
import type { useInlineEdit } from "@/hooks";
import type { StatusBadgeConfig } from "../constants";
import type { ButtonHTMLAttributes, CSSProperties, HTMLAttributes, InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";
import type { LucideIcon } from "lucide-react";
import type { LogoSizeEnum } from "@/enums";
import type { Pagination } from "@/interfaces";

/* from atoms/calendar.tsx */
export interface CalendarProps {
    /** Selected day as YYYY-MM-DD. */
    selected?: string;
    onPick: (iso: string) => void;
    isDisabled?: (iso: string) => boolean;
    /** Month to show first, as YYYY-MM-DD (defaults to `selected`, then today). */
    initialMonth?: string;
}

/* from atoms/calendar.tsx */
export interface PickerTriggerProps {
    id?: string;
    disabled?: boolean;
    onClick: () => void;
    /** Formatted value; the placeholder shows when empty. */
    display: string;
    placeholder: string;
}

/* from atoms/card.tsx */
export interface CardProps extends HTMLAttributes<HTMLDivElement> {
    /** "panel" is the large centred card used by the login and full-page error screens. */
    variant?: "default" | "panel";
}

/* from atoms/card.tsx */
export interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
    /** Icon shown before the title in the primary colour. */
    icon?: LucideIcon;
    iconClassName?: string;
}

/* from atoms/date-picker.tsx */
export interface DatePickerProps {
    /** YYYY-MM-DD, or "" for none. */
    value: string;
    onChange: (value: string) => void;
    min?: string;
    max?: string;
    placeholder?: string;
    className?: string;
    disabled?: boolean;
    id?: string;
}

/* from atoms/date-range.tsx */
export interface DateRangeProps {
    start?: string | null;
    end?: string | null;
    className?: string;
    iconClassName?: string;
}

/* from atoms/date-time-picker.tsx */
export interface DateTimePickerProps {
    /** YYYY-MM-DDTHH:mm, or "" for none. */
    value: string;
    onChange: (value: string) => void;
    min?: string;
    placeholder?: string;
    className?: string;
    disabled?: boolean;
    id?: string;
}

/* from atoms/info-item.tsx */
export interface InfoItemProps {
    icon: LucideIcon;
    /** Small caption above the value; omit for a single inline line (icon + value). */
    label?: string;
    children: ReactNode;
    className?: string;
}

/* from atoms/input.tsx */
export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    /** Icon inside the field at the start (e.g. a search magnifier). */
    startIcon?: LucideIcon;
    /** Classes for the wrapper when `startIcon` is set (width, flex…). */
    wrapperClassName?: string;
}

/* from atoms/logo.tsx */
export interface LogoProps {
    size?: LogoSizeEnum;
    /** "wordmark": letter tile + "Twindix" (error screens). "mark": app icon tile, optionally with the two-line name (sidebar, menus, login). */
    variant?: "wordmark" | "mark";
    /** For "mark": show "Twindix / Performance Indicator" next to the tile. */
    showText?: boolean;
    className?: string;
}

/* from atoms/switch.tsx */
export interface SwitchProps {
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
    /** Small icon drawn inside the knob. */
    thumbIcon?: ReactNode;
    disabled?: boolean;
    "aria-label"?: string;
}

/* from atoms/textarea.tsx */
export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {}

/* from components/actions-menu.tsx */
export interface ActionsMenuItem {
    /** Translation key. */
    label: string;
    icon?: LucideIcon;
    iconClassName?: string;
    onSelect?: () => void;
    /** Red, for delete. */
    danger?: boolean;
    disabled?: boolean;
    /** Leave the item out (e.g. no permission). */
    hidden?: boolean;
    /** Draw a separator above this item. */
    separatorBefore?: boolean;
    /** Opens a sub-menu instead of acting. */
    submenu?: { label?: string; items: { key: string; content: ReactNode; onSelect: () => void; disabled?: boolean }[] };
}

/* from components/actions-menu.tsx */
export interface ActionsMenuProps {
    items: ActionsMenuItem[];
    contentClassName?: string;
}

/* from components/alert.tsx */
export interface AlertProps {
    children: ReactNode;
    tone?: "error";
    className?: string;
}

/* from components/avatar.tsx */
export interface UserAvatarProps {
    initials?: string | null;
    /** Shown next to the avatar when set. */
    name?: string | null;
    /** Avatar box size classes (default h-7 w-7). */
    className?: string;
    fallbackClassName?: string;
    nameClassName?: string;
}

/* from components/avatar.tsx */
export interface UserAvatarGroupProps {
    users: UserBrief[];
    /** Avatars shown before "+N" (default 3). */
    max?: number;
    /** With a single person, show their name beside the avatar. */
    showName?: boolean;
    className?: string;
    fallbackClassName?: string;
    nameClassName?: string;
}

/* from components/combobox.tsx */
export interface ComboboxOption {
    value: string;
    label: string;
    hint?: string;
    icon?: ReactNode;
}

/* from components/combobox.tsx */
export interface ComboboxBaseProps {
    options: ComboboxOption[];
    placeholder?: string;
    emptyLabel?: string;
    searchPlaceholder?: string;
    allOption?: { value: string; label: string };
    disabled?: boolean;
    className?: string;
    triggerClassName?: string;
}

/* from components/combobox.tsx */
export interface SingleComboboxProps extends ComboboxBaseProps {
    multiple?: false;
    value: string;
    onValueChange: (value: string) => void;
}

/* from components/combobox.tsx */
export interface MultiComboboxProps extends ComboboxBaseProps {
    multiple: true;
    values: string[];
    onValuesChange: (values: string[]) => void;
}

/* from components/combobox.tsx */
export type ComboboxProps = SingleComboboxProps | MultiComboboxProps;

/* from components/confirm-modal.tsx */
export interface ConfirmModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: string;
    /** The question, e.g. "Are you sure you want to delete <b>X</b>?". */
    children: ReactNode;
    onConfirm: () => void;
    isLoading?: boolean;
    confirmLabel?: string;
}

/* from components/empty-state.tsx */
export interface EmptyStateProps {
    icon: LucideIcon;
    title: string;
    description: string;
    /** A button under the text (e.g. Retry, Clear filters). */
    action?: ReactNode;
    /** "error" tints the icon red, for failed loads. */
    tone?: "default" | "error";
}

/* from components/entity-card.tsx */
export interface EntityCardProps {
    title: string;
    /** Under the title, usually a status badge. */
    badge?: ReactNode;
    /** Shown before the title (an icon tile). */
    leading?: ReactNode;
    /** Top-right row menu. */
    menu?: ReactNode;
    children?: ReactNode;
    /** Bottom action row. */
    footer?: ReactNode;
    contentClassName?: string;
    footerClassName?: string;
}

/* from components/error/stack/index.tsx */
export interface StackErrorProps {
    errorMessage: string;
}

/* from components/filter-select.tsx */
export interface FilterOption {
    value: string;
    /** Translation key. */
    label: string;
}

/* from components/filter-select.tsx */
export interface FilterSelectProps {
    value: string;
    onValueChange: (value: string) => void;
    /** Label of the "no filter" option, e.g. "All Statuses" (translation key). */
    allLabel: string;
    options: readonly FilterOption[];
    placeholder?: string;
    className?: string;
}

/* from components/form-field.tsx */
export interface FormFieldProps {
    label: ReactNode;
    htmlFor?: string;
    required?: boolean;
    /** Error message shown under the field. */
    error?: string;
    /** Small icon before the label. */
    icon?: LucideIcon;
    className?: string;
    children: ReactNode;
}

/* from components/load-more.tsx */
export interface StepOptionProps {
    active: boolean;
    onClick: () => void;
    children: ReactNode;
}

/* from components/load-more.tsx */
export interface StepDropdownProps {
    value: number;
    options: number[];
    onChange: (next: number) => void;
}

/* from components/load-more.tsx */
export interface LoadMoreProps {
    page: number;
    total: number;
    pageSize: number;
    onPage: (page: number) => void;
    onPageSize?: (pageSize: number) => void;
    pageSizes?: number[];
    label?: string;
    className?: string;
    style?: CSSProperties;
}

/* from components/modal.tsx */
export interface ModalActionsProps {
    /** Closes the modal; disabled while submitting. */
    onCancel: () => void;
    submitLabel: string;
    /** When set the submit button is a plain button; otherwise it submits the surrounding form. */
    onSubmit?: () => void;
    isSubmitting?: boolean;
    submitDisabled?: boolean;
    submitVariant?: "default" | "destructive";
    submitIcon?: LucideIcon;
    cancelLabel?: string;
    className?: string;
}

/* from components/pagination.tsx */
export interface PaginationProps {
    meta: Pagination | null;
    onPageChange: (page: number) => void;
    onPerPageChange?: (perPage: number) => void;
    perPageOptions?: number[];
    isLoading?: boolean;
    className?: string;
    label?: string;
}

/* from components/preference-toggles.tsx */
export type ToggleProps = ButtonHTMLAttributes<HTMLButtonElement>;

/* from components/query-boundary.tsx */
export interface QueryBoundaryProps {
    isLoading: boolean;
    skeleton: ReactNode;
    /** The load failed and there is nothing to show: renders a retry state. */
    isError?: boolean;
    onRetry?: () => void;
    empty?: boolean;
    emptyState?: ReactNode;
    children: ReactNode;
}

/* from components/score-gauge.tsx */
export interface ScoreGaugeProps {
    score: number;
    size?: "sm" | "md" | "lg";
    label?: string;
}

/* from components/setting-row.tsx */
export interface SettingRowProps {
    title: string;
    description: string;
    /** Small icon before the title. */
    icon?: LucideIcon;
    /** The control on the right (switch, select…). */
    children: ReactNode;
}

/* from components/status-badge.tsx */
export interface StatusBadgeProps {
    status: string;
    /** Label and colour per status value; defaults to the health-score statuses. */
    config?: StatusBadgeConfig;
    /** Overrides the configured label. */
    label?: string;
    className?: string;
}

/* from atoms/badge.tsx */
export type BadgeVariant = NonNullable<VariantProps<typeof badgeVariants>["variant"]>;

/* from atoms/badge.tsx */
export interface BadgeProps extends HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {
    /** Shows an × that calls this (makes the badge a removable chip). */
    onRemove?: () => void;
}

/* from atoms/button.tsx */
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
    asChild?: boolean;
    loading?: boolean;
    /** Leading icon; hidden while `loading` so the spinner takes its place. */
    icon?: LucideIcon;
    iconClassName?: string;
}

/* from components/error/screen.tsx */
export interface ErrorScreenProps {
    icon: LucideIcon;
    title: string;
    description: string;
    /** Buttons under the text. */
    actions: ReactNode;
    tone?: keyof typeof ERROR_SCREEN_TONES;
    /**
     * "card": icon in a circle inside a card (404, 500, route errors).
     * "brand": logo + large icon on the page background (connection and crash screens).
     */
    variant?: "card" | "brand";
    /** Big status code above the title, e.g. "404". */
    code?: string;
    /** Technical error text shown in a box. */
    message?: string;
    /** Fill the viewport (pages outside the app layout) instead of part of it. */
    fullScreen?: boolean;
    /** Show the app version line at the bottom of the card. */
    showVersion?: boolean;
}

/* from components/inline-input.tsx */
export interface InlineInputProps {
    edit: ReturnType<typeof useInlineEdit>;
    placeholder?: string;
    /** Label of the save button; leave out to save with Enter only. */
    submitLabel?: string;
    /** Show a Cancel button. */
    showCancel?: boolean;
    cancelVariant?: "ghost" | "outline";
    className?: string;
    inputClassName?: string;
    buttonClassName?: string;
}


/* from components/data-table.tsx */
export interface DataTableColumn<T> {
    header: string;
    cell: (row: T) => ReactNode;
    align?: "start" | "end";
}

export interface DataTableProps<T> {
    columns: DataTableColumn<T>[];
    rows: T[];
    rowKey: (row: T, index: number) => string;
    emptyLabel: string;
}

/* from components/bar-list.tsx */
export interface BarListItem {
    label: string;
    value: number;
    /** Text shown at the end of the bar instead of the raw value. */
    display?: string;
}

export interface BarListProps {
    items: BarListItem[];
    emptyLabel: string;
    barClassName?: string;
}

/* from components/metric-box.tsx */
export interface MetricBoxProps {
    label: string;
    value: number | null;
    suffix?: string;
}

/* from components/sprint-progress-card.tsx */
export interface SprintProgressCardProps {
    progress: SprintProgressInterface;
}
