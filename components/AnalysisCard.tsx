import React from 'react';
import { ThinkingResult } from '../types';
import { BrainCircuit, ShieldAlert, CheckCircle, AlertTriangle } from 'lucide-react';
import ThinkingIndicator from './ThinkingIndicator';

interface Props {
  data: ThinkingResult | null;
  loading: boolean;
  onAnalyze: () => void;
  hasSearchData: boolean;
}

const AnalysisCard: React.FC<Props> = ({ data, loading, onAnalyze, hasSearchData }) => {
  
  if (loading) {
    return <ThinkingIndicator />;
  }

  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center p-12 bg-slate-800/30 rounded-xl border-2 border-dashed border-slate-700">
        <BrainCircuit className="w-16 h-16 text-slate-600 mb-4" />
        <h3 className="text-xl font-semibold text-white mb-2">Deep Risk Analysis</h3>
        <p className="text-slate-400 text-center max-w-md mb-6">
          Use Gemini 3 Pro's thinking capabilities to analyze the business model, hidden risks, and long-term sustainability of this firm.
        </p>
        <button
          onClick={onAnalyze}
          disabled={!hasSearchData}
          className={`px-6 py-3 rounded-lg font-medium transition-all transform hover:scale-105 ${
            hasSearchData 
              ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/25' 
              : 'bg-slate-700 text-slate-500 cursor-not-allowed'
          }`}
        >
          {hasSearchData ? "Run Deep Analysis" : "Search for a firm first"}
        </button>
      </div>
    );
  }

  // Simple formatter for the analysis text
  return (
    <div className="bg-slate-800 rounded-xl p-6 md:p-8 border border-indigo-500/30 shadow-2xl relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-indigo-500/20 rounded-lg">
                    <BrainCircuit className="w-6 h-6 text-indigo-400" />
                </div>
                <h2 className="text-xl font-bold text-white">AI Risk Analyst Report</h2>
            </div>

            <div className="prose prose-invert prose-indigo max-w-none">
                 {data.text.split('\n').map((line, idx) => {
                    // Headings
                    if (line.startsWith('## ') || line.startsWith('### ')) {
                        const isMajor = line.startsWith('## ');
                        return (
                            <h3 key={idx} className={`${isMajor ? 'text-lg text-indigo-300 mt-6 border-b border-slate-700/50 pb-2' : 'text-base text-white mt-4'} font-bold mb-2`}>
                                {line.replace(/#/g, '').trim()}
                            </h3>
                        );
                    }
                    // Lists
                    if (line.trim().startsWith('-') || line.trim().startsWith('*')) {
                         // Check for sentiment markers to add icons
                         let Icon = null;
                         if (line.toLowerCase().includes('risk') || line.toLowerCase().includes('danger')) Icon = AlertTriangle;
                         if (line.toLowerCase().includes('safe') || line.toLowerCase().includes('good')) Icon = CheckCircle;
                         
                         return (
                            <div key={idx} className="flex gap-2 mb-2 items-start text-slate-300">
                                <span className="mt-1.5 min-w-[6px] h-[6px] rounded-full bg-slate-500"></span>
                                <span className={Icon ? 'text-white' : ''}>{line.replace(/^[-*]\s/, '')}</span>
                            </div>
                         );
                    }
                    // Bold paragraphs
                    if (line.startsWith('**')) {
                        return <p key={idx} className="font-semibold text-white mt-3 mb-1">{line.replace(/\*\*/g, '')}</p>
                    }
                    if (line.trim() === "") return <div key={idx} className="h-2"></div>;

                    return <p key={idx} className="text-slate-300 leading-relaxed mb-2">{line}</p>;
                })}
            </div>
        </div>
    </div>
  );
};

export default AnalysisCard;