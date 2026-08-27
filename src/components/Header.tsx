import React from 'react';
import {
  Columns2,
  Rows2,
  RotateCw,
  SlidersHorizontal,
  TrendingUp,
  ClipboardList,
  Layers,
  Sparkles,
} from 'lucide-react';
import { SplitLayout, SplitPreset } from '../types';

interface HeaderProps {
  layout: SplitLayout;
  onLayoutChange: (layout: SplitLayout) => void;
  splitPercentage: number;
  onApplyPreset: (preset: SplitPreset) => void;
  onReloadBoth: () => void;
  isDrawerOpen: boolean;
  onToggleDrawer: () => void;
  notesCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  layout,
  onLayoutChange,
  splitPercentage,
  onApplyPreset,
  onReloadBoth,
  isDrawerOpen,
  onToggleDrawer,
  notesCount,
}) => {
  return (
    <header
      id="main-app-header"
      className="h-14 bg-[#131722] border-b border-[#2a2e39] px-4 flex items-center justify-between text-gray-200 shrink-0 select-none z-30 shadow-md"
    >
      {/* Brand & Title */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#2962ff] to-[#089981] flex items-center justify-center shadow-lg shadow-blue-500/20">
          <TrendingUp className="w-4 h-4 text-white" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-1.5">
              TradingView <span className="text-[#2962ff]">DualView</span>
            </h1>
            <span className="text-[10px] font-semibold uppercase tracking-wider bg-[#1e222d] text-gray-400 border border-[#2a2e39] px-1.5 py-0.2 rounded">
              Comparator
            </span>
          </div>
          <p className="text-[11px] text-gray-400 hidden sm:block">
            Comparing <span className="text-amber-400 font-medium">test-tradingview</span> vs{' '}
            <span className="text-emerald-400 font-medium">tester-tradingview-pro</span>
          </p>
        </div>
      </div>

      {/* Center: Layout Controls & Split Presets */}
      <div className="flex items-center gap-2">
        {/* Layout Orientation (Side-by-side vs Stacked) */}
        <div className="flex items-center bg-[#1e222d] p-1 rounded-lg border border-[#2a2e39]">
          <button
            id="layout-horizontal-btn"
            onClick={() => onLayoutChange('horizontal')}
            title="Side-by-side (Horizontal Split)"
            className={`p-1.5 rounded-md text-xs font-medium flex items-center gap-1 transition-all ${
              layout === 'horizontal'
                ? 'bg-[#2962ff] text-white shadow-sm'
                : 'text-gray-400 hover:text-white hover:bg-[#2a2e39]'
            }`}
          >
            <Columns2 className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Side-by-Side</span>
          </button>

          <button
            id="layout-vertical-btn"
            onClick={() => onLayoutChange('vertical')}
            title="Stacked (Vertical Split)"
            className={`p-1.5 rounded-md text-xs font-medium flex items-center gap-1 transition-all ${
              layout === 'vertical'
                ? 'bg-[#2962ff] text-white shadow-sm'
                : 'text-gray-400 hover:text-white hover:bg-[#2a2e39]'
            }`}
          >
            <Rows2 className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Stacked</span>
          </button>
        </div>

        {/* Ratio Presets */}
        <div className="hidden lg:flex items-center bg-[#1e222d] p-1 rounded-lg border border-[#2a2e39] text-xs font-medium">
          <button
            id="preset-50-50-btn"
            onClick={() => onApplyPreset('50-50')}
            className={`px-2 py-1 rounded transition-colors ${
              Math.round(splitPercentage) === 50
                ? 'bg-[#2a2e39] text-white font-semibold'
                : 'text-gray-400 hover:text-white'
            }`}
            title="50% Old / 50% New"
          >
            50 / 50
          </button>
          <button
            id="preset-70-30-btn"
            onClick={() => onApplyPreset('70-30')}
            className={`px-2 py-1 rounded transition-colors ${
              Math.round(splitPercentage) === 70
                ? 'bg-[#2a2e39] text-white font-semibold'
                : 'text-gray-400 hover:text-white'
            }`}
            title="70% Old / 30% New"
          >
            70 / 30
          </button>
          <button
            id="preset-30-70-btn"
            onClick={() => onApplyPreset('30-70')}
            className={`px-2 py-1 rounded transition-colors ${
              Math.round(splitPercentage) === 30
                ? 'bg-[#2a2e39] text-white font-semibold'
                : 'text-gray-400 hover:text-white'
            }`}
            title="30% Old / 70% New (Pro focus)"
          >
            30 / 70
          </button>
          <button
            id="preset-100-0-btn"
            onClick={() => onApplyPreset('100-0')}
            className={`px-2 py-1 rounded transition-colors ${
              Math.round(splitPercentage) === 100
                ? 'bg-[#2a2e39] text-white font-semibold'
                : 'text-gray-400 hover:text-white'
            }`}
            title="100% Old"
          >
            Left (Old)
          </button>
          <button
            id="preset-0-100-btn"
            onClick={() => onApplyPreset('0-100')}
            className={`px-2 py-1 rounded transition-colors ${
              Math.round(splitPercentage) === 0
                ? 'bg-[#2a2e39] text-white font-semibold'
                : 'text-gray-400 hover:text-white'
            }`}
            title="100% New"
          >
            Right (New)
          </button>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        {/* Reload Both Panes */}
        <button
          id="reload-both-btn"
          onClick={onReloadBoth}
          title="Reload both applications"
          className="px-2.5 py-1.5 rounded-lg bg-[#1e222d] hover:bg-[#2a2e39] border border-[#2a2e39] text-xs font-medium text-gray-300 hover:text-white transition-all flex items-center gap-1.5"
        >
          <RotateCw className="w-3.5 h-3.5 text-blue-400" />
          <span className="hidden sm:inline">Reload Both</span>
        </button>

        {/* Comparison Review / Notes Drawer Toggle */}
        <button
          id="toggle-drawer-btn"
          onClick={onToggleDrawer}
          title="Toggle QA Comparison Notes & Checklist"
          className={`px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-all flex items-center gap-1.5 ${
            isDrawerOpen
              ? 'bg-[#2962ff]/20 text-blue-400 border-[#2962ff]/40 shadow-sm'
              : 'bg-[#1e222d] hover:bg-[#2a2e39] border-[#2a2e39] text-gray-300 hover:text-white'
          }`}
        >
          <ClipboardList className="w-3.5 h-3.5 text-[#089981]" />
          <span className="hidden sm:inline">QA Checklist</span>
          {notesCount > 0 && (
            <span className="w-4 h-4 rounded-full bg-[#089981] text-white text-[10px] flex items-center justify-center font-bold">
              {notesCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};
