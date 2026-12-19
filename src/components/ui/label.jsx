import { cn } from "@/lib/utils";

export function Label({ className, required, children, ...props }) {
  return (
    <label
      className={cn("block text-sm font-semibold text-secondary", className)}
      {...props}
    >
      {children}
      {required && <span className="ml-1 text-destructive">*</span>}
    </label>
  );
}
