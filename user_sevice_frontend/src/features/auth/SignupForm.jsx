import React, { useState } from 'react';
import { X, User, Mail, Lock, Facebook, Linkedin, Github, Globe } from 'lucide-react';

const SignupModal = ({ onClose, onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (status === 'error') setStatus('idle');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('http://localhost:8081/api/users/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Signup failed');
      }

      setStatus('success');
      // Close modal after 2 seconds on success
      setTimeout(() => {
        onClose();
      }, 2000);

    } catch (error) {
      console.error(error);
      setStatus('error');
      setErrorMessage('Registration failed. Email might exist.');
    }
  };

  return (
    // Backdrop
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200 ">
      
      {/* Modal Card */}
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-[450px] relative overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Close Button (Top Right) */}
        <button 
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 transition"
        >
          <X size={24} />
        </button>

        <div className="p-8">
          {/* Header */}
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Sign up</h2>
          <p className="text-sm text-gray-600 mb-6">
            Already have an account?{' '}
            <button onClick={onSwitchToLogin} className="text-blue-600 font-semibold hover:underline">
              Login Now
            </button>
          </p>

          {/* Social Login Section */}
          <button className="w-full border border-gray-300 rounded-lg py-2.5 flex items-center justify-center gap-3 hover:bg-gray-50 transition mb-6 group">
            <img 
              src="https://www.svgrepo.com/show/475656/google-color.svg" 
              alt="Google" 
              className="w-5 h-5"
            />
            <span className="text-gray-700 font-medium">Continue with Google</span>
          </button>

          <div className="flex justify-center gap-4 mb-8">
            {[Facebook, Linkedin, Github, Globe].map((Icon, idx) => (
              <button key={idx} className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition">
                <Icon size={18} />
              </button>
            ))}
          </div>

          {/* Divider */}
          <div className="relative flex items-center justify-center mb-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <span className="relative bg-white px-4 text-sm text-gray-500">or</span>
          </div>

          {/* Form Fields */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Name Input */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">Full Name</label>
              <div className="relative">
                <input 
                  type="text" 
                  name="name"
                  placeholder="John Doe" 
                  className="w-full pl-3 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Email Input */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">Email Address</label>
              <input 
                type="email" 
                name="email"
                placeholder="name@example.com" 
                className="w-full pl-3 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            {/* Password Input */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">Password</label>
              <input 
                type="password" 
                name="password"
                placeholder="Create a password" 
                className="w-full pl-3 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-center gap-2 mt-2">
              <input type="checkbox" required id="terms" className="rounded border-gray-300 text-green-700 focus:ring-green-600" />
              <label htmlFor="terms" className="text-sm text-gray-600">
                I agree to the <a href="#" className="text-blue-600 hover:underline">Terms & Policy</a>
              </label>
            </div>

            {/* Error/Success Messages */}
            {status === 'error' && (
              <p className="text-red-600 text-sm bg-red-50 p-2 rounded border border-red-200 text-center">{errorMessage}</p>
            )}
            {status === 'success' && (
              <p className="text-green-700 text-sm bg-green-50 p-2 rounded border border-green-200 text-center">Account Created Successfully!</p>
            )}

            {/* Submit Button */}
            <button 
              type="submit" 
              disabled={status === 'loading' || status === 'success'}
              className="w-full bg-[#157145] hover:bg-[#115c39] text-white font-bold py-3 rounded-lg transition-colors mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {status === 'loading' ? 'Creating Account...' : 'Sign Up'}
            </button>
          </form>
        </div>

        {/* Footer Text */}
        <div className="bg-gray-50 p-4 text-center text-xs text-gray-500 border-t border-gray-100">
          By creating this account, you agree to our Privacy Policy & Cookie Policy.
        </div>
      </div>
    </div>
  );
};

export default SignupModal;