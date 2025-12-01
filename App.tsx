import React, { useState } from 'react';
import { Search, Loader2, TrendingUp, ShieldCheck } from 'lucide-react';
import { SearchResult, ThinkingResult, Tab } from './types';
import { searchFirmData, analyzeFirmDeeply } from './services/geminiService';
import SearchResultCard from './components/SearchResultCard';
import AnalysisCard from './components/AnalysisCard';

const App: React.FC = () => {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<Tab>(Tab.OVERVIEW);
  
  // Data States
  const [searchResult, setSearchResult] = useState<SearchResult | null>(null);
  const [analysisResult, setAnalysisResult] = useState<ThinkingResult | null>(null);
  
  // Loading States
  const [isSearching, setIsSearching] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    setSearchResult(null);
    setAnalysisResult(null); // Reset analysis on new search
    setError(null);
    setActiveTab(Tab.OVERVIEW);

    try {
      const data = await searchFirmData(query);
      setSearchResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsSearching(false);
    }
  };

  const handleDeepAnalysis = async () => {
    if (!query || !searchResult) return;
    
    setIsAnalyzing(true);
    setActiveTab(Tab.ANALYSIS);
    
    try {
      // Pass the search text as context to the thinking model
      const result = await analyzeFirmDeeply(query, searchResult.text);
      setAnalysisResult(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Analysis failed');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800 to-slate-900 text-slate-100">
      
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-900/70 border-b border-slate-700">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-indigo-500" />
            <span className="font-bold text-xl tracking-tight">PropFirm<span className="text-indigo-400">Scout</span></span>
          </div>
          <div className="text-xs font-medium px-2 py-1 rounded bg-slate-800 text-slate-400 border border-slate-700">
            Powered by Gemini 2.5 & 3.0
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 md:py-12">
        
        {/* Search Hero */}
        <div className="text-center mb-10 md:mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 mb-4">
            Verify Before You Buy
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-8">
            Get real-time prices, reviews, payout proofs, and discounts for any Prop Trading Firm.
          </p>
          
          <form onSubmit={handleSearch} className="relative max-w-xl mx-auto">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search className={`w-5 h-5 ${isSearching ? 'text-indigo-400' : 'text-slate-500'}`} />
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter Prop Firm Name (e.g., FTMO, Funding Pips)"
              className="w-full pl-12 pr-4 py-4 bg-slate-800/80 border border-slate-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-white placeholder-slate-500 shadow-xl transition-all"
              disabled={isSearching}
            />
            <button
              type="submit"
              disabled={isSearching || !query.trim()}
              className="absolute right-2 top-2 bottom-2 px-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isSearching ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Search'}
            </button>
          </form>
        </div>

        {/* Content Area */}
        {(searchResult || isSearching) && (
          <div className="animate-fade-in-up">
            
            {/* Tabs */}
            <div className="flex justify-center mb-8">
              <div className="inline-flex bg-slate-800/50 p-1 rounded-xl border border-slate-700/50">
                <button
                  onClick={() => setActiveTab(Tab.OVERVIEW)}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    activeTab === Tab.OVERVIEW
                      ? 'bg-slate-700 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                  }`}
                >
                  <Search className="w-4 h-4" />
                  Overview
                </button>
                <button
                  onClick={() => {
                     setActiveTab(Tab.ANALYSIS);
                     if (!analysisResult && !isAnalyzing) {
                         handleDeepAnalysis();
                     }
                  }}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    activeTab === Tab.ANALYSIS
                      ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-500/20'
                      : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4" />
                  Deep Analysis
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-200 px-6 py-4 rounded-xl mb-6 text-center">
                {error}
              </div>
            )}

            {/* Tab Panels */}
            <div className="min-h-[400px]">
              {activeTab === Tab.OVERVIEW && (
                 searchResult || isSearching ? (
                   <SearchResultCard data={searchResult || { text: '', groundingSources: [] }} loading={isSearching} />
                 ) : null
              )}

              {activeTab === Tab.ANALYSIS && (
                <AnalysisCard 
                  data={analysisResult} 
                  loading={isAnalyzing} 
                  onAnalyze={handleDeepAnalysis}
                  hasSearchData={!!searchResult}
                />
              )}
            </div>
          </div>
        )}

      </main>
    </div>
  );
};

export default App;