import { useState } from 'react';
import { useAppStore } from '../stores/useAppStore';

export function CodePanel() {
  const { currentCode, showCodePanel, toggleCodePanel } = useAppStore();
  const [copied, setCopied] = useState(false);

  if (!showCodePanel) return null;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(currentCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  }

  function handleDownload() {
    const blob = new Blob([currentCode], { type: 'text/javascript' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Component.jsx';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-8 bg-black/50 backdrop-blur-sm">
      <div className="bg-slate-900 rounded-2xl w-full max-w-4xl max-h-[80vh] flex flex-col overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700">
          <h2 className="text-lg font-semibold text-white">Generated Code</h2>
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white text-sm rounded-lg transition flex items-center gap-2"
            >
              {copied ? (
                <>
                  <span className="text-green-400">✓</span> Copied!
                </>
              ) : (
                <>
                  📋 Copy
                </>
              )}
            </button>
            <button
              onClick={handleDownload}
              className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white text-sm rounded-lg transition flex items-center gap-2"
            >
              ⬇ Download
            </button>
            <button
              onClick={toggleCodePanel}
              className="p-2 hover:bg-slate-700 text-slate-400 hover:text-white rounded-lg transition"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Code */}
        <div className="flex-1 overflow-auto p-6">
          <pre className="text-sm text-slate-300 font-mono whitespace-pre-wrap">
            <code>{currentCode}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
