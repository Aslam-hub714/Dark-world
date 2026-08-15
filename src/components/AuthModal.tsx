import React, { useState } from 'react';
import { X, Lock, Mail, ArrowRight, CheckCircle2, User } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loggedInUser, setLoggedInUser] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setLoggedInUser(email.split('@')[0]);
      setTimeout(() => {
        onClose();
        setLoggedInUser(null);
      }, 1500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity animate-fadeIn"
      />

      <div className="relative bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden z-10 animate-in zoom-in-95 duration-200 text-left border border-gray-100 p-6 sm:p-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 p-1.5 rounded-full text-gray-400 hover:text-black hover:bg-gray-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {loggedInUser ? (
          <div className="py-8 text-center space-y-3 animate-fadeIn">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-black uppercase tracking-tight text-[#111111]">
              WELCOME BACK, {loggedInUser.toUpperCase()}!
            </h3>
            <p className="text-xs text-gray-500 font-medium">
              You are now signed into your KICKZ VIP account.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            
            {/* Header */}
            <div>
              <div className="flex items-center tracking-tighter mb-1">
                <span className="font-extrabold text-2xl text-[#111111] tracking-tight">KICK</span>
                <span className="font-extrabold text-2xl text-[#E53935] tracking-tight">Z</span>
                <span className="ml-2 text-xs font-black bg-black text-white px-2 py-0.5 rounded-xs uppercase">
                  CLUB
                </span>
              </div>
              <h3 className="text-lg font-black uppercase tracking-tight text-[#111111]">
                {isSignUp ? 'CREATE YOUR ACCOUNT' : 'SIGN IN TO YOUR ACCOUNT'}
              </h3>
              <p className="text-xs text-gray-500 font-medium mt-1">
                Unlock exclusive member drops, free shipping, and release alerts.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                  Email Address
                </label>
                <div className="relative flex items-center">
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full pl-9 pr-3 py-2.5 bg-[#F8F9FA] border border-gray-200 rounded-md text-xs text-[#111111] focus:outline-hidden focus:border-[#E53935] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                  Password
                </label>
                <div className="relative flex items-center">
                  <Lock className="w-4 h-4 text-gray-400 absolute left-3" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-3 py-2.5 bg-[#F8F9FA] border border-gray-200 rounded-md text-xs text-[#111111] focus:outline-hidden focus:border-[#E53935] transition-colors"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#E53935] hover:bg-[#c62828] text-white text-xs font-black uppercase tracking-wider rounded-md flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-md"
              >
                <span>{isSignUp ? 'CREATE ACCOUNT' : 'SIGN IN'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Toggle Mode */}
            <div className="pt-2 text-center text-xs text-gray-500 font-medium border-t border-gray-100">
              {isSignUp ? (
                <p>
                  Already have an account?{' '}
                  <button
                    onClick={() => setIsSignUp(false)}
                    className="text-[#E53935] font-bold hover:underline cursor-pointer"
                  >
                    Sign In
                  </button>
                </p>
              ) : (
                <p>
                  Don't have an account yet?{' '}
                  <button
                    onClick={() => setIsSignUp(true)}
                    className="text-[#E53935] font-bold hover:underline cursor-pointer"
                  >
                    Join KICKZ Club
                  </button>
                </p>
              )}
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
