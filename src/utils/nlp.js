import { parse } from 'papaparse';

const STOP_WORDS = new Set([
  'the', 'is', 'are', 'and', 'an', 'a', 'in', 'to', 'of', 'for', 'on', 'with', 'as', 'by', 'that', 'it', 'this',
  'was', 'be', 'at', 'or', 'from', 'which', 'an', 'not', 'have', 'has', 'but', 'were', 'they', 'we', 'you',
  'he', 'she', 'all', 'can', 'will', 'if', 'what', 'about', 'when', 'who', 'there', 'so', 'out', 'up', 'their',
  'your', 'more', 'some', 'than', 'into', 'them', 'could', 'would', 'should', 'very', 'just', 'any', 'my',
  'also', 'how', 'do', 'been', 'its', 'no', 'only', 'such', 'these', 'those', 'because', 'while', 'where',
  'after', 'before', 'between', 'during', 'since', 'until', 'through', 'under', 'over', 'over', 'most',
  'then', 'well', 'even', 'too', 'now', 'much', 'many', 'other', 'another', 'own', 'same', 'both', 'each',
  'few', 'several', 'every', 'all', 'half', 'none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven',
  'eight', 'nine', 'ten', 'first', 'second', 'third', 'last', 'next', 'yes', 'no', 'not', 'never', 'always'
]);

export function extractKeywords(text, minLength = 3) {
  if (!text || typeof text !== 'string') return [];
  
  const words = text
    .toLowerCase()
    .replace(/[^\w\s-]/g, ' ')
    .split(/\s+/)
    .filter(word => 
      word.length >= minLength && 
      !STOP_WORDS.has(word) &&
      !/^\d+$/.test(word)
    );
    
  return words;
}

export function processArticles(data, columns) {
  const contentColumn = columns.find(c => ['article', 'content', 'text', 'description'].includes(c.toLowerCase())) || columns[1] || columns[0];
  const titleColumn = columns.find(c => ['title', 'headline'].includes(c.toLowerCase())) || columns[0];

  let totalWords = 0;
  const articles = [];
  const keywordFreq = {};

  data.forEach((row, idx) => {
    const title = row[titleColumn] || `Article ${idx + 1}`;
    const content = row[contentColumn] || '';
    
    if (!content.trim()) return;

    const words = extractKeywords(content);
    totalWords += words.length;
    
    const uniqueWordsInArticle = [...new Set(words)];
    uniqueWordsInArticle.forEach(word => {
      keywordFreq[word] = (keywordFreq[word] || 0) + 1;
    });

    articles.push({
      id: `art-${idx}`,
      title,
      content,
      keywords: uniqueWordsInArticle
    });
  });

  const keywords = Object.entries(keywordFreq)
    .map(([word, freq]) => ({ text: word, value: freq }))
    .sort((a, b) => b.value - a.value);

  return {
    articles,
    keywords,
    totalWordsAnalyzed: totalWords
  };
}
