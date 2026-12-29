"use client";

import * as React from "react";

const TOAST_LIMIT = 3;
const TOAST_REMOVE_DELAY = 4000;

export interface ToastItem {
  id: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  variant?: "default" | "destructive";
  open?: boolean;
}

type Listener = (toasts: ToastItem[]) => void;

let memoryToasts: ToastItem[] = [];
const listeners = new Set<Listener>();
const timeouts = new Map<string, ReturnType<typeof setTimeout>>();

function emit() {
  for (const listener of listeners) {
    listener(memoryToasts);
  }
}

export function dismissToast(id: string) {
  memoryToasts = memoryToasts.map((t) =>
    t.id === id ? { ...t, open: false } : t,
  );
  emit();

  if (timeouts.has(id)) return;
  const timer = setTimeout(() => {
    timeouts.delete(id);
    memoryToasts = memoryToasts.filter((t) => t.id !== id);
    emit();
  }, TOAST_REMOVE_DELAY);
  timeouts.set(id, timer);
}

export function toast(input: Omit<ToastItem, "id" | "open">) {
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const next: ToastItem = { ...input, id, open: true };
  memoryToasts = [next, ...memoryToasts].slice(0, TOAST_LIMIT);
  emit();
  return {
    id,
    dismiss: () => dismissToast(id),
  };
}

export function useToast() {
  const [toasts, setToasts] = React.useState<ToastItem[]>(memoryToasts);

  React.useEffect(() => {
    listeners.add(setToasts);
    return () => {
      listeners.delete(setToasts);
    };
  }, []);

  return {
    toasts,
    toast,
    dismiss: dismissToast,
  };
}
