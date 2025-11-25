import React, { useState, useRef } from 'react';
import { Search, Sparkles, AlertCircle, ArrowRight, BookOpen, Pill, Stethoscope } from 'lucide-react';
import Layout from './components/Layout';
import LoadingSkeleton from './components/LoadingSkeleton';
import MarkdownRenderer from './components/MarkdownRenderer';
import { querySupplements } from './services/geminiService';
import { SearchResponse } from './types';

const App: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SearchResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  
  // Suggested queries for quick start
  const suggestions = [
    { text: "Creatina monohidrato", type: "supplement" },
    { text: "Protocolo para dormir mejor", type: "pathology" },
    { text: "Ansiedad y estrés", type: "pathology" },
    { text: "Vitamina D3 + K2", type: "supplement" },
  ];

  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) return;

    setLoading(true);
    setError(null);
    setHasSearched(true);
    setQuery(searchQuery);
    setResult(null);

    try {
      const data = await querySupplements(searchQuery);
      setResult(data);
    } catch (err) {
      setError("No pudimos procesar tu solicitud en este momento. Verifica tu conexión o intenta más tarde.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch(query);
    }
  };

  return (
    <Layout>
      {/* Hero Section (condensed if searched) */}
      <div className={`transition-all duration-500 ease-in-out flex flex-col items-center justify-center ${hasSearched ? 'py-4' : 'py-20'}`}>
        {!hasSearched && (
          <div className="text-center mb-10 animate-fade-in">
            <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide mb-4 inline-block">
              Ciencia y Salud
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
              Tu referencia de suplementos <br className="hidden md:block"/> basada en <span className="text-emerald-600">evidencia</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Investiga interacciones, dosis óptimas o encuentra protocolos para patologías específicas utilizando IA respaldada por estudios revisados por pares.
            </p>
          </div>
        )}

        {/* Search Bar */}
        <div className={`w-full max-w-2xl relative z-10 ${hasSearched ? '' : 'shadow-xl'}`}>
          <div className="relative group">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ej: 'Magnesio glicinato' o 'Suplementos para artrosis'..."
              className="w-full pl-12 pr-14 py-4 rounded-2xl border-2 border-slate-200 bg-white text-lg text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors" size={24} />
            
            <button 
              onClick={() => handleSearch(query)}
              disabled={loading || !query.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white p-2 rounded-xl transition-colors"
            >
              {loading ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <ArrowRight size={24} />
              )}
            </button>
          </div>
        </div>

        {/* Suggestions (only show if haven't searched) */}
        {!hasSearched && (
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {suggestions.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleSearch(item.text)}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-full text-slate-600 text-sm hover:border-emerald-300 hover:text-emerald-700 hover:bg-emerald-50 transition-all shadow-sm"
              >
                {item.type === 'supplement' ? <Pill size={14} /> : <Stethoscope size={14} />}
                {item.text}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Results Section */}
      <div className="max-w-4xl mx-auto">
        {error && (
          <div className="bg-red-50 border border-red-100 rounded-2xl p-6 flex items-start gap-4 mb-8">
            <AlertCircle className="text-red-500 flex-shrink-0 mt-1" size={24} />
            <div>
              <h3 className="font-semibold text-red-800">Error en la búsqueda</h3>
              <p className="text-red-600">{error}</p>
            </div>
          </div>
        )}

        {loading && <LoadingSkeleton />}

        {result && !loading && (
          <div className="animate-fade-in-up">
            {/* Main Content Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-8">
              <div className="bg-emerald-600 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2 text-white">
                  <Sparkles size={20} className="text-emerald-200" />
                  <span className="font-semibold tracking-wide">Análisis Científico Generado</span>
                </div>
                {result.sources.length > 0 && (
                  <div className="text-emerald-100 text-xs font-medium bg-emerald-700/50 px-2 py-1 rounded">
                    {result.sources.length} Fuentes encontradas
                  </div>
                )}
              </div>
              
              <div className="p-6 md:p-8">
                <MarkdownRenderer content={result.text} />
              </div>
            </div>

            {/* Sources Card */}
            {result.sources.length > 0 && (
              <div className="bg-slate-50 rounded-xl border border-slate-200 p-6">
                <h3 className="flex items-center gap-2 font-semibold text-slate-800 mb-4">
                  <BookOpen size={18} className="text-slate-500" />
                  Fuentes y Evidencia Consultada
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {result.sources.map((source, index) => (
                    <a
                      key={index}
                      href={source.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-3 p-3 rounded-lg bg-white border border-slate-200 hover:border-emerald-300 hover:shadow-md transition-all text-sm"
                    >
                      <div className="bg-slate-100 text-slate-500 group-hover:bg-emerald-100 group-hover:text-emerald-600 w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold flex-shrink-0 transition-colors">
                        {index + 1}
                      </div>
                      <div className="overflow-hidden">
                        <p className="font-medium text-slate-700 group-hover:text-emerald-700 truncate transition-colors">
                          {source.title}
                        </p>
                        <p className="text-slate-400 text-xs truncate">{source.uri}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default App;