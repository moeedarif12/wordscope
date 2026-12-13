import React, { useMemo } from 'react';
import { useAppData } from '../context/AppDataContext';
import { useNavigate } from 'react-router-dom';
import WordCloud from 'react-wordcloud';

export default function KeywordExplorer() {
  const { keywords } = useAppData();
  const navigate = useNavigate();

  const handleWordClick = (word) => {
    navigate(`/articles?keyword=${encodeURIComponent(word.text)}`);
  };

  const options = {
    colors: ['#3b82f6', '#8b5cf6', '#60a5fa', '#a78bfa', '#93c5fd', '#c4b5fd'],
    enableTooltip: true,
    deterministic: true,
    fontFamily: 'Inter',
    fontSizes: [14, 64],
    fontStyle: 'normal',
    fontWeight: 'bold',
    padding: 2,
    rotations: 1,
    rotationAngles: [0, 0],
    scale: 'sqrt',
    transitionDuration: 500,
  };

  if (!keywords.length) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh]">
        <h2 className="text-xl text-gray-400">No keywords available. Please upload a CSV first.</h2>
      </div>
    );
  }

  // Render top 150 keywords to prevent clutter
  const cloudWords = keywords.slice(0, 150);

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">Keyword Explorer</h2>
          <p className="text-gray-400">Interactive word cloud of the most frequent terms across all articles.</p>
        </div>
      </div>

      <div className="bg-navy-800 border border-navy-700 rounded-2xl p-4 flex-1 min-h-[500px] shadow-sm">
        <div className="w-full h-full">
          <WordCloud 
            words={cloudWords} 
            options={options} 
            callbacks={{
              onWordClick: handleWordClick,
            }}
          />
        </div>
      </div>
      
      <p className="text-center text-sm text-gray-500">
        Click on any keyword to view articles containing it.
      </p>
    </div>
  );
}
