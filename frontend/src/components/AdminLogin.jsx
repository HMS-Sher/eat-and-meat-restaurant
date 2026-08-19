import { useState } from 'react';

const AdminLogin = ({ onLoginSuccess, onClose }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === 'eatmeat123') {
      onLoginSuccess();
    } else {
      setError('Invalid Username or Password');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#181818] border border-[#2a2421] w-full max-w-md p-8 rounded-2xl shadow-2xl relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-[#707070] hover:text-white"
        >
          ✕
        </button>

        <div className="text-center mb-6">
          <span className="text-[#c85a32] text-xs font-bold uppercase tracking-widest">Portal Access</span>
          <h2 className="text-2xl font-black text-white mt-1">ADMIN LOGIN</h2>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-xs p-3 rounded-lg mb-4 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#a0a0a0] mb-1 uppercase">Username</label>
            <input 
              type="text" 
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              className="w-full bg-[#121212] border border-[#2a2421] rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#c85a32]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#a0a0a0] mb-1 uppercase">Password</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-[#121212] border border-[#2a2421] rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#c85a32]"
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-[#c85a32] hover:bg-[#b04925] text-white py-3 rounded-lg font-bold text-sm transition-colors shadow-lg mt-2"
          >
            Access Dashboard
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;