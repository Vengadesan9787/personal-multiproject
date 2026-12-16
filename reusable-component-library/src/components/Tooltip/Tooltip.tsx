import React, { useId } from 'react';

export interface TooltipProps {
  content: React.ReactNode;
  children: React.ReactElement<{ 'aria-describedby'?: string }>;
  placement?: 'top' | 'bottom';
}

export function Tooltip({ content, children, placement = 'top' }: TooltipProps) {
  const id = useId();
  const describedBy = [children.props['aria-describedby'], id].filter(Boolean).join(' ');
  const trigger = React.cloneElement(children, { 'aria-describedby': describedBy });
  const placementClasses = placement === 'top'
    ? 'bottom-full left-1/2 mb-2 -translate-x-1/2'
    : 'left-1/2 top-full mt-2 -translate-x-1/2';

  return (
    <span className="group relative inline-flex rounded">
      {trigger}
      <span
        id={id}
        role="tooltip"
        className={`pointer-events-none absolute z-50 whitespace-nowrap rounded-md border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 ${placementClasses}`}
      >
        {content}
      </span>
    </span>
  );
}
