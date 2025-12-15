import React, { useState } from 'react';
import Navbar from './Components/Navbar/Navbar';
import Footer from './Components/Navbar/Footer';
import Home from './Components/Home/Home';
import SignupModal from './features/auth/SignupForm'; // Import the new modal

function App() {
  // 1. State to manage if the modal is visible
  const [isSignupOpen, setIsSignupOpen] = useState(false);

  return (
    <div className="font-sans antialiased bg-gray-50 relative">
      {/* 2. Pass the open function to Navbar */}
      <Navbar onOpenSignup={() => setIsSignupOpen(true)} />
      
      <Home />
      <Footer />

      {/* 3. Show the modal only if state is true */}
      {isSignupOpen && (
        <SignupModal 
          onClose={() => setIsSignupOpen(false)} 
          onSwitchToLogin={() => alert("Switch to Login Modal")} // You can create a login modal later
        />
      )}
    </div>
  );
}

export default App;