import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Upload from './pages/Upload';
import KeywordExplorer from './pages/KeywordExplorer';
import ArticleExplorer from './pages/ArticleExplorer';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="upload" element={<Upload />} />
        <Route path="keywords" element={<KeywordExplorer />} />
        <Route path="articles" element={<ArticleExplorer />} />
      </Route>
    </Routes>
  );
}
