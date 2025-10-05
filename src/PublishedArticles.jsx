
import Article from './components/Article';
import React, { useEffect, useState } from 'react';

const PublishedArticles = () => {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('published-articles');
    if (stored) setArticles(JSON.parse(stored));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 py-10 px-2 flex flex-col items-center">
      <div className="w-full max-w-2xl">
        <h1 className="text-3xl font-bold mb-6 text-purple-700">Published Articles</h1>
        {articles.length === 0 ? (
          <div className="text-gray-500 text-lg">No articles published yet.</div>
        ) : (
          <div className="flex flex-col gap-8">
            {articles.map((art, idx) => (
              <Article
                key={art.id}
                article={art}
                onUpdate={updated => {
                  const newArticles = [...articles];
                  newArticles[idx] = updated;
                  setArticles(newArticles);
                  localStorage.setItem('published-articles', JSON.stringify(newArticles));
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PublishedArticles;
