import { useEffect, useState, useRef } from 'react';
import { useAppStore } from '../stores/useAppStore';

const VIEWPORT_SIZES = {
  desktop: { width: '100%', label: '💻 Desktop' },
  tablet: { width: '768px', label: '📱 Tablet' },
  mobile: { width: '375px', label: '📱 Mobile' },
} as const;

function createPreviewHtml(code: string): string {
  const componentMatch = code.match(/function\s+(\w+)/);
  const componentName = componentMatch ? componentMatch[1] : 'App';

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <script src="https://cdn.tailwindcss.com"><\/script>
  <script src="https://unpkg.com/react@18/umd/react.production.min.js"><\/script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"><\/script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"><\/script>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: system-ui, -apple-system, sans-serif; }
  </style>
</head>
<body>
  <div id="root"></div>
  <script type="text/babel">
    ${code}
    
    try {
      const root = ReactDOM.createRoot(document.getElementById('root'));
      root.render(React.createElement(${componentName}));
    } catch (e) {
      document.getElementById('root').innerHTML = '<div style="padding: 20px; color: red;">Error rendering component: ' + e.message + '</div>';
    }
  <\/script>
</body>
</html>`;
}

export function LivePreview() {
  const { currentCode, isStreaming, viewportSize, setViewportSize } = useAppStore();
  const [stableBlobUrl, setStableBlobUrl] = useState<string>('');
  const previousUrlRef = useRef<string>('');

  // Update stable blob URL only when we have complete code (not streaming)
  useEffect(() => {
    if (!currentCode || isStreaming) return;

    const html = createPreviewHtml(currentCode);
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    
    // Revoke previous URL
    if (previousUrlRef.current) {
      URL.revokeObjectURL(previousUrlRef.current);
    }
    
    previousUrlRef.current = url;
    setStableBlobUrl(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [currentCode, isStreaming]);

  if (!currentCode && !stableBlobUrl) {
    return (
      <div className="flex-1 flex items-center justify-center bg-slate-100 text-slate-400">
        <div className="text-center">
          <div className="text-6xl mb-4">👀</div>
          <p>Select a template to see the preview</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-slate-100">
      {/* Viewport Controls */}
      <div className="flex items-center justify-center gap-2 p-3 bg-white border-b border-slate-200">
        {Object.entries(VIEWPORT_SIZES).map(([key, value]) => (
          <button
            key={key}
            onClick={() => setViewportSize(key as keyof typeof VIEWPORT_SIZES)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
              viewportSize === key
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {value.label}
          </button>
        ))}
      </div>

      {/* Preview Area */}
      <div className="flex-1 flex items-start justify-center p-6 overflow-auto">
        <div 
          className="bg-white shadow-2xl rounded-lg overflow-hidden transition-all duration-300 relative"
          style={{ 
            width: VIEWPORT_SIZES[viewportSize].width,
            maxWidth: '100%',
            height: viewportSize === 'desktop' ? '100%' : 'auto',
            minHeight: viewportSize === 'desktop' ? 'auto' : '600px',
          }}
        >
          {/* Iframe Preview */}
          <iframe
            src={stableBlobUrl}
            className={`w-full h-full min-h-[600px] border-0 transition-all duration-300 ${
              isStreaming ? 'blur-sm scale-[0.99]' : ''
            }`}
            sandbox="allow-scripts allow-same-origin"
            title="Preview"
          />

          {/* Processing Overlay */}
          {isStreaming && (
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px] flex items-center justify-center">
              <div className="bg-white rounded-2xl p-8 shadow-2xl flex flex-col items-center gap-4 animate-fade-in">
                {/* Animated spinner */}
                <div className="relative w-16 h-16">
                  <div className="absolute inset-0 rounded-full border-4 border-purple-200"></div>
                  <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-purple-600 animate-spin"></div>
                  <div className="absolute inset-2 rounded-full border-4 border-transparent border-t-pink-500 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '0.8s' }}></div>
                </div>
                
                {/* Text */}
                <div className="text-center">
                  <p className="text-lg font-semibold text-slate-900">Generating changes...</p>
                  <p className="text-sm text-slate-500 mt-1">AI is modifying your template</p>
                </div>

                {/* Progress dots */}
                <div className="flex gap-1.5">
                  <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add keyframe animation */}
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fade-in 0.2s ease-out;
        }
      `}</style>
    </div>
  );
}
