import React, { useState } from 'react';
import Toolbar from './Toolbar';
import CoverUpload from './CoverUpload';


const EditorPage = ({ onPreview, article, setArticle, onPublish, publishWarning }) => {
  const handleChange = (e) => {
    setArticle({ ...article, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 py-10 px-2">
      <div className="w-full max-w-2xl bg-gradient-to-br from-white via-blue-50 to-purple-100 shadow-lg rounded-xl p-8 flex flex-col gap-6">
        {publishWarning && (
          <div className="mb-2 p-3 bg-red-100 text-red-700 rounded text-center font-semibold border border-red-300">
            {publishWarning}
          </div>
        )}
        <CoverUpload article={article} setArticle={setArticle} />
        <input
          className="text-3xl font-bold focus:outline-none w-full bg-transparent placeholder-gray-400 mb-2"
          type="text"
          name="title"
          placeholder="Article Title"
          value={article.title}
          onChange={handleChange}
        />
        <Toolbar />
        <textarea
          className="min-h-[200px] w-full resize-none focus:outline-none text-lg bg-transparent placeholder-gray-400"
          name="content"
          placeholder="Write your article..."
          value={article.content}
          onChange={handleChange}
        />
        <div className="flex justify-end gap-3 mt-4">
          <button
            className="px-6 py-2 rounded-lg bg-blue-600 text-white font-semibold shadow hover:bg-blue-700 transition"
            onClick={onPreview}
          >
            Preview
          </button>
          <button
            className="px-6 py-2 rounded-lg bg-blue-500 text-white font-semibold shadow hover:bg-blue-600 transition"
            onClick={onPublish}
            disabled={!article.title.trim() && !article.content.trim()}
          >
            Publish
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditorPage;
