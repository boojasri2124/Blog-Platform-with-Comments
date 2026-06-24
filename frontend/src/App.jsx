import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import Login from './components/Login';
import Register from './components/Register';
import PostDetail from './components/PostDetail';
import { AuthContext } from './context/AuthContext';

function App() {
  const { user, logout } = useContext(AuthContext);

  return (
    <Router>
      {/* Sleek Dark Tailwind Header Navbar */}
      <nav className="bg-slate-900 text-white shadow-md">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold tracking-tight hover:text-blue-400 transition-colors">
            🌐 BlogVerse
          </Link>
          
          <div className="flex items-center gap-6">
            {user ? (
              <>
                <span className="text-sm text-slate-400">Welcome, <span className="font-semibold text-slate-200">{user.username}</span></span>
                <button 
                  onClick={logout} 
                  className="bg-red-600 hover:bg-red-700 text-white text-xs font-semibold px-3 py-1.5 rounded transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="flex gap-4 text-sm font-medium">
                <Link to="/login" className="hover:text-blue-400 transition-colors">Login</Link>
                <Link to="/register" className="bg-blue-600 hover:bg-blue-700 px-3 py-1.5 rounded text-xs transition-colors">Register</Link>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content Body Wrapper Container */}
      <main className="min-h-screen bg-slate-50 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/posts/:id" element={<PostDetail />} />
        </Routes>
      </main>
    </Router>
  );
}

export default function AppWrapper() {
  return <App />;
}