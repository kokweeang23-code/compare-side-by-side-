import React, { useState } from 'react';
import {
  X,
  Plus,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  Sparkles,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { ComparisonNote } from '../types';

interface ComparisonDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  notes: ComparisonNote[];
  onAddNote: (note: Omit<ComparisonNote, 'id'>) => void;
  onUpdateNote: (id: string, updates: Partial<ComparisonNote>) => void;
  onDeleteNote: (id: string) => void;
}

export const ComparisonDrawer: React.FC<ComparisonDrawerProps> = ({
  isOpen,
  onClose,
  notes,
  onAddNote,
  onUpdateNote,
  onDeleteNote,
}) => {
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Chart & Candlesticks');
  const [newVerdict, setNewVerdict] = useState<'improved' | 'regression' | 'identical' | 'pending'>('improved');
  const [newLeftStatus, setNewLeftStatus] = useState('');
  const [newRightStatus, setNewRightStatus] = useState('');

  if (!isOpen) return null;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddNote({
      title: newTitle.trim(),
      category: newCategory,
      verdict: newVerdict,
      leftStatus: newLeftStatus.trim() || 'Standard behavior',
      rightStatus: newRightStatus.trim() || 'Updated / Pro version',
      notes: '',
    });
    setNewTitle('');
    setNewLeftStatus('');
    setNewRightStatus('');
  };

  const getVerdictBadge = (verdict: ComparisonNote['verdict']) => {
    switch (verdict) {
      case 'improved':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <CheckCircle2 className="w-3 h-3" /> Improved
          </span>
        );
      case 'regression':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-red-500/10 text-red-400 border border-red-500/20">
            <AlertTriangle className="w-3 h-3" /> Issue / Regression
          </span>
        );
      case 'identical':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <Layers className="w-3 h-3" /> Identical
          </span>
        );
      case 'pending':
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-gray-500/10 text-gray-400 border border-gray-500/20">
            <HelpCircle className="w-3 h-3" /> Pending Test
          </span>
        );
    }
  };

  return (
    <div
      id="comparison-drawer"
      className="h-72 bg-[#1e222d] border-t border-[#2a2e39] text-gray-200 flex flex-col z-30 shadow-2xl shrink-0"
    >
      {/* Drawer Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#131722] border-b border-[#2a2e39]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#2962ff]" />
          <h2 className="text-xs font-bold uppercase tracking-wider text-white">
            Version Diff & QA Checklist
          </h2>
          <span className="text-[11px] text-gray-400 font-mono">
            ({notes.filter((n) => n.verdict === 'improved').length} improved,{' '}
            {notes.filter((n) => n.verdict === 'regression').length} issues)
          </span>
        </div>

        <button
          id="close-drawer-btn"
          onClick={onClose}
          className="p-1 rounded text-gray-400 hover:text-white hover:bg-[#2a2e39] transition-colors"
          title="Close QA panel"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Drawer Content */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#2a2e39] overflow-hidden">
        {/* Left 2 Cols: Checklist Table */}
        <div className="lg:col-span-2 overflow-y-auto p-3 space-y-2">
          {notes.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-500 text-xs py-8">
              <Layers className="w-8 h-8 mb-2 opacity-40 text-gray-400" />
              <span>No QA checklist items yet. Add a comparison item to track differences!</span>
            </div>
          ) : (
            notes.map((note) => (
              <div
                key={note.id}
                className="p-2.5 rounded-lg bg-[#131722] border border-[#2a2e39] hover:border-[#363a45] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-gray-200 truncate">{note.title}</span>
                    <span className="text-[10px] text-gray-400 px-1.5 py-0.5 rounded bg-[#1e222d] border border-[#2a2e39]">
                      {note.category}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[11px] text-gray-400">
                    <div className="truncate">
                      <span className="text-amber-400/80 font-medium">Old:</span> {note.leftStatus}
                    </div>
                    <div className="truncate">
                      <span className="text-emerald-400/80 font-medium">New:</span> {note.rightStatus}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <select
                    value={note.verdict}
                    onChange={(e) =>
                      onUpdateNote(note.id, {
                        verdict: e.target.value as ComparisonNote['verdict'],
                      })
                    }
                    className="text-xs bg-[#1e222d] border border-[#2a2e39] text-gray-200 rounded px-2 py-1 outline-none"
                  >
                    <option value="improved">Improved</option>
                    <option value="regression">Regression</option>
                    <option value="identical">Identical</option>
                    <option value="pending">Pending</option>
                  </select>

                  {getVerdictBadge(note.verdict)}

                  <button
                    onClick={() => onDeleteNote(note.id)}
                    className="p-1 rounded text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                    title="Delete item"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Right 1 Col: Quick Add Form */}
        <div className="p-3 bg-[#171b26] overflow-y-auto">
          <form onSubmit={handleAdd} className="space-y-2.5">
            <h3 className="text-xs font-bold text-gray-300 uppercase tracking-wider">
              Add QA Test Item
            </h3>

            <div>
              <label className="block text-[11px] text-gray-400 mb-1">Feature / Test Name</label>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. Volume Profile, Speed, Theme"
                className="w-full text-xs bg-[#131722] border border-[#2a2e39] text-gray-100 rounded px-2 py-1.5 focus:border-[#2962ff] outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] text-gray-400 mb-1">Category</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full text-xs bg-[#131722] border border-[#2a2e39] text-gray-200 rounded px-2 py-1.5 outline-none"
                >
                  <option value="Chart & Candlesticks">Chart & Candles</option>
                  <option value="Drawing Tools">Drawing Tools</option>
                  <option value="Indicators">Indicators</option>
                  <option value="Performance & FPS">Performance</option>
                  <option value="UI & Themes">UI & Theme</option>
                  <option value="Data Feeds">Data Feeds</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] text-gray-400 mb-1">Verdict</label>
                <select
                  value={newVerdict}
                  onChange={(e) =>
                    setNewVerdict(e.target.value as 'improved' | 'regression' | 'identical' | 'pending')
                  }
                  className="w-full text-xs bg-[#131722] border border-[#2a2e39] text-gray-200 rounded px-2 py-1.5 outline-none"
                >
                  <option value="improved">Improved</option>
                  <option value="regression">Regression</option>
                  <option value="identical">Identical</option>
                  <option value="pending">Pending</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] text-amber-400 mb-1">Old App (Left)</label>
                <input
                  type="text"
                  value={newLeftStatus}
                  onChange={(e) => setNewLeftStatus(e.target.value)}
                  placeholder="e.g. Basic 1m chart"
                  className="w-full text-xs bg-[#131722] border border-[#2a2e39] text-gray-100 rounded px-2 py-1.5 outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] text-emerald-400 mb-1">New App (Right)</label>
                <input
                  type="text"
                  value={newRightStatus}
                  onChange={(e) => setNewRightStatus(e.target.value)}
                  placeholder="e.g. Multi-interval + Pro tools"
                  className="w-full text-xs bg-[#131722] border border-[#2a2e39] text-gray-100 rounded px-2 py-1.5 outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={!newTitle.trim()}
              className="w-full py-1.5 px-3 bg-[#2962ff] hover:bg-[#1e53e5] disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-semibold rounded flex items-center justify-center gap-1.5 transition-all shadow-md"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Test Result
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
