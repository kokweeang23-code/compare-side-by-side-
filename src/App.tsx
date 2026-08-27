import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Header } from './components/Header';
import { PaneView } from './components/PaneView';
import { Splitter } from './components/Splitter';
import { ComparisonDrawer } from './components/ComparisonDrawer';
import {
  SplitLayout,
  SplitPreset,
  AppInstanceConfig,
  ComparisonNote,
} from './types';

const INITIAL_NOTES: ComparisonNote[] = [
  {
    id: 'note-1',
    category: 'Chart & Candlesticks',
    title: 'Chart Engine & Resolution',
    leftStatus: 'Standard TradingView embed',
    rightStatus: 'Pro version with advanced widget features',
    verdict: 'improved',
    notes: 'Fluid real-time updating and crisp canvas rendering.',
  },
  {
    id: 'note-2',
    category: 'UI & Themes',
    title: 'Theme & Toolbar Customization',
    leftStatus: 'Default dark mode style',
    rightStatus: 'Pro styling and customized tools suite',
    verdict: 'improved',
    notes: 'Cleaner layout hierarchy in the pro version.',
  },
  {
    id: 'note-3',
    category: 'Drawing Tools',
    title: 'Drawing & Measurement Tools',
    leftStatus: 'Standard set',
    rightStatus: 'Expanded Pro analysis utilities',
    verdict: 'improved',
    notes: 'Responsive tooltips and persistent drawings.',
  },
];

export default function App() {
  const [layout, setLayout] = useState<SplitLayout>('horizontal');
  const [splitPercentage, setSplitPercentage] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

  // Pane configurations
  const [leftConfig, setLeftConfig] = useState<AppInstanceConfig>({
    id: 'left',
    name: 'TradingView (Old)',
    badgeLabel: 'Old Version',
    badgeColor: 'amber',
    defaultUrl: 'https://test-tradingview.vercel.app/',
    currentUrl: 'https://test-tradingview.vercel.app/',
    key: 1,
    isLoading: false,
    isMaximized: false,
  });

  const [rightConfig, setRightConfig] = useState<AppInstanceConfig>({
    id: 'right',
    name: 'TradingView (Pro New)',
    badgeLabel: 'New Pro',
    badgeColor: 'emerald',
    defaultUrl: 'https://tester-tradingview-pro.vercel.app/',
    currentUrl: 'https://tester-tradingview-pro.vercel.app/',
    key: 1,
    isLoading: false,
    isMaximized: false,
  });

  // QA comparison checklist with localStorage persistence
  const [notes, setNotes] = useState<ComparisonNote[]>(() => {
    try {
      const saved = localStorage.getItem('tv_comparison_notes');
      return saved ? JSON.parse(saved) : INITIAL_NOTES;
    } catch {
      return INITIAL_NOTES;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('tv_comparison_notes', JSON.stringify(notes));
    } catch {
      // ignore
    }
  }, [notes]);

  const containerRef = useRef<HTMLDivElement>(null);

  // Dragging mechanics
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleTouchStart = () => {
    setIsDragging(true);
  };

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();

      let newPercentage: number;
      if (layout === 'horizontal') {
        const offset = e.clientX - rect.left;
        newPercentage = (offset / rect.width) * 100;
      } else {
        const offset = e.clientY - rect.top;
        newPercentage = (offset / rect.height) * 100;
      }

      // Clamp between 5% and 95%
      setSplitPercentage(Math.max(5, Math.min(95, newPercentage)));
    },
    [isDragging, layout]
  );

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      if (!isDragging || !containerRef.current || !e.touches[0]) return;
      const rect = containerRef.current.getBoundingClientRect();
      const touch = e.touches[0];

      let newPercentage: number;
      if (layout === 'horizontal') {
        const offset = touch.clientX - rect.left;
        newPercentage = (offset / rect.width) * 100;
      } else {
        const offset = touch.clientY - rect.top;
        newPercentage = (offset / rect.height) * 100;
      }

      setSplitPercentage(Math.max(5, Math.min(95, newPercentage)));
    },
    [isDragging, layout]
  );

  const handleMouseUp = useCallback(() => {
    if (isDragging) {
      setIsDragging(false);
    }
  }, [isDragging]);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove]);

  // Split Presets
  const applyPreset = (preset: SplitPreset) => {
    switch (preset) {
      case '50-50':
        setSplitPercentage(50);
        setLeftConfig((c) => ({ ...c, isMaximized: false }));
        setRightConfig((c) => ({ ...c, isMaximized: false }));
        break;
      case '70-30':
        setSplitPercentage(70);
        setLeftConfig((c) => ({ ...c, isMaximized: false }));
        setRightConfig((c) => ({ ...c, isMaximized: false }));
        break;
      case '30-70':
        setSplitPercentage(30);
        setLeftConfig((c) => ({ ...c, isMaximized: false }));
        setRightConfig((c) => ({ ...c, isMaximized: false }));
        break;
      case '100-0':
        setSplitPercentage(100);
        setLeftConfig((c) => ({ ...c, isMaximized: true }));
        setRightConfig((c) => ({ ...c, isMaximized: false }));
        break;
      case '0-100':
        setSplitPercentage(0);
        setLeftConfig((c) => ({ ...c, isMaximized: false }));
        setRightConfig((c) => ({ ...c, isMaximized: true }));
        break;
    }
  };

  const handleReloadBoth = () => {
    setLeftConfig((c) => ({ ...c, key: c.key + 1, isLoading: true }));
    setRightConfig((c) => ({ ...c, key: c.key + 1, isLoading: true }));
    setTimeout(() => {
      setLeftConfig((c) => ({ ...c, isLoading: false }));
      setRightConfig((c) => ({ ...c, isLoading: false }));
    }, 800);
  };

  const handleReloadSingle = (id: 'left' | 'right') => {
    if (id === 'left') {
      setLeftConfig((c) => ({ ...c, key: c.key + 1, isLoading: true }));
      setTimeout(() => setLeftConfig((c) => ({ ...c, isLoading: false })), 600);
    } else {
      setRightConfig((c) => ({ ...c, key: c.key + 1, isLoading: true }));
      setTimeout(() => setRightConfig((c) => ({ ...c, isLoading: false })), 600);
    }
  };

  const handleToggleMaximize = (id: 'left' | 'right') => {
    if (id === 'left') {
      const willMax = !leftConfig.isMaximized;
      setLeftConfig((c) => ({ ...c, isMaximized: willMax }));
      setRightConfig((c) => ({ ...c, isMaximized: false }));
      if (willMax) setSplitPercentage(100);
      else setSplitPercentage(50);
    } else {
      const willMax = !rightConfig.isMaximized;
      setRightConfig((c) => ({ ...c, isMaximized: willMax }));
      setLeftConfig((c) => ({ ...c, isMaximized: false }));
      if (willMax) setSplitPercentage(0);
      else setSplitPercentage(50);
    }
  };

  // Notes management
  const handleAddNote = (newNote: Omit<ComparisonNote, 'id'>) => {
    const note: ComparisonNote = {
      ...newNote,
      id: 'note-' + Date.now(),
    };
    setNotes((prev) => [note, ...prev]);
  };

  const handleUpdateNote = (id: string, updates: Partial<ComparisonNote>) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, ...updates } : n))
    );
  };

  const handleDeleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  // Dimensions computation
  const isHorizontal = layout === 'horizontal';
  const hasMaximized = leftConfig.isMaximized || rightConfig.isMaximized;

  const leftDimensionStyle = hasMaximized
    ? leftConfig.isMaximized
      ? { flex: '1 1 100%' }
      : { display: 'none' }
    : isHorizontal
    ? { width: `${splitPercentage}%`, flexShrink: 0 }
    : { height: `${splitPercentage}%`, flexShrink: 0 };

  const rightDimensionStyle = hasMaximized
    ? rightConfig.isMaximized
      ? { flex: '1 1 100%' }
      : { display: 'none' }
    : isHorizontal
    ? { width: `${100 - splitPercentage}%`, flexShrink: 0 }
    : { height: `${100 - splitPercentage}%`, flexShrink: 0 };

  return (
    <div className="flex flex-col h-screen w-screen bg-[#131722] text-[#d1d4dc] overflow-hidden">
      {/* Main Top Header */}
      <Header
        layout={layout}
        onLayoutChange={setLayout}
        splitPercentage={splitPercentage}
        onApplyPreset={applyPreset}
        onReloadBoth={handleReloadBoth}
        isDrawerOpen={isDrawerOpen}
        onToggleDrawer={() => setIsDrawerOpen((v) => !v)}
        notesCount={notes.length}
      />

      {/* Main Split View Container */}
      <div
        ref={containerRef}
        id="split-panes-viewport"
        className={`relative flex-1 flex ${
          isHorizontal ? 'flex-row' : 'flex-col'
        } overflow-hidden`}
      >
        {/* Left Pane (Old Version) */}
        <div
          style={leftDimensionStyle}
          className="relative min-w-0 min-h-0 overflow-hidden flex"
        >
          <PaneView
            config={leftConfig}
            isMaximized={leftConfig.isMaximized}
            isDragging={isDragging}
            onUpdateUrl={(url) =>
              setLeftConfig((c) => ({ ...c, currentUrl: url, key: c.key + 1 }))
            }
            onReload={() => handleReloadSingle('left')}
            onToggleMaximize={() => handleToggleMaximize('left')}
          />
        </div>

        {/* Resizable Divider (Hidden when one is maximized) */}
        {!hasMaximized && (
          <Splitter
            layout={layout}
            splitPercentage={splitPercentage}
            isDragging={isDragging}
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
            onReset={() => setSplitPercentage(50)}
          />
        )}

        {/* Right Pane (New Pro Version) */}
        <div
          style={rightDimensionStyle}
          className="relative min-w-0 min-h-0 overflow-hidden flex"
        >
          <PaneView
            config={rightConfig}
            isMaximized={rightConfig.isMaximized}
            isDragging={isDragging}
            onUpdateUrl={(url) =>
              setRightConfig((c) => ({ ...c, currentUrl: url, key: c.key + 1 }))
            }
            onReload={() => handleReloadSingle('right')}
            onToggleMaximize={() => handleToggleMaximize('right')}
          />
        </div>
      </div>

      {/* Bottom Collapsible QA Checklist & Diff Drawer */}
      <ComparisonDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        notes={notes}
        onAddNote={handleAddNote}
        onUpdateNote={handleUpdateNote}
        onDeleteNote={handleDeleteNote}
      />
    </div>
  );
}
