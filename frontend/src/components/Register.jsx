import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/auth/register', { username, email, password });
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="flex items-center justify-center p-4 mt-8">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md border border-slate-100">
        <h2 className="text-2xl font-bold text-slate-800 text-center mb-6">Create Account</h2>
        
        {error && (
          <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg mb-4 border border-red-100">
            ⚠️ {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-slate-500 uppercase">Username</label>
            <input type="text" placeholder="johndoe" value={username} onChange={e => setUsername(e.target.value)} required className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-sm" />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-slate-500 uppercase">Email Address</label>
            <input type="email" placeholder="name@domain.com" value={email} onChange={e => setEmail(e.target.value)} required className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-sm" />
          </div>
          
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-slate-500 uppercase">Password</label>
            <input type="password" placeholder="Choose a secure password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-sm" />
          </div>
          
          <button type="submit" className="w-full py-2.5 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg text-sm transition-colors shadow-sm mt-2">
            Get Started
          </button>
        </form>
        
        <p className="text-sm text-slate-500 text-center mt-6">
          Already have an account? <Link to="/login" className="text-blue-600 hover:underline font-medium">Log in</Link>
        </p>
      </div>
    </div>
  );
}