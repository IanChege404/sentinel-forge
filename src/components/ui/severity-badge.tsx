import React from 'react';
import { cn, getSeverityClass } from '@/lib/utils';
import type { Finding } from '@/lib/types';

interface SeverityBadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  severity: Finding['severity'];
}

export function SeverityBadge({ severity, className }: SeverityBadgeProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider',
        getSeverityClass(severity),
        className
      )}
    >
      {severity}
    </div>
  );
}
