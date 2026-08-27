import React from 'react';
import { GripVertical, GripHorizontal, RotateCcw } from 'lucide-react';
import { SplitLayout } from '../types';

interface SplitterProps {
  layout: SplitLayout;
  splitPercentage: number;
  isDragging: boolean;
  onMouseDown: (e: React.MouseEvent) => void;
  onTouchStart: (e: React.TouchEvent) => void;
  onReset: () => void;
}

export const Splitter: React.FC<SplitterProps> = ({
  layout,
  splitPercentage,
  isDragging,
  onMouseDown,
  onTouchStart,
  onReset,
}) => {
  const isHorizontal = layout === 'horizontal';

  return (
    <div
      id="split-resizer-handle"
      role="separator"
      aria-orientation={isHorizontal ? 'vertical' : 'horizontal'}
      aria-valuenow={Math.round(splitPercentage)}
      aria-valuemin={10}
      aria-valuemax={90}
      onMouseDown={onMouseDown}
      onTouchStart={onTouchStart}
      onDoubleClick={onReset}
      title="Drag to resize, double-click to center (50/50)"
      className={`group relative flex items-center justify-center transition-colors select-none z-20 ${
        isHorizontal
          ? 'w-3 hover:w-3 cursor-col-resize bg-[#1e222d] hover:bg-[#2962ff] border-x border-[#2a2e39]'
          : 'h-3 hover:h-3 cursor-row-resize bg-[#1e222d] hover:bg-[#2962ff] border-y border-[#2a2e39]'
      } ${isDragging ? '!bg-[#2962ff] ring-2 ring-[#2962ff]/50' : ''}`}
    >
      {/* Central Grip Indicator */}
      <div className="flex items-center justify-center pointer-events-none">
        {isHorizontal ? (
          <GripVertical className="w-3.5 h-3.5 text-gray-400 group-hover:text-white transition-colors" />
        ) : (
          <GripHorizontal className="w-3.5 h-3.5 text-gray-400 group-hover:text-white transition-colors" />
        )}
      </div>

      {/* Floating Ratio Badge on hover or during drag */}
      <div
        className={`absolute pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-150 transform z-30 shadow-lg px-2 py-0.5 rounded text-[11px] font-mono font-medium tracking-tight whitespace-nowrap bg-[#131722] text-gray-200 border border-[#2a2e39] flex items-center gap-1.5 ${
          isDragging ? '!opacity-100 scale-105' : ''
        } ${
          isHorizontal
            ? 'top-4 -translate-x-1/2 left-1/2'
            : 'left-4 -translate-y-1/2 top-1/2'
        }`}
      >
        <span className="text-amber-400 font-semibold">{Math.round(splitPercentage)}%</span>
        <span className="text-gray-500">|</span>
        <span className="text-emerald-400 font-semibold">{100 - Math.round(splitPercentage)}%</span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onReset();
          }}
          className="pointer-events-auto hover:text-white ml-0.5"
          title="Reset to 50/50"
        >
          <RotateCcw className="w-2.5 h-2.5 text-gray-400 hover:text-white" />
        </button>
      </div>
    </div>
  );
};
