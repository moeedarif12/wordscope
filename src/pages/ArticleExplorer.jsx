import React, { useState, useMemo } from 'react';
import { useAppData } from '../context/AppDataContext';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, X } from 'lucide-react';

export default function ArticleExplorer() {
  const { articles } = useAppData();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [searchTerm, setSearchTerm] = useState('');
  const keywordFilter = searchParams.get('keyword');

  const filteredArticles = useMemo(() => {
    return articles.filter(art => {
      const matchesSearch = searchTerm 
        ? art.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
          art.content.toLowerCase().includes(searchTerm.toLowerCase())
        : true;
        
      const matchesKeyword = keywordFilter
        ? art.keywords.includes(keywordFilter) || art.content.toLowerCase().includes(keywordFilter.toLowerCase())
        : true;

      return matchesSearch && matchesKeyword;
    });
  }, [articles, searchTerm, keywordFilter]);

  const clearKeyword = () => {
    searchParams.delete('keyword');
    setSearchParams(searchParams);
  };

  if (!articles.length) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh]">
        <h2 className="text-xl text-gray-400">No articles available. Please upload a CSV first.</h2>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">Article Library</h2>
          <p className="text-gray-400">Browse, search, and filter your uploaded content.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-navy-800 border border-navy-700 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-accent-blue text-gray-100 w-full md:w-64 transition-colors"
            />
          </div>
        </div>
      </div>

      {keywordFilter && (
        <div className="flex items-center gap-2 mb-4">
          <span className="text-sm text-gray-400">Filtered by keyword:</span>
          <div className="flex items-center gap-1.5 px-3 py-1 bg-accent-purple/20 text-accent-purple border border-accent-purple/30 rounded-full text-sm font-medium">
            <Filter className="w-3.5 h-3.5" />
            {keywordFilter}
            <button onClick={clearKeyword} className="ml-1 hover:text-white transition-colors rounded-full p-0.5 hover:bg-accent-purple/40">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      <div className="text-sm text-gray-400 pb-2 border-b border-navy-700">
        Showing {filteredArticles.length} of {articles.length} articles
      </div>

      <div className="space-y-4">
        {filteredArticles.map(art => (
          <div key={art.id} className="bg-navy-800 border border-navy-700 p-5 rounded-2xl hover:border-navy-600 transition-colors shadow-sm">
            <h3 className="text-lg font-semibold text-white mb-2">{art.title}</h3>
            
            <p className="text-gray-300 text-sm line-clamp-3 mb-4 leading-relaxed">
              {art.content}
            </p>
            
            <div className="flex flex-wrap gap-1.5 mt-auto pt-3 border-t border-navy-700/50">
              {art.keywords.slice(0, 10).map(kw => (
                <span 
                  key={kw} 
                  className={`text-[11px] uppercase tracking-wider px-2 py-1 rounded-md font-medium
                    ${keywordFilter && kw === keywordFilter 
                      ? 'bg-accent-purple text-white' 
                      : 'bg-navy-700 text-gray-400 hover:text-gray-200 hover:bg-navy-600 cursor-pointer'}
                  `}
                  onClick={() => {
                    if (kw !== keywordFilter) {
                      setSearchParams({ keyword: kw });
                    }
                  }}
                >
                  {kw}
                </span>
              ))}
              {art.keywords.length > 10 && (
                <span className="text-[11px] uppercase tracking-wider px-2 py-1 rounded-md font-medium bg-transparent text-gray-500">
                  +{art.keywords.length - 10} more
                </span>
              )}
            </div>
          </div>
        ))}
        
        {filteredArticles.length === 0 && (
          <div className="text-center py-12 text-gray-400 bg-navy-800/50 rounded-2xl border border-dashed border-navy-700">
            No articles match your search criteria.
          </div>
        )}
      </div>
    </div>
  );
}
