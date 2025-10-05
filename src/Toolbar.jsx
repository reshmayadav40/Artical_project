import React from 'react';

const Toolbar = () => {
  return (
    <div className="flex gap-4 items-center border-b border-gray-200 pb-2 mb-2">
      <button className="p-2 hover:bg-gray-100 rounded" title="Bold">
        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M6 4h8a4 4 0 0 1 0 8H6zm0 8h9a4 4 0 0 1 0 8H6z"/></svg>
      </button>
      <button className="p-2 hover:bg-gray-100 rounded" title="Italic">
        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 4h-9M10 20h9M14 4l-4 16"/></svg>
      </button>
      <button className="p-2 hover:bg-gray-100 rounded" title="Bullet List">
        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="6" cy="7" r="2"/><circle cx="6" cy="12" r="2"/><circle cx="6" cy="17" r="2"/><line x1="10" y1="7" x2="20" y2="7"/><line x1="10" y1="12" x2="20" y2="12"/><line x1="10" y1="17" x2="20" y2="17"/></svg>
      </button>
      <button className="p-2 hover:bg-gray-100 rounded" title="Link">
        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 1 7 7l-1 1a5 5 0 0 1-7-7m4-4a5 5 0 0 0-7-7l-1 1a5 5 0 0 0 7 7"/></svg>
      </button>
    </div>
  );
};

export default Toolbar;
