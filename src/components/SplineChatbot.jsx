import React, { useState, useEffect } from 'react';

const SplineChatbot = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  useEffect(() => {
    const handleLoad = () => {
      // Wait a bit more to ensure everything is fully loaded
      setTimeout(() => {
        setIsLoaded(true);
      }, 1000);
    };

    // Check if page is already loaded
    if (document.readyState === 'complete') {
      handleLoad();
    } else {
      window.addEventListener('load', handleLoad);
      return () => window.removeEventListener('load', handleLoad);
    }
  }, []);

  if (!isLoaded) {
    return null; // Don't render until page is fully loaded
  }

  return (
    <div className={`fixed bottom-4 right-4 z-50 transition-all duration-300 ${isMinimized ? 'w-16 h-16' : 'w-80 h-96'}`}>
      {/* Chatbot Toggle Button */}
      <button
        onClick={() => setIsMinimized(!isMinimized)}
        className="absolute top-2 right-2 bg-[#00D4FF] text-[#000814] rounded-full w-8 h-8 flex items-center justify-center hover:bg-[#00D4FF]/80 transition-colors z-10 shadow-lg"
        title={isMinimized ? "Open Chat" : "Minimize Chat"}
      >
        {isMinimized ? '💬' : '−'}
      </button>

      {/* Chatbot Container */}
      <div className={`bg-black/20 backdrop-blur-lg border border-[#00D4FF]/20 rounded-lg overflow-hidden shadow-2xl transition-all duration-300 ${isMinimized ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
        <div className="w-full h-full">
          <iframe
            src='https://my.spline.design/robotfollowcursorforlandingpage-7hkYxKctPW5vRPROgDk7DYvS/'
            frameBorder='0'
            width='100%'
            height='100%'
            className="rounded-lg"
            title="AI Chatbot"
          />
        </div>
      </div>

      {/* Loading indicator while minimized */}
      {isMinimized && (
        <div className="absolute inset-0 bg-black/20 backdrop-blur-lg border border-[#00D4FF]/20 rounded-lg flex items-center justify-center">
          <span className="text-[#00D4FF] text-2xl animate-pulse">🤖</span>
        </div>
      )}
    </div>
  );
};

export default SplineChatbot;

