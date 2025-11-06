import React from 'react';
import './LoadingAnimation.css';

function LoadingAnimation() {
  return (
    <div className="loading-container">
      <img src="/images/gifs/paper.gif" alt="Paper" className="paper-gif" />
      <img src="/images/gifs/human.gif" alt="Human" className="human-gif" />
    </div>
  );
}

export default LoadingAnimation;
