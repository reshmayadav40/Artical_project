import React from 'react';

const CoverUpload = ({ article, setArticle }) => {
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const img = new window.Image();
        img.onload = () => {
          // Resize logic: max width 800px, preserve aspect ratio
          const MAX_WIDTH = 800;
          const scale = Math.min(1, MAX_WIDTH / img.width);
          const w = img.width * scale;
          const h = img.height * scale;
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          // Compress to JPEG, quality 0.7
          const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
          setArticle({ ...article, cover: dataUrl });
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col items-center mb-4">
      {article.cover ? (
        <div className="w-full h-64 bg-gradient-to-br from-blue-200 via-purple-100 to-pink-100 flex items-center justify-center rounded-lg shadow mb-2 overflow-hidden">
          <img
            src={article.cover}
            alt="Cover Preview"
            className="w-full h-full object-contain"
            style={{ background: 'transparent' }}
          />
        </div>
      ) : (
        <label className="w-full flex flex-col items-center justify-center border-2 border-dashed border-blue-300 rounded-lg p-6 cursor-pointer hover:border-blue-400 transition bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
          <span className="text-blue-500 mb-2">Click to upload a cover image (optional)</span>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageChange}
          />
        </label>
      )}
      {article.cover && (
        <button
          className="text-xs text-red-500 mt-1 hover:underline"
          onClick={() => setArticle({ ...article, cover: null })}
        >
          Remove cover image
        </button>
      )}
    </div>
  );
};

export default CoverUpload;
