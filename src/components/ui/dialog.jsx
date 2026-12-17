import { Dialog as Primitive } from 'radix-ui';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

export const Dialog = Primitive.Root;
export const DialogTrigger = Primitive.Trigger;
export const DialogClose = Primitive.Close;
export const DialogTitle = Primitive.Title;
export const DialogDescription = Primitive.Description;

export function DialogContent({ children, className, ...props }) {
  return <Primitive.Portal>
    <Primitive.Overlay className="fixed inset-0 z-[1000] bg-black/55" />
    <Primitive.Content className={cn('dialog-content fixed left-1/2 top-1/2 z-[1001] w-[calc(100%-24px)] max-w-[620px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-border bg-card p-6 text-foreground shadow-2xl focus:outline-none sm:p-8', className)} {...props}>
      {children}
      <Primitive.Close className="absolute right-5 top-5 rounded-md p-1 text-muted-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-primary" aria-label="Закрыть"><X size={18} /></Primitive.Close>
    </Primitive.Content>
  </Primitive.Portal>;
}
