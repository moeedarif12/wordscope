import React, { createContext, useContext, useState } from 'react';
import { parse } from 'papaparse';
import { processArticles } from '../utils/nlp';

const AppDataContext = createContext();

export function AppDataProvider({ children }) {
  const [articles, setArticles] = useState([]);
  const [keywords, setKeywords] = useState([]);
  const [stats, setStats] = useState({ totalWords: 0, uniqueKeywords: 0 });
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);

  const processCsvFile = (file) => {
    setIsProcessing(true);
    setError(null);
    
    parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          if (!results.data || results.data.length === 0) {
            throw new Error("The uploaded CSV file is empty.");
          }
          
          const columns = results.meta.fields || Object.keys(results.data[0]);
          if (!columns.length) {
            throw new Error("Could not detect columns in the CSV.");
          }

          const processed = processArticles(results.data, columns);
          
          if (processed.articles.length === 0) {
            throw new Error("No valid article content found in the CSV.");
          }

          setArticles(processed.articles);
          setKeywords(processed.keywords);
          setStats({
            totalWords: processed.totalWordsAnalyzed,
            uniqueKeywords: processed.keywords.length
          });
        } catch (err) {
          setError(err.message);
        } finally {
          setIsProcessing(false);
        }
      },
      error: (err) => {
        setError("Failed to parse CSV: " + err.message);
        setIsProcessing(false);
      }
    });
  };

  const clearData = () => {
    setArticles([]);
    setKeywords([]);
    setStats({ totalWords: 0, uniqueKeywords: 0 });
    setError(null);
  };

  return (
    <AppDataContext.Provider value={{
      articles, keywords, stats, isProcessing, error,
      processCsvFile, clearData
    }}>
      {children}
    </AppDataContext.Provider>
  );
}

export const useAppData = () => useContext(AppDataContext);
