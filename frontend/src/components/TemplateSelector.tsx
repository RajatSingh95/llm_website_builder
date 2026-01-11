import { useEffect, useState } from 'react';
import { useAppStore } from '../stores/useAppStore';
import { fetchTemplates, fetchTemplateWithCode } from '../services/api';
import type { Template } from '../types';

const categoryColors: Record<string, string> = {
  landing: 'bg-purple-100 text-purple-700',
  dashboard: 'bg-blue-100 text-blue-700',
  portfolio: 'bg-amber-100 text-amber-700',
  ecommerce: 'bg-green-100 text-green-700',
  form: 'bg-pink-100 text-pink-700',
};

const categoryIcons: Record<string, string> = {
  landing: '🚀',
  dashboard: '📊',
  portfolio: '🎨',
  ecommerce: '🛒',
  form: '📝',
};

export function TemplateSelector() {
  const { templates, setTemplates, selectTemplate, selectedTemplate } = useAppStore();
  const [isLoading, setIsLoading] = useState(true);
  const [loadingTemplateId, setLoadingTemplateId] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>('all');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadTemplates();
  }, []);

  async function loadTemplates() {
    try {
      setIsLoading(true);
      const data = await fetchTemplates();
      setTemplates(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load templates');
    } finally {
      setIsLoading(false);
    }
  }

  async function handleSelectTemplate(template: Template) {
    try {
      setLoadingTemplateId(template.id);
      const fullTemplate = await fetchTemplateWithCode(template.id);
      selectTemplate(fullTemplate, fullTemplate.code || '');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load template');
    } finally {
      setLoadingTemplateId(null);
    }
  }

  const filteredTemplates = filter === 'all' 
    ? templates 
    : templates.filter(t => t.category === filter);

  const categories = ['all', ...new Set(templates.map(t => t.category))];

  if (selectedTemplate) {
    return null; // Hide selector when template is selected
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">
            Choose a Template
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Select a starter template and customize it with natural language. 
            Just describe what you want, and watch the magic happen.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filter === cat
                  ? 'bg-white text-slate-900'
                  : 'bg-slate-700/50 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {cat === 'all' ? 'All Templates' : cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        {/* Error State */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 mb-8 text-center">
            <p className="text-red-400">{error}</p>
            <button 
              onClick={loadTemplates}
              className="mt-2 text-red-300 underline hover:text-red-200"
            >
              Try again
            </button>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-slate-800/50 rounded-2xl overflow-hidden animate-pulse">
                <div className="h-48 bg-slate-700/50" />
                <div className="p-6">
                  <div className="h-4 bg-slate-700/50 rounded w-1/4 mb-3" />
                  <div className="h-6 bg-slate-700/50 rounded w-3/4 mb-2" />
                  <div className="h-4 bg-slate-700/50 rounded w-full" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Templates Grid */}
        {!isLoading && filteredTemplates.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTemplates.map((template) => (
              <button
                key={template.id}
                onClick={() => handleSelectTemplate(template)}
                disabled={loadingTemplateId === template.id}
                className="group bg-slate-800/50 hover:bg-slate-800 rounded-2xl overflow-hidden text-left transition-all hover:scale-[1.02] hover:shadow-xl hover:shadow-purple-500/10 border border-slate-700/50 hover:border-purple-500/30 disabled:opacity-70 disabled:cursor-wait"
              >
                {/* Thumbnail */}
                <div className="h-48 bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center text-6xl relative">
                  {categoryIcons[template.category] || '📄'}
                  {loadingTemplateId === template.id && (
                    <div className="absolute inset-0 bg-slate-900/80 flex items-center justify-center">
                      <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
                    </div>
                  )}
                </div>
                
                {/* Content */}
                <div className="p-6">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-3 ${categoryColors[template.category]}`}>
                    {template.category}
                  </span>
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-purple-300 transition">
                    {template.name}
                  </h3>
                  <p className="text-slate-400 text-sm line-clamp-2">
                    {template.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && filteredTemplates.length === 0 && !error && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📭</div>
            <h3 className="text-xl font-medium text-white mb-2">No templates found</h3>
            <p className="text-slate-400">Try selecting a different category</p>
          </div>
        )}
      </div>
    </div>
  );
}
