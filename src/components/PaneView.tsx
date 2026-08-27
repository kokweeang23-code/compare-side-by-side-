import React, { useState, useRef } from 'react';
import {
  RotateCw,
  ExternalLink,
  Copy,
  Check,
  Maximize2,
  Minimize2,
  Globe,
  Loader2,
  AlertCircle,
  Sparkles,
  History,
} from 'lucide-react';
import { AppInstanceConfig } from '../types';

interface PaneViewProps {
  config: AppInstanceConfig;
  isMaximized: boolean;
  isDragging: boolean;
  onUpdateUrl: (url: string) => void;
  onReload: () => void;
  onToggleMaximize: () => void;
}

export const PaneView: React.FC<PaneViewProps> = ({
  config,
  isMaximized,
  isDragging,
  onUpdateUrl,
  onReload,
  onToggleMaximize,
}) => {
  const [copied, setCopied] = useState(false);
  const [inputUrl, setInputUrl] = useState(config.currentUrl);
  const [isEditingUrl, setIsEditingUrl] = useState(false);
  const [hasError, setHasError] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(config.currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let url = inputUrl.trim();
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'https://' + url;
    }
    onUpdateUrl(url);
    setIsEditingUrl(false);
    setHasError(false);
  };

  const handleResetUrl = () => {
    setInputUrl(config.defaultUrl);
    onUpdateUrl(config.defaultUrl);
    setIsEditingUrl(false);
    setHasError(false);
  };

  const isLeft = config.id === 'left';
  const badgeStyles = isLeft
    ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
    : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';

  return (
    <div
      id={`pane-container-${config.id}`}
      className="relative flex flex-col h-full w-full bg-[#131722] text-[#d1d4dc] overflow-hidden select-none"
    >
      {/* Pane Header */}
      <div
        id={`pane-header-${config.id}`}
        className="flex items-center justify-between px-3 py-2 bg-[#1e222d] border-b border-[#2a2e39] gap-2 shrink-0 z-10"
      >
        {/* Left: Badge & Name */}
        <div className="flex items-center gap-2 min-w-0">
          <div
            className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium border shrink-0 ${badgeStyles}`}
          >
            {isLeft ? (
              <History className="w-3.5 h-3.5" />
            ) : (
              <Sparkles className="w-3.5 h-3.5" />
            )}
            <span>{config.badgeLabel}</span>
          </div>

          <span className="text-xs font-semibold text-gray-200 truncate hidden sm:inline">
            {config.name}
          </span>
        </div>

        {/* Center: URL display or editable input */}
        <div className="flex-1 max-w-xl mx-2 min-w-0">
          {isEditingUrl ? (
            <form onSubmit={handleUrlSubmit} className="flex items-center">
              <input
                id={`url-input-${config.id}`}
                type="text"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                onBlur={() => {
                  setIsEditingUrl(false);
                  setInputUrl(config.currentUrl);
                }}
                autoFocus
                placeholder="https://..."
                className="w-full text-xs font-mono bg-[#131722] text-gray-100 border border-[#2962ff] rounded px-2 py-1 outline-none shadow-inner"
              />
            </form>
          ) : (
            <button
              id={`url-bar-btn-${config.id}`}
              onClick={() => {
                setInputUrl(config.currentUrl);
                setIsEditingUrl(true);
              }}
              title="Click to edit URL"
              className="w-full flex items-center justify-between px-2.5 py-1 rounded bg-[#131722]/80 hover:bg-[#131722] border border-[#2a2e39] text-xs font-mono text-gray-300 hover:text-white transition-all text-left group"
            >
              <div className="flex items-center gap-1.5 truncate">
                <Globe className="w-3 h-3 text-gray-500 group-hover:text-blue-400 shrink-0" />
                <span className="truncate">{config.currentUrl}</span>
              </div>
              <span className="text-[10px] text-gray-500 opacity-0 group-hover:opacity-100 shrink-0 ml-1">
                Edit
              </span>
            </button>
          )}
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-1 shrink-0">
          {/* Reset to default URL if changed */}
          {config.currentUrl !== config.defaultUrl && (
            <button
              id={`reset-url-btn-${config.id}`}
              onClick={handleResetUrl}
              title="Reset to default URL"
              className="p-1.5 rounded hover:bg-[#2a2e39] text-xs text-amber-400 hover:text-amber-300 transition-colors"
            >
              Default
            </button>
          )}

          {/* Copy URL */}
          <button
            id={`copy-url-btn-${config.id}`}
            onClick={handleCopyUrl}
            title={copied ? 'Copied!' : 'Copy URL'}
            className="p-1.5 rounded text-gray-400 hover:text-white hover:bg-[#2a2e39] transition-colors"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>

          {/* Reload Iframe */}
          <button
            id={`reload-pane-btn-${config.id}`}
            onClick={onReload}
            title="Reload Application"
            className="p-1.5 rounded text-gray-400 hover:text-white hover:bg-[#2a2e39] transition-colors"
          >
            <RotateCw
              className={`w-3.5 h-3.5 ${
                config.isLoading ? 'animate-spin text-blue-400' : ''
              }`}
            />
          </button>

          {/* Open in New Window / Tab */}
          <a
            id={`external-link-btn-${config.id}`}
            href={config.currentUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Open in new window / tab"
            className="p-1.5 rounded text-gray-400 hover:text-white hover:bg-[#2a2e39] transition-colors flex items-center"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          {/* Maximize / Restore Toggle */}
          <button
            id={`maximize-pane-btn-${config.id}`}
            onClick={onToggleMaximize}
            title={isMaximized ? 'Exit Focus View' : 'Focus this pane'}
            className={`p-1.5 rounded transition-colors ${
              isMaximized
                ? 'bg-[#2962ff] text-white hover:bg-[#2962ff]/80'
                : 'text-gray-400 hover:text-white hover:bg-[#2a2e39]'
            }`}
          >
            {isMaximized ? (
              <Minimize2 className="w-3.5 h-3.5" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Frame Body Area */}
      <div className="relative flex-1 w-full h-full bg-[#131722] overflow-hidden">
        {/* Transparent Drag Shield: prevents mouse events from getting swallowed by iframe when dragging the splitter */}
        {isDragging && (
          <div className="absolute inset-0 z-30 bg-transparent cursor-col-resize select-none" />
        )}

        {/* Loading Indicator */}
        {config.isLoading && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#131722]/80 backdrop-blur-[2px] transition-opacity">
            <Loader2 className="w-8 h-8 text-[#2962ff] animate-spin mb-2" />
            <p className="text-xs text-gray-400 font-medium">
              Loading {config.name}...
            </p>
          </div>
        )}

        {/* Iframe */}
        <iframe
          ref={iframeRef}
          key={config.key}
          src={config.currentUrl}
          title={config.name}
          className="w-full h-full border-0 bg-white"
          allow="accelerometer; autoplay; clipboard-read; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          sandbox="allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts allow-downloads"
          onError={() => setHasError(true)}
        />

        {/* Fallback Banner for restricted frames */}
        {hasError && (
          <div className="absolute bottom-4 left-4 right-4 z-20 p-3 rounded-lg bg-[#1e222d] border border-red-500/30 text-xs text-gray-300 shadow-xl flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
              <span>
                If the content is blocked by browser security or headers, open directly:
              </span>
            </div>
            <a
              href={config.currentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 bg-[#2962ff] hover:bg-[#1e53e5] text-white rounded font-medium flex items-center gap-1 text-xs shrink-0"
            >
              Launch Directly
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
