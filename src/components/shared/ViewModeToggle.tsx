"use client";

import { PillTabs } from '../motion-brew/pill-tabs';
import { Kbd } from '../affectui/kbd';
import { useViewMode, type ViewMode } from '../../lib/viewMode';

interface ViewModeToggleProps {
  compact?: boolean;
  showShortcut?: boolean;
  className?: string;
}

export function ViewModeToggle({
  compact = false,
  showShortcut = true,
  className = '',
}: ViewModeToggleProps) {
  const [mode, setMode] = useViewMode();

  return (
    <div
      className={`inline-flex items-center gap-2 ${className}`}
      role="group"
      aria-label="Switch between Human view and Agent view"
    >
      <div className="mb-atelier-tabs relative">
        <PillTabs
          value={mode}
          onValueChange={(id) => setMode(id as ViewMode)}
          label="View mode"
          stretch={0.35}
          blur={4}
          tabs={[
            { id: 'human', label: 'Human' },
            { id: 'agent', label: 'Agent' },
          ]}
          className={
            compact
              ? '[&_[role=tablist]]:p-1 [&_[role=tab]]:h-7 [&_[role=tab]]:px-3 [&_[role=tab]]:text-xs'
              : '[&_[role=tablist]]:p-1 [&_[role=tab]]:h-8 [&_[role=tab]]:px-3.5 [&_[role=tab]]:text-xs'
          }
        />
      </div>

      {showShortcut && (
        <span className="hidden xl:inline-flex items-center select-none">
          <Kbd keys={['mod', 'shift', 'A']} size="sm" />
        </span>
      )}
    </div>
  );
}
