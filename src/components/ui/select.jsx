import { Select as SelectPrimitive } from 'radix-ui';
import { Check, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

// Select на Radix UI в структуре shadcn/ui: клавиатура и фокус управляются примитивом.
export function Select({ value, onValueChange, children }) {
  return <SelectPrimitive.Root value={value} onValueChange={onValueChange}>{children}</SelectPrimitive.Root>;
}

export function SelectTrigger({ className, children, ...props }) {
  return <SelectPrimitive.Trigger className={cn('select-trigger', className)} {...props}>
    {children}
    <SelectPrimitive.Icon asChild><ChevronDown className="select-chevron" aria-hidden="true" /></SelectPrimitive.Icon>
  </SelectPrimitive.Trigger>;
}

export const SelectValue = SelectPrimitive.Value;

export function SelectContent({ children }) {
  return <SelectPrimitive.Portal>
    <SelectPrimitive.Content position="popper" sideOffset={6} collisionPadding={12} className="select-content">
      <SelectPrimitive.Viewport className="select-viewport">{children}</SelectPrimitive.Viewport>
    </SelectPrimitive.Content>
  </SelectPrimitive.Portal>;
}

export function SelectItem({ children, value }) {
  return <SelectPrimitive.Item value={value} className="select-item">
    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    <SelectPrimitive.ItemIndicator className="select-indicator"><Check size={15} /></SelectPrimitive.ItemIndicator>
  </SelectPrimitive.Item>;
}
