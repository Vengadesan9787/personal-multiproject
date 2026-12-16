import React, { useId } from 'react';

export interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  value: string;
  onChange: (value: string) => void;
  label: string;
}

export function Tabs({ items, value, onChange, label }: TabsProps) {
  const id = useId();
  const activeTab = items.find((item) => item.id === value && !item.disabled);

  function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) {
    const enabledTabs = items
      .map((item, index) => ({ item, index }))
      .filter(({ item }) => !item.disabled);
    if (enabledTabs.length === 0) return;
    const position = enabledTabs.findIndex(({ index }) => index === currentIndex);
    let nextPosition: number | undefined;

    if (event.key === 'ArrowRight') nextPosition = (position + 1) % enabledTabs.length;
    if (event.key === 'ArrowLeft') nextPosition = (position - 1 + enabledTabs.length) % enabledTabs.length;
    if (event.key === 'Home') nextPosition = 0;
    if (event.key === 'End') nextPosition = enabledTabs.length - 1;

    if (nextPosition !== undefined) {
      event.preventDefault();
      const next = enabledTabs[nextPosition];
      onChange(next.item.id);
      document.getElementById(`${id}-tab-${next.item.id}`)?.focus();
    }
  }

  return (
    <div>
      <div role="tablist" aria-label={label} className="flex gap-1 border-b border-slate-800">
        {items.map((item, index) => (
          <button
            key={item.id}
            id={`${id}-tab-${item.id}`}
            type="button"
            role="tab"
            aria-selected={value === item.id}
            aria-controls={`${id}-panel-${item.id}`}
            disabled={item.disabled}
            tabIndex={value === item.id ? 0 : -1}
            onClick={() => onChange(item.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className="border-b-2 border-transparent px-4 py-2 text-sm font-medium text-slate-400 hover:text-white aria-selected:border-blue-500 aria-selected:text-blue-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {item.label}
          </button>
        ))}
      </div>
      {activeTab && (
        <div
          id={`${id}-panel-${activeTab.id}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${activeTab.id}`}
          tabIndex={0}
          className="py-4 outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          {activeTab.content}
        </div>
      )}
    </div>
  );
}
