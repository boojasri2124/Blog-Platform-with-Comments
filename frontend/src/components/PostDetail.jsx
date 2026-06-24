import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token, user } = useContext(AuthContext);

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentContent, setCommentContent] = useState('');
  
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');

  const fetchData = async () => {
    try {
      const postRes = await axios.get(`http://localhost:5000/api/posts/${id}`);
      setPost(postRes.data);
      setEditTitle(postRes.data.title);
      setEditContent(postRes.data.content);

      const commentsRes = await axios.get(`http://localhost:5000/api/comments/${id}`);
      setComments(commentsRes.data);
    } catch (err) {
      console.error('Error fetching data:', err);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        `http://localhost:5000/api/comments/${id}`,
        { content: commentContent },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCommentContent('');
      fetchData();
    } catch (err) {
      alert('Failed to add comment.');
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `http://localhost:5000/api/posts/${id}`,
        { title: editTitle, content: editContent },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setIsEditing(false);
      fetchData();
    } catch (err) {
      alert('Failed to update post.');
    }
  };

  const handleDeletePost = async () => {
    if (!window.confirm('Are you sure you want to delete this blog post?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/posts/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      navigate('/');
    } catch (err) {
      alert('Failed to delete post.');
    }
  };

  if (!post) return <div className="text-center py-12 text-slate-400 font-medium">Loading story data streams...</div>;

  return (
    <div className="max-w-3xl mx-auto px-4">
      <Link to="/" className="text-sm font-medium text-slate-500 hover:text-slate-800 mb-6 inline-block">← Back to dashboard feed</Link>
      
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200/60 mb-8">
        {isEditing ? (
          <form onSubmit={handleEditSubmit} className="flex flex-col gap-4">
            <h2 className="text-lg font-bold text-slate-800">Edit Your Story</h2>
            <input type="text" value={editTitle} onChange={e => setEditTitle(e.target.value)} required className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 text-sm" />
            <textarea value={editContent} onChange={e => setEditContent(e.target.value)} required className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 text-sm min-h-[200px] resize-none" />
            <div className="flex gap-2 self-end">
              <button type="button" onClick={() => setIsEditing(false)} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold rounded-lg text-sm transition-colors">Cancel</button>
              <button type="submit" className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg text-sm transition-colors shadow-sm">Save Changes</button>
            </div>
          </form>
        ) : (
          <>
            <h1 className="text-3xl font-extrabold text-slate-900 mb-3 tracking-tight">{post.title}</h1>
            <div className="text-xs text-slate-400 mb-6">
              Published by <span className="font-semibold text-slate-600">{post.author?.username}</span> on {new Date(post.createdAt).toLocaleDateString()}
            </div>
            <p className="text-slate-700 text-base leading-relaxed mb-8 whitespace-pre-wrap font-normal">{post.content}</p>

            {user && user.id === post.author?._id && (
              <div className="flex gap-2 border-t border-slate-100 pt-4">
                <button onClick={() => setIsEditing(true)} className="px-4 py-1.5 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded transition-colors">Edit Content</button>
                <button onClick={handleDeletePost} className="px-4 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded transition-colors">Delete Post</button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Discussion Thread Area */}
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200/60">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Discussion Thread ({comments.length})</h3>
        {user ? (
          <form onSubmit={handleCommentSubmit} className="flex gap-2 mb-6">
            <input type="text" placeholder="Share your thoughts on this story..." value={commentContent} onChange={e => setCommentContent(e.target.value)} required className="flex-1 px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-blue-500" />
            <button type="submit" className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm rounded-lg transition-colors shadow-sm">Post</button>
          </form>
        ) : (
          <p className="bg-slate-50 text-slate-500 text-xs p-3 rounded-lg border mb-6 text-center">Please login to join the conversation thread.</p>
        )}

        <div className="flex flex-col gap-4">
          {comments.length === 0 ? (
            <p className="text-slate-400 italic text-sm text-center py-4">No responses left yet. Start the conversation!</p>
          ) : (
            comments.map(c => (
              <div key={c._id} className="p-4 bg-slate-50/60 border border-slate-100 rounded-xl">
                <div className="text-xs text-slate-400 mb-1 flex items-center gap-1.5">
                  <span className="font-bold text-slate-700">{c.author?.username || 'User'}</span>
                  • {new Date(c.createdAt).toLocaleDateString()}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">{c.content}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}