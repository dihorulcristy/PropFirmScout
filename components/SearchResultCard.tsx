import React from 'react';
import ReactMarkdown from 'react-markdown';
import { SearchResult } from '../types';
import { ExternalLink, DollarSign, Star, Tag, Award } from 'lucide-react';

interface Props {
  data: SearchResult;
  loading: boolean;
}

const SearchResultCard: React.FC<Props> = ({ data, loading }) => {
  if (loading) {
    return (
      <div className="w-full bg-slate-800/50 rounded-xl p-6 border border-slate-700 shadow-lg animate-pulse">
        <div className="h-6 bg-slate-700 rounded w-1/3 mb-4"></div>
        <div className="h-4 bg-slate-700 rounded w-full mb-2"></div>
        <div className="h-4 bg-slate-700 rounded w-5/6 mb-2"></div>
        <div className="h-4 bg-slate-700 rounded w-4/6 mb-8"></div>
        <div className="h-32 bg-slate-700 rounded w-full"></div>
      </div>
    );
  }

  if (!data.text) return null;

  // Function to process markdown text and inject custom styling
  const renderMarkdown = (content: string) => {
    // Basic Markdown rendering setup (simplified for this example)
    // In a real app, use a library like 'react-markdown'
    return (
        <div className="prose prose-invert prose-slate max-w-none">
            {content.split('\n').map((line, idx) => {
                if (line.startsWith('## ')) {
                    const title = line.replace('## ', '');
                    let Icon = Star;
                    if (title.toLowerCase().includes('price')) Icon = DollarSign;
                    if (title.toLowerCase().includes('discount') || title.toLowerCase().includes('promo')) Icon = Tag;
                    if (title.toLowerCase().includes('payout') || title.toLowerCase().includes('proof')) Icon = Award;
                    
                    return (
                        <h2 key={idx} className="flex items-center gap-2 text-xl font-bold text-indigo-400 mt-6 mb-3 border-b border-slate-700 pb-2">
                            <Icon className="w-5 h-5" />
                            {title}
                        </h2>
                    );
                }
                if (line.startsWith('**') && line.endsWith('**')) {
                    return <h3 key={idx} className="text-lg font-semibold text-white mt-4 mb-2">{line.replace(/\*\*/g, '')}</h3>;
                }
                if (line.trim().startsWith('- ')) {
                    return <li key={idx} className="ml-4 text-slate-300 list-disc marker:text-indigo-500 mb-1">{line.replace('- ', '')}</li>;
                }
                 if (line.trim() === '') {
                    return <br key={idx} />;
                }
                return <p key={idx} className="text-slate-300 mb-2 leading-relaxed">{line}</p>;
            })}
        </div>
    )
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-800 rounded-xl p-6 md:p-8 border border-slate-700 shadow-xl overflow-hidden">
        {/* Render the processed markdown */}
        {renderMarkdown(data.text)}
      </div>

      {/* Sources Section */}
      {data.groundingSources.length > 0 && (
        <div className="bg-slate-900/50 rounded-xl p-6 border border-slate-800">
          <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">Sources Verified</h3>
          <div className="flex flex-wrap gap-2">
            {data.groundingSources.map((source, index) => (
              <a
                key={index}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-indigo-500 text-xs text-slate-300 hover:text-white rounded-full transition-all duration-200 truncate max-w-[200px]"
                title={source.title}
              >
                <ExternalLink className="w-3 h-3 flex-shrink-0" />
                <span className="truncate">{source.title}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchResultCard;