import React, { useState, useEffect } from 'react';

const DeveloperAnimation = () => {
  const codeSnippet = `function buildFuture() {
  const core = ['React', 'Node'];
  
  if (passion) {
    return createInnovation();
  }
}

// ⚡ Building...
// 🚀 Deployed successfully!`;

  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < codeSnippet.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + codeSnippet[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, Math.random() * 40 + 20); // Fast typing speed
      
      return () => clearTimeout(timeout);
    } else {
      // Loop the animation after a delay
      const timeout = setTimeout(() => {
        setDisplayedText('');
        setCurrentIndex(0);
      }, 5000);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, codeSnippet]);

  return (
    <div className="developer-animation-container">
      {/* Abstract representations of tech stack */}
      <div className="tech-icon icon-react">⚛️</div>
      <div className="tech-icon icon-node">🟩</div>
      <div className="tech-icon icon-db">🗄️</div>
      
      {/* IDE Window */}
      <div className="ide-window">
        <div className="ide-header">
          <div className="ide-dots">
            <span className="dot dot-red"></span>
            <span className="dot dot-yellow"></span>
            <span className="dot dot-green"></span>
          </div>
          <div className="ide-title">portfolio.js</div>
        </div>
        <div className="ide-body">
          <pre className="code-block">
            <code>
              {displayedText}
              <span className="cursor">|</span>
            </code>
          </pre>
        </div>
      </div>
    </div>
  );
};

export default DeveloperAnimation;
