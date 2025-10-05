

import React, { useState, useEffect } from 'react';
import EditorPage from './EditorPage';
import PreviewPage from './PreviewPage';
import PublishedArticles from './PublishedArticles';



export default function App() {
  const [showPreview, setShowPreview] = useState(false);
  const [article, setArticle] = useState({
    title: '',
    content: '',
    cover: null,
  });
  const [published, setPublished] = useState([]);
  const [view, setView] = useState('editor'); // 'editor' or 'published'
  const [publishWarning, setPublishWarning] = useState("");

  // Example author info (could be dynamic)
  const author = {
    name: 'Jane Doe',
    profilePic: 'https://randomuser.me/api/portraits/women/44.jpg',
    date: new Date().toLocaleDateString(),
  };

  useEffect(() => {
    const stored = localStorage.getItem('published-articles');
    if (stored) setPublished(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem('published-articles', JSON.stringify(published));
  }, [published]);

  const handlePublish = () => {
    setPublishWarning("");
    if (!article.title.trim() && !article.content.trim()) return;
    try {
      setPublished([
        {
          ...article,
          author,
          date: new Date().toLocaleString(),
          id: Date.now(),
        },
        ...published,
      ]);
      setArticle({ title: '', content: '', cover: null });
      setShowPreview(false);
    } catch (e) {
      setPublishWarning("Failed to publish: storage quota exceeded. Try removing some articles or using smaller images.");
    }
  };

  return (
    <div className="font-sans min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="w-full bg-white shadow flex items-center px-6 py-3 mb-6">
        <div className="flex-1 text-xl font-bold text-blue-700">Article Writer</div>
        <button
          className={`mr-4 text-gray-700 hover:text-blue-600 font-medium ${view === 'editor' ? 'underline' : ''}`}
          onClick={() => setView('editor')}
        >
          Editor
        </button>
        <button
          className={`text-gray-700 hover:text-blue-600 font-medium ${view === 'published' ? 'underline' : ''}`}
          onClick={() => setView('published')}
        >
          Published Articles
        </button>
      </nav>
      {view === 'editor' && (
        <>
          <div className="transition-all duration-500">
            {showPreview ? (
              <PreviewPage
                article={article}
                author={author}
                onPublish={handlePublish}
                publishWarning={publishWarning}
              />
            ) : (
              <EditorPage
                article={article}
                setArticle={setArticle}
                onPreview={() => setShowPreview(true)}
                onPublish={handlePublish}
                publishWarning={publishWarning}
              />
            )}
          </div>
          {showPreview && (
            <button
              className="fixed top-6 left-6 px-4 py-2 bg-white shadow rounded-lg text-blue-600 font-semibold hover:bg-blue-50 transition"
              onClick={() => setShowPreview(false)}
            >
              ← Back to Edit
            </button>
          )}
        </>
      )}
      {view === 'published' && <PublishedArticles />}
    </div>
  );
}