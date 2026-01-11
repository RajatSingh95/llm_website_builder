import { useAppStore } from './stores/useAppStore';
import { TemplateSelector } from './components/TemplateSelector';
import { LivePreview } from './components/LivePreview';
import { ModificationChat } from './components/ModificationChat';
import { CodePanel } from './components/CodePanel';

function App() {
  const { selectedTemplate } = useAppStore();

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {/* Header (when template is selected) */}
      {selectedTemplate && (
        <header className="h-14 bg-white border-b border-slate-200 flex items-center px-6">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🏗️</span>
            <span className="font-semibold text-slate-900">LLM Website Builder</span>
          </div>
        </header>
      )}

      {/* Main Content */}
      {selectedTemplate ? (
        <div className="flex-1 flex overflow-hidden">
          <LivePreview />
          <ModificationChat />
        </div>
      ) : (
        <TemplateSelector />
      )}

      {/* Code Panel Modal */}
      <CodePanel />
    </div>
  );
}

export default App;
