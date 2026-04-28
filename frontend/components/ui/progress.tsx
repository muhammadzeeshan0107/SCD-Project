"use client";

import * as React from 'react';

type ProgressProps = React.HTMLAttributes<HTMLDivElement> & {
  value?: number;
  indicatorClassName?: string;
};

export const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(function Progress(
  { className = '', value = 0, indicatorClassName = '', ...props },
  ref,
) {
  const clampedValue = Math.max(0, Math.min(100, value));

  return (
    <div
      ref={ref}
      className={`relative h-4 w-full overflow-hidden rounded-full bg-slate-100 ${className}`.trim()}
      {...props}
    >
      <div
        className={`h-full w-full flex-1 rounded-full bg-slate-900 transition-all ${indicatorClassName}`.trim()}
        style={{ transform: `translateX(-${100 - clampedValue}%)` }}
      />
    </div>
  );
});

Progress.displayName = 'Progress';