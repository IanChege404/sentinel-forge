import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { Finding } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getSeverityClass(severity: Finding['severity']) {
  switch (severity) {
    case 'CRITICAL':
      return 'text-critical border-critical/50 bg-critical/10';
    case 'HIGH':
      return 'text-high border-high/50 bg-high/10';
    case 'MEDIUM':
      return 'text-medium border-medium/50 bg-medium/10';
    case 'LOW':
      return 'text-low border-low/50 bg-low/10';
    default:
      return 'text-info border-info/50 bg-info/10';
  }
}
