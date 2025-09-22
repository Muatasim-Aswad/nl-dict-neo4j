import { forwardRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils/cn";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-gray-900 text-gray-50 dark:bg-gray-50 dark:text-gray-900",
        secondary:
          "border-transparent bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-50",
        success:
          "border-transparent bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100",
        warning:
          "border-transparent bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100",
        error: "border-transparent bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100",
        info: "border-transparent bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100",
        outline: "text-gray-950 dark:text-gray-50 border-gray-200 dark:border-gray-800",
        // Word type specific variants
        verb: "border-transparent bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100",
        noun: "border-transparent bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100",
        adjective:
          "border-transparent bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100",
        adverb:
          "border-transparent bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100",
        phrase: "border-transparent bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-100",
        sentence:
          "border-transparent bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-100",
      },
      size: {
        sm: "px-2 py-0.5 text-xs",
        md: "px-2.5 py-0.5 text-xs",
        lg: "px-3 py-1 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  children: React.ReactNode;
}

const Badge = forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant, size, ...props }, ref) => {
    return <div className={cn(badgeVariants({ variant, size }), className)} ref={ref} {...props} />;
  },
);

Badge.displayName = "Badge";

export { Badge, badgeVariants };
