import { motion } from "framer-motion";
import { Inbox, Trash2 } from "lucide-react";
import { DropdownMenu } from "./DropdownMenu";

export type Column<T> = {
  key: string;
  header: string;
  render?: (item: T) => React.ReactNode;
  className?: string;
  mobileHidden?: boolean;
};

export function DataTable<T extends { id?: string | number }>({
  columns,
  data,
  onView,
  onEdit,
  onDelete,
  emptyMessage = "No items found.",
  hideQuickDelete = false,
}: {
  columns: Column<T>[];
  data: T[];
  onView?: (item: T) => void;
  onEdit?: (item: T) => void;
  onDelete?: (item: T) => void;
  emptyMessage?: string;
  hideQuickDelete?: boolean;
}) {
  if (data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border-strong bg-card/30 px-6 py-20">
        <div className="grid h-14 w-14 place-items-center rounded-2xl border border-border-strong bg-background text-muted-foreground">
          <Inbox className="h-6 w-6" />
        </div>
        <p className="mt-4 text-sm text-muted-foreground">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-card/60">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border/60 bg-surface/40">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-widest text-muted-foreground ${col.mobileHidden ? "hidden md:table-cell" : ""} ${col.className ?? ""}`}
                >
                  {col.header}
                </th>
              ))}
              {(onView || onEdit || onDelete) && (
                <th className="w-[60px] px-5 py-4 text-right text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                  Action
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {data.map((item, i) => (
              <motion.tr
                key={item.id ?? i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className="group border-b border-border/20 transition-colors last:border-0 hover:bg-primary/[0.03]"
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={`px-5 py-4 ${col.mobileHidden ? "hidden md:table-cell" : ""} ${col.className ?? ""}`}
                  >
                    {col.render
                      ? col.render(item)
                      : String((item as Record<string, unknown>)[col.key] ?? "")}
                  </td>
                ))}
                {(onView || onEdit || onDelete) && (
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-2">
                      {onDelete && !hideQuickDelete && (
                        <button
                          type="button"
                          onClick={() => onDelete(item)}
                          className="grid h-8 w-8 place-items-center rounded-full border border-transparent text-muted-foreground opacity-0 transition-all hover:border-destructive/30 hover:bg-destructive/10 hover:text-destructive group-hover:opacity-100"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                      <DropdownMenu
                        actions={[
                          ...(onView ? [{ label: "View", onClick: () => onView(item) }] : []),
                          ...(onEdit ? [{ label: "Edit", onClick: () => onEdit(item) }] : []),
                          ...(onDelete
                            ? [
                                {
                                  label: "Delete",
                                  onClick: () => onDelete(item),
                                  destructive: true,
                                },
                              ]
                            : []),
                        ]}
                      />
                    </div>
                  </td>
                )}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
