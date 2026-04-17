"use client"

import { useToast } from "@/hooks/use-toast"
import { AlertCircle, CheckCircle2, Info } from "lucide-react"
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "@/components/ui/toast"

export function Toaster() {
  const { toasts } = useToast()

  return (
    <ToastProvider>
      {toasts.map(function ({ id, title, description, action, ...props }) {
        const variant = props.variant ?? "default"
        const iconClassName =
          variant === "success"
            ? "text-green-400"
            : variant === "info"
              ? "text-info"
              : variant === "destructive"
                ? "text-destructive"
                : "text-text-secondary"

        return (
          <Toast key={id} {...props}>
            <div className="flex items-start gap-3">
              {variant === "success" ? (
                <CheckCircle2 className={"mt-0.5 h-5 w-5 " + iconClassName} />
              ) : variant === "info" ? (
                <Info className={"mt-0.5 h-5 w-5 " + iconClassName} />
              ) : variant === "destructive" ? (
                <AlertCircle className={"mt-0.5 h-5 w-5 " + iconClassName} />
              ) : null}
              <div className="grid gap-1">
                {title && <ToastTitle>{title}</ToastTitle>}
              {description && (
                <ToastDescription>{description}</ToastDescription>
              )}
              </div>
            </div>
            {action}
            <ToastClose />
          </Toast>
        )
      })}
      <ToastViewport />
    </ToastProvider>
  )
}
