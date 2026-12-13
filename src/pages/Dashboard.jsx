import React from 'react';
import { useAppData } from '../context/AppDataContext';
import { useNavigate } from 'react-router-dom';
import { FileText, Tags, Fingerprint, Type, UploadCloud } from 'lucide-react';

export default function Dashboard() {
  const { articles, keywords, stats } = useAppData();
  const navigate = useNavigate();

  if (articles.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full max-w-lg mx-auto text-center space-y-6">
        <div className="w-20 h-20 bg-accent-blue/10 rounded-full flex items-center justify-center mb-4">
          <UploadCloud className="w-10 h-10 text-accent-blue" />
        </div>
        <h2 className="text-3xl font-bold text-white tracking-tight">Welcome to WordScope</h2>
        <p className="text-gray-400 text-lg">
          Upload a CSV file containing your articles to extract meaningful keywords, visualize trends, and explore your content library.
        </p>
        <button 
          onClick={() => navigate('/upload')}
          className="mt-4 px-6 py-3 bg-accent-blue hover:bg-blue-600 text-white font-medium rounded-lg shadow-lg shadow-blue-500/25 transition-all"
        >
          Upload Your First CSV
        </button>
      </div>
    );
  }

  const topKeywords = keywords.slice(0, 10);

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Articles" value={articles.length} icon={<FileText />} color="text-blue-400" bg="bg-blue-400/10" />
        <StatCard title="Extracted Keywords" value={stats.uniqueKeywords} icon={<Tags />} color="text-purple-400" bg="bg-purple-400/10" />
        <StatCard title="Unique Words Analyzed" value={stats.totalWords} icon={<Type />} color="text-emerald-400" bg="bg-emerald-400/10" />
        <StatCard title="Average per Article" value={Math.round(stats.uniqueKeywords / articles.length) || 0} icon={<Fingerprint />} color="text-amber-400" bg="bg-amber-400/10" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Keywords */}
        <div className="lg:col-span-2 bg-navy-800 border border-navy-700 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Top Extracted Keywords</h3>
            <button onClick={() => navigate('/keywords')} className="text-sm text-accent-blue hover:underline">View All</button>
          </div>
          <div className="flex flex-wrap gap-2">
            {topKeywords.map((kw, i) => (
              <div 
                key={kw.text} 
                onClick={() => navigate(`/articles?keyword=${encodeURIComponent(kw.text)}`)}
                className="cursor-pointer px-4 py-2 bg-navy-700 hover:bg-navy-600 border border-navy-600 rounded-xl flex items-center gap-2 transition-colors"
              >
                <span className="text-gray-200 font-medium">{kw.text}</span>
                <span className="text-xs bg-navy-900 text-gray-400 px-2 py-0.5 rounded-full">{kw.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Articles Preview */}
        <div className="bg-navy-800 border border-navy-700 rounded-2xl p-6 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Recent Articles</h3>
            <button onClick={() => navigate('/articles')} className="text-sm text-accent-blue hover:underline">Library</button>
          </div>
          <div className="space-y-4 flex-1">
            {articles.slice(0, 4).map(art => (
              <div key={art.id} className="border-b border-navy-700 pb-3 last:border-0 last:pb-0">
                <h4 className="text-gray-200 font-medium truncate">{art.title}</h4>
                <div className="flex flex-wrap gap-1 mt-2">
                  {art.keywords.slice(0, 3).map(kw => (
                    <span key={kw} className="text-[10px] uppercase tracking-wider text-accent-blue bg-accent-blue/10 px-1.5 py-0.5 rounded">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color, bg }) {
  return (
    <div className="bg-navy-800 border border-navy-700 rounded-2xl p-5 flex items-center gap-4">
      <div className={`p-3 rounded-xl ${bg} ${color}`}>
        {React.cloneElement(icon, { className: 'w-6 h-6' })}
      </div>
      <div>
        <p className="text-sm text-gray-400 font-medium mb-1">{title}</p>
        <p className="text-2xl font-bold text-white">{value.toLocaleString()}</p>
      </div>
    </div>
  );
}
