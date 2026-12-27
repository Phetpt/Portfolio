import { useEffect, useId, useRef } from 'react';
import type { ReactNode } from 'react';
import Button from './Button';
export function Modal({ title, onClose, children, }: {
    title: string;
    onClose: () => void;
    children: ReactNode;
}) {
    const ref = useRef<HTMLDialogElement>(null);
    const titleId = useId();
    useEffect(() => {
        const dialog = ref.current!;
        const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        dialog.showModal();
        dialog.querySelector<HTMLElement>('[data-initial-focus]')?.focus();
        return () => {
            dialog.close();
            document.body.style.overflow = previousOverflow;
            if (previousFocus?.isConnected)
                previousFocus.focus();
        };
    }, []);
    return (<dialog ref={ref} aria-labelledby={titleId} onCancel={(event) => {
            event.preventDefault();
            onClose();
        }} className="m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-lg border border-muted bg-page p-6 text-ink">
      <Button data-initial-focus onClick={onClose}>
        Close
      </Button>
      <h2 id={titleId} className="my-6 text-2xl font-bold">
        {title}
      </h2>
      {children}
    </dialog>);
}