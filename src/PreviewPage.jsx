import React from 'react';


const PreviewPage = ({ article, author, onPublish, publishWarning }) => {
  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-50 py-10 px-2">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-xl p-8 flex flex-col gap-6">
        {publishWarning && (
          <div className="mb-2 p-3 bg-red-100 text-red-700 rounded text-center font-semibold border border-red-300">
            {publishWarning}
          </div>
        )}
        {article.cover && (
          <img
            src={article.cover}
            alt="Cover"
            className="w-full max-h-64 object-cover rounded-lg shadow mb-2"
          />
        )}
        <h1 className="text-3xl font-bold mb-2">{article.title}</h1>
        <div className="flex items-center gap-3 mb-4">
          <img
            src={author.profilePic}
            alt={author.name}
            className="w-10 h-10 rounded-full object-cover border"
          />
          <div>
            <div className="font-semibold text-gray-800">{author.name}</div>
            <div className="text-xs text-gray-500">{author.date}</div>
          </div>
        </div>
        <div className="prose prose-lg max-w-none text-gray-900">
          {article.content.split('\n').map((line, idx) => (
            <p key={idx}>{line}</p>
          ))}
        </div>
        <div className="flex gap-6 mt-8 border-t pt-4 border-gray-200 text-gray-500">
          <button className="flex items-center gap-1 hover:text-blue-600 transition">
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 21C12 21 4 13.5 4 8.5C4 5.5 6.5 3 9.5 3C11.24 3 12 4.5 12 4.5C12 4.5 12.76 3 14.5 3C17.5 3 20 5.5 20 8.5C20 13.5 12 21 12 21Z"/></svg>
            Like
          </button>
          <button className="flex items-center gap-1 hover:text-blue-600 transition">
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"/></svg>
            Comment
          </button>
          <button className="flex items-center gap-1 hover:text-blue-600 transition">
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>
            Share
          </button>
        </div>
        <button
          className="mt-6 px-6 py-2 rounded-lg bg-blue-600 text-white font-semibold shadow hover:bg-blue-700 transition self-end"
          onClick={onPublish}
        >
          Publish
        </button>
      </div>
    </div>
  );
};

export default PreviewPage;
