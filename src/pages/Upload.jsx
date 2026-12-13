import React, { useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppData } from '../context/AppDataContext';
import { UploadCloud, File, AlertCircle, Loader2 } from 'lucide-react';

export default function Upload() {
  const { processCsvFile, isProcessing, error, articles } = useAppData();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleProcess(file);
    }
  };

  const handleProcess = (file) => {
    if (!file.name.endsWith('.csv')) {
      alert("Please upload a valid .csv file");
      return;
    }
    processCsvFile(file);
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    const file = e.dataTransfer.files[0];
    if (file) {
      handleProcess(file);
    }
  }, []);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  // Redirect to dashboard if successful upload
  React.useEffect(() => {
    if (articles.length > 0 && !isProcessing && !error) {
      navigate('/');
    }
  }, [articles.length, isProcessing, error, navigate]);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Upload Articles</h2>
        <p className="text-gray-400">Upload a CSV file containing your articles to begin analysis. The file should have columns like 'title' and 'content' or 'article'.</p>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/50 p-4 rounded-xl flex items-start gap-3 text-red-200">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-red-100">Upload Failed</h4>
            <p className="text-sm">{error}</p>
          </div>
        </div>
      )}

      <div 
        className="border-2 border-dashed border-navy-600 rounded-3xl p-12 bg-navy-800/50 hover:bg-navy-800 transition-colors flex flex-col items-center justify-center text-center cursor-pointer group relative"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={() => fileInputRef.current?.click()}
      >
        <input 
          type="file" 
          accept=".csv" 
          className="hidden" 
          ref={fileInputRef} 
          onChange={handleFileChange}
        />
        
        {isProcessing ? (
          <div className="flex flex-col items-center gap-4 py-8">
            <Loader2 className="w-12 h-12 text-accent-blue animate-spin" />
            <h3 className="text-xl font-semibold text-white">Analyzing Articles...</h3>
            <p className="text-gray-400">Extracting keywords and calculating frequencies</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 py-8">
            <div className="w-20 h-20 bg-navy-700 group-hover:bg-navy-600 rounded-full flex items-center justify-center transition-colors">
              <UploadCloud className="w-10 h-10 text-accent-blue" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white mb-1">Click to browse or drag and drop</h3>
              <p className="text-gray-400 text-sm">Supports CSV files</p>
            </div>
          </div>
        )}
      </div>

      <div className="bg-navy-800 border border-navy-700 p-6 rounded-2xl">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4">Supported CSV Format</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-300">
            <thead className="text-xs uppercase bg-navy-900 border-b border-navy-700">
              <tr>
                <th className="px-4 py-3 font-medium">title (optional)</th>
                <th className="px-4 py-3 font-medium">content / article (required)</th>
                <th className="px-4 py-3 font-medium">date (optional)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-navy-700/50">
                <td className="px-4 py-3">"AI Revolution"</td>
                <td className="px-4 py-3 font-mono text-gray-400 truncate max-w-xs">"Artificial intelligence is changing the way we..."</td>
                <td className="px-4 py-3">"2026-05-12"</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
