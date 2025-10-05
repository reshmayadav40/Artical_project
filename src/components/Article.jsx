
import React, { useState } from "react";


const Article = ({ article, onUpdate }) => {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(0);
  const [comments, setComments] = useState([]);
  const [commentInput, setCommentInput] = useState("");
  const [shared, setShared] = useState(0);
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(article.title);
  const [editContent, setEditContent] = useState(article.content);

  const handleLike = () => {
    setLiked(l => {
      if (l) {
        setLikes(likes - 1);
        return false;
      } else {
        setLikes(likes + 1);
        return true;
      }
    });
  };
  const [shareMsg, setShareMsg] = useState("");
  const handleShare = async () => {
    setShared(shared + 1);
    // Copy article content as a shareable string (simulate link)
    try {
      const shareText = `Article: ${article.title}\nBy: ${article.author.name}\n${window.location.href}`;
      await navigator.clipboard.writeText(shareText);
      setShareMsg("Link copied!");
      setTimeout(() => setShareMsg(""), 1500);
    } catch {
      setShareMsg("Failed to copy");
      setTimeout(() => setShareMsg(""), 1500);
    }
  };
  const handleComment = (e) => {
    e.preventDefault();
    if (commentInput.trim()) {
      setComments([{ text: commentInput, date: new Date().toLocaleString() }, ...comments]);
      setCommentInput("");
    }
  };

  const handleEdit = () => setEditing(true);
  const handleCancel = () => {
    setEditing(false);
    setEditTitle(article.title);
    setEditContent(article.content);
  };
  const handleSave = () => {
    setEditing(false);
    if (onUpdate) {
      onUpdate({ ...article, title: editTitle, content: editContent });
    }
  };

  return (
    <div className="bg-gradient-to-br from-white via-blue-50 to-purple-100 shadow-xl rounded-2xl p-6 transition hover:scale-[1.01] hover:shadow-2xl duration-200">
      {article.cover && (
        <div className="w-full h-64 bg-gradient-to-br from-blue-200 via-purple-100 to-pink-100 flex items-center justify-center rounded-xl mb-4 shadow overflow-hidden">
          <img src={article.cover} alt="cover" className="w-full h-full object-contain" />
        </div>
      )}
      {editing ? (
        <>
          <input
            className="text-2xl sm:text-3xl font-extrabold mb-2 text-purple-700 w-full bg-white bg-opacity-60 rounded px-2 py-1 mb-2"
            value={editTitle}
            onChange={e => setEditTitle(e.target.value)}
          />
          <textarea
            className="prose max-w-none text-gray-900 mb-4 w-full min-h-[120px] bg-white bg-opacity-60 rounded px-2 py-1"
            value={editContent}
            onChange={e => setEditContent(e.target.value)}
          />
          <div className="flex gap-2 mb-4">
            <button onClick={handleSave} className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">Save</button>
            <button onClick={handleCancel} className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-400 transition">Cancel</button>
          </div>
        </>
      ) : (
        <>
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-2 text-purple-700">{article.title}</h2>
          <div className="flex items-center gap-3 mb-3">
            <img src={article.author.profilePic} alt={article.author.name} className="w-9 h-9 rounded-full border-2 border-purple-300" />
            <div>
              <div className="font-semibold text-gray-800">{article.author.name}</div>
              <div className="text-xs text-gray-500">{article.date}</div>
            </div>
          </div>
          <div className="prose max-w-none text-gray-900 mb-4">
            {article.content.split('\n').map((line, idx) => (
              <p key={idx}>{line}</p>
            ))}
          </div>
        </>
      )}
      <div className="flex gap-6 mt-4 border-t pt-4 border-gray-200 text-gray-600 items-center">
        <button
          onClick={handleLike}
          className={`flex items-center gap-1 font-semibold transition ${liked ? 'text-pink-600' : 'hover:text-pink-600'}`}
        >
          <span role="img" aria-label="like">{liked ? '💖' : '❤️'}</span> {liked ? 'Liked' : 'Like'} {likes > 0 && <span>{likes}</span>}
        </button>
        <button className="flex items-center gap-1 hover:text-blue-600 transition font-semibold">
          <span role="img" aria-label="comment">💬</span> Comment {comments.length > 0 && <span>{comments.length}</span>}
        </button>
        <button onClick={handleShare} className="flex items-center gap-1 hover:text-green-600 transition font-semibold relative">
          <span role="img" aria-label="share">🔗</span> Share {shared > 0 && <span>{shared}</span>}
          {shareMsg && (
            <span className="absolute left-1/2 -translate-x-1/2 top-full mt-1 text-xs bg-green-100 text-green-700 px-2 py-1 rounded shadow">{shareMsg}</span>
          )}
        </button>
        {!editing && (
          <button onClick={handleEdit} className="flex items-center gap-1 hover:text-yellow-600 transition font-semibold ml-auto">
            <span role="img" aria-label="edit">✏️</span> Edit
          </button>
        )}
      </div>
      {/* Comment input */}
      <form onSubmit={handleComment} className="flex gap-2 mt-4">
        <input
          type="text"
          className="flex-1 rounded-lg border border-purple-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-300"
          placeholder="Add a comment..."
          value={commentInput}
          onChange={e => setCommentInput(e.target.value)}
        />
        <button type="submit" className="bg-purple-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-purple-700 transition">Post</button>
      </form>
      {/* Comments list */}
      {comments.length > 0 && (
        <div className="mt-4 bg-purple-50 rounded-lg p-3">
          <div className="font-semibold text-purple-700 mb-2">Comments</div>
          <ul className="space-y-2">
            {comments.map((c, idx) => (
              <li key={idx} className="text-gray-800 text-sm flex flex-col">
                <span>{c.text}</span>
                <span className="text-xs text-gray-400">{c.date}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Article;
