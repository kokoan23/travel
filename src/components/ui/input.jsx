import { cn } from '@/lib/utils';
export function Input({ className, ...props }) {
  return <input data-slot="input" className={cn('h-11 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/15 disabled:opacity-60', className)} {...props} />;
}
export function Textarea({ className, ...props }) {
  return <textarea data-slot="textarea" className={cn('min-h-24 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/15', className)} {...props} />;
}
