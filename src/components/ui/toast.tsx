"use client";

import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";
import { IconButton } from "@/components/ui/icon-button";

type ToastTone = "info" | "success" | "danger";

type Toast = { id: number; tone: ToastTone; message: string };

const ToastCtx = createContext<
  ((tone: ToastTone, message: string) => void) | null
>(null);

export function useToast() {
  const push = useContext(ToastCtx);
  if (!push) throw new Error("useToast must be used inside <ToastProvider>.");
  return push;
}

const tones: Record<ToastTone, { icon: typeof Info; className: string }> = {
  info: { icon: Info, className: "text-text-muted" },
  success: { icon: CheckCircle2, className: "text-status-success" },
  danger: { icon: AlertCircle, className: "text-status-danger" },
};

export function ToastProvider({
  children,
  dismissLabel = "Dismiss",
  duration = 5000,
}: {
  children: ReactNode;
  dismissLabel?: string;
  duration?: number;
}) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const nextId = useRef(0);

  const dismiss = useCallback((id: number) => {
    setToasts((current) => current.filter((t) => t.id !== id));
  }, []);

  const push = useCallback(
    (tone: ToastTone, message: string) => {
      const id = nextId.current++;
      setToasts((current) => [...current, { id, tone, message }]);
      window.setTimeout(() => dismiss(id), duration);
    },
    [dismiss, duration],
  );

  const value = useMemo(() => push, [push]);

  return (
    <ToastCtx.Provider value={value}>
      {children}

      {/* One persistent live region. Mounting it only when a toast exists
          means screen readers miss the first announcement. */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="false"
        /* Spans between both insets on small screens rather than sizing off
           `100vw`: that unit includes any horizontal overflow, so a stack
           measured against it can widen the page and feed its own overflow. */
        className="pointer-events-none fixed bottom-4 start-4 end-4 z-(--z-toast) flex flex-col gap-2 sm:start-auto sm:w-96"
      >
        {toasts.map(({ id, tone, message }) => {
          const { icon: Icon, className } = tones[tone];
          return (
            <div
              key={id}
              className={cn(
                "pointer-events-auto flex items-start gap-3 rounded-md p-4",
                "border border-border-subtle bg-surface-overlay shadow-overlay",
                "animate-[mg-slide-in-start_var(--duration-normal)_var(--ease-out-expo)]",
              )}
            >
              <Icon
                className={cn("mt-0.5 size-5 shrink-0", className)}
                aria-hidden="true"
              />
              <p className="flex-1 text-sm text-text-primary">{message}</p>
              <IconButton
                label={dismissLabel}
                size="sm"
                onClick={() => dismiss(id)}
              >
                <X aria-hidden="true" />
              </IconButton>
            </div>
          );
        })}
      </div>
    </ToastCtx.Provider>
  );
}
