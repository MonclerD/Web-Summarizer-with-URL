import React, { useState, useRef } from 'react';
import axios from 'axios';
import LoadingAnimation from './LoadingAnimation';

function Summarizer() {
  const [url, setUrl] = useState('');
  const [bulletSummary, setBulletSummary] = useState('');
  const [tweetSummary, setTweetSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState('');
  const [language, setLanguage] = useState('');
  const [requestId, setRequestId] = useState(null);

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(''), 2000);
  };

  const handleStop = async () => {
    if (requestId) {
      await axios.post('http://localhost:5000/api/cancel', { requestId });
      setError('Summarization stopped by user');
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setUrl('');
    setBulletSummary('');
    setTweetSummary('');
    setError('');
    setLanguage('');
    setRequestId(null);
  };

  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch (e) {
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!language) {
      setError('Please select a language');
      return;
    }
    if (!isValidUrl(url)) {
      setError('Please enter a valid URL.');
      return;
    }
    setIsLoading(true);
    setError('');
    setBulletSummary('');
    setTweetSummary('');

    const newRequestId = crypto.randomUUID();
    setRequestId(newRequestId);

    try {
      const res = await axios.post('http://localhost:5000/api/summarize', { url, language, requestId: newRequestId });
      setBulletSummary(res.data.bulletSummary);
      setTweetSummary(res.data.tweetSummary);
    } catch (err) {
      console.log('Error in handleSubmit:', err); // Added for debugging
      // Check if the error is due to cancellation (either axios's or a generic AbortError)
      if (axios.isCancel(err) || (err && err.name === 'CanceledError') || (err && err.code === 'ERR_CANCELED')) {
        // Do nothing, as handleStop already set the appropriate message
        // or it's a legitimate cancellation that doesn't need an error message
      } else if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message); // Use the error message from the backend
      } else {
        setError('Something went wrong. Please try again.');
      }
    }

    setIsLoading(false);
    setRequestId(null);
  };

  return (
    <div>
      <div style={{ marginBottom: '1rem' }}>
        <button
          onClick={() => setLanguage('ENG')}
          className={`lang-button ${language === 'ENG' ? 'active' : ''}`}>
          ENG
        </button>
        <button
          onClick={() => setLanguage('TR')}
          className={`lang-button ${language === 'TR' ? 'active' : ''}`}>
          TR
        </button>
      </div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Enter URL"
        />
        {!isLoading ? (
          <>
            <button type="submit">
              Summarize
            </button>
            <button type="button" onClick={() => setUrl('')} style={{marginLeft: '0.5rem'}}>
              Clear
            </button>
          </>
        ) : (
          <button type="button" onClick={handleStop}>
            Stop
          </button>
        )}
      </form>

      {isLoading && <LoadingAnimation />}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {(bulletSummary || error) && !isLoading && (
        <button type="button" onClick={handleReset} style={{marginTop: '1rem'}}>
          Reset
        </button>
      )}

      {bulletSummary && (
        <div>
          <h3>Bullet Points Summary</h3>
          <pre>{bulletSummary}</pre>
          <button onClick={() => handleCopy(bulletSummary, 'bullet')}>
            {copied === 'bullet' ? 'Copied!' : 'Copy'}
          </button>
        </div>
      )}

      {tweetSummary && (
        <div>
          <h3>Tweet Summary</h3>
          <p>{tweetSummary}</p>
          <button onClick={() => handleCopy(tweetSummary, 'tweet')}>
            {copied === 'tweet' ? 'Copied!' : 'Copy'}
          </button>
        </div>
      )}
    </div>
  );
}

export default Summarizer;
