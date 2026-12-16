import React, { useId } from 'react';
import { clsx } from 'clsx';

export interface DatePickerProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
  error?: string;
  helperText?: string;
}

export function DatePicker({ label, error, helperText, id, className, ...props }: DatePickerProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div className="flex w-full flex-col space-y-1.5">
      <label htmlFor={inputId} className="text-xs font-semibold uppercase text-slate-300">
        {label}
      </label>
      <input
        {...props}
        id={inputId}
        type="date"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
        className={clsx(
          'w-full rounded-lg border bg-slate-950 px-3.5 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2',
          error ? 'border-red-500 focus:ring-red-500' : 'border-slate-800 focus:border-blue-500 focus:ring-blue-500',
          className
        )}
      />
      {error ? (
        <p id={`${inputId}-error`} className="text-xs font-medium text-red-400">{error}</p>
      ) : helperText ? (
        <p id={`${inputId}-helper`} className="text-xs text-slate-400">{helperText}</p>
      ) : null}
    </div>
  );
}
