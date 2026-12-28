"use client";

import * as React from "react";

export type ToastActionElement = React.ReactElement;

export interface ToastProps {
  id?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: ToastActionElement;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  variant?: "default" | "destructive";
}

const TOAST_LIMIT = 1;
const TOAST_REMOVE_DELAY = 1000000;

type ToasterToast = ToastProps & {
  id: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: ToastActionElement;
};

const listeners: Array<(state: { toasts: ToasterToast[] }) => void> = [];
let memoryState: { toasts: ToasterToast[] } = { toasts: [] };
let count = 0;

function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER;
  return count.toString();
}

function emitChange() {
  for (const listener of listeners) {
    listener(memoryState);
  }
}

export function toast(props: Omit<ToasterToast, "id">) {
  const id = genId();
  memoryState = {
    toasts: [{ ...props, id, open: true }, ...memoryState.toasts].slice(0, TOAST_LIMIT),
  };
  emitChange();
  return {
    id,
    dismiss: () => {
      memoryState = {
        toasts: memoryState.toasts.map((t) => (t.id === id ? { ...t, open: false } : t)),
      };
      emitChange();
    },
    update: (next: ToasterToast) => {
      memoryState = {
        toasts: memoryState.toasts.map((t) => (t.id === id ? { ...t, ...next, id } : t)),
      };
      emitChange();
    },
  };
}

export function useToast() {
  const [state, setState] = React.useState(memoryState);

  React.useEffect(() => {
    listeners.push(setState);
    return () => {
      const index = listeners.indexOf(setState);
      if (index > -1) listeners.splice(index, 1);
    };
  }, []);

  return {
    ...state,
    toast,
    dismiss: (toastId?: string) => {
      memoryState = {
        toasts: toastId
          ? memoryState.toasts.filter((t) => t.id !== toastId)
          : [],
      };
      emitChange();
    },
  };
}
