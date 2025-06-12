// components/ui/CustomSelectItem.tsx

import * as React from "react";
import {
  SelectItem as RadixSelectItem,
  SelectItemText,
} from "@radix-ui/react-select";
import { cn } from "@/utils/utils";

const CustomSelectItem = React.forwardRef<
  React.ElementRef<typeof RadixSelectItem>,
  React.ComponentPropsWithoutRef<typeof RadixSelectItem>
>(({ className, children, ...props }, ref) => (
  <RadixSelectItem
    ref={ref}
    className={cn(
      "relative flex w-full cursor-default select-none items-center py-1.5 pl-2 pr-8 text-sm outline-none focus:bg-accent focus:text-accent-foreground",
      className
    )}
    {...props}
  >
    <SelectItemText>{children}</SelectItemText>
    {/* ⛔ Intentionally NOT including ItemIndicator here */}
  </RadixSelectItem>
));

CustomSelectItem.displayName = "CustomSelectItem";

export { CustomSelectItem };
