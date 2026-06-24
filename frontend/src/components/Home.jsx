import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const { token, user } = useContext(AuthContext);

  const fetchPosts = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/posts');
      setPosts(res.data);
    } catch (err) {
      console.error('Error fetching posts:', err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        'http://localhost:5000/api/posts',
        { title, content },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTitle('');
      setContent('');
      fetchPosts();
    } catch (err) {
      alert('Failed to publish post.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4">
      {/* Dynamic Header Form Area */}
      {user ? (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200/60 mb-8 flex flex-col gap-4">
          <h3 className="text-lg font-bold text-slate-800">Share a New Story</h3>
          <input type="text" placeholder="Title of your post..." value={title} onChange={e => setTitle(e.target.value)} required className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 text-sm" />
          <textarea placeholder="Tell your story..." value={content} onChange={e => setContent(e.target.value)} required className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 text-sm min-h-[140px] resize-none" />
          <button type="submit" className="self-end px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-sm transition-colors shadow-sm">
            Publish Article
          </button>
        </form>
      ) : (
        <div className="bg-blue-50/60 border border-blue-100 text-slate-600 p-4 rounded-xl mb-8 text-sm text-center">
          💡 Want to publish an article? <Link to="/login" className="text-blue-600 font-semibold hover:underline">Log in</Link> or <Link to="/register" className="text-blue-600 font-semibold hover:underline">create an account</Link> to get started.
        </div>
      )}

      {/* Feed List Grid Container */}
      <h3 className="text-xl font-bold text-slate-800 mb-6">Recent Articles</h3>
      {posts.length === 0 ? (
        <p className="text-slate-400 italic bg-white p-6 rounded-xl border text-center">No articles posted yet. Be the first contributor!</p>
      ) : (
        <div className="flex flex-col gap-5">
          {posts.map(post => (
            <div key={post._id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200/60 hover:shadow-md transition-shadow">
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                <Link to={`/posts/${post._id}`} className="hover:text-blue-600 transition-colors">{post.title}</Link>
              </h2>
              <div className="text-xs text-slate-400 mb-4 flex items-center gap-2">
                By <span className="font-semibold text-slate-600">{post.author?.username || 'Writer'}</span> 
                • {new Date(post.createdAt).toLocaleDateString()}
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-3 whitespace-pre-wrap">
                {post.content}
              </p>
              <Link to={`/posts/${post._id}`} className="text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1">
                Read full article →
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}