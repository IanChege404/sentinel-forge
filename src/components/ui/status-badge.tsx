import React from 'react';
import { cn } from '@/lib/utils';
import { Scan } from 'lucide-react';
import type { Scan as ScanType } from '@/lib/types';

interface StatusBadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  status: ScanType['status'];
}

const statusConfig = {
    scanning: 'text-primary border-primary/50 bg-primary/10',
    complete: 'text-green-400 border-green-400/50 bg-green-400/10',
    failed: 'text-destructive border-destructive/50 bg-destructive/10',
    queued: 'text-amber-400 border-amber-400/50 bg-amber-400/10'
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const statusClasses = statusConfig[status] || 'text-muted-foreground border-muted-foreground/50 bg-muted-foreground/10';
  
  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize',
        statusClasses,
        className
      )}
    >
        {status === 'scanning' && <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />}
        {status === 'complete' && <span className="w-2 h-2 rounded-full bg-green-400" />}
      {status}
    </div>
  );
}
