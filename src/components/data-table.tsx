import type { DataTableProps } from "@/interfaces";
import { cn } from "@/utils";

/** A simple table: one column definition per header, one row per item; an empty message when there are none. */
export const DataTable = <T,>({ columns, rows, rowKey, emptyLabel }: DataTableProps<T>) => {
    if (rows.length === 0) return <p className="text-xs text-text-muted italic py-2">{emptyLabel}</p>;
    return (
        <div className="overflow-x-auto">
            <table className="w-full text-sm">
                <thead>
                    <tr className="border-b border-border">
                        {columns.map((c) => (
                            <th key={c.header} className={cn("py-2 px-2 text-xs font-medium text-text-muted text-start whitespace-nowrap", c.align === "end" && "text-end")}>{c.header}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row, i) => (
                        <tr key={rowKey(row, i)} className="border-b border-border last:border-0">
                            {columns.map((c) => (
                                <td key={c.header} className={cn("py-2 px-2 text-text-dark whitespace-nowrap", c.align === "end" && "text-end tabular-nums")}>{c.cell(row)}</td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
