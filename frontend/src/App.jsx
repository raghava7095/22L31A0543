import { useState } from 'react';
import { shortenUrl } from './services/api';
import './App.css';

function App() {
  const [url, setUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!url) {
      setError('Please enter a URL');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const data = await shortenUrl(url);
      setShortUrl(data.data.shortUrl);
    } catch (err) {
      setError(err.error || 'Failed to shorten URL');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shortUrl);
    alert('URL copied to clipboard!');
  };

  return (
    <div className="app">
      <header className="header">
        <h1>URL Shortener</h1>
        <p>Paste your long URL below to shorten it</p>
      </header>

      <main className="main">
        <form onSubmit={handleSubmit} className="url-form">
          <div className="input-group">
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Enter your long URL here"
              className="url-input"
              required
            />
            <button 
              type="submit" 
              className="shorten-btn"
              disabled={loading}
            >
              {loading ? 'Shortening...' : 'Shorten'}
            </button>
          </div>
          {error && <p className="error">{error}</p>}
        </form>

        {shortUrl && (
          <div className="result">
            <p className="success">Short URL created successfully!</p>
            <div className="short-url">
              <a 
                href={shortUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="short-link"
              >
                {shortUrl}
              </a>
              <button 
                onClick={copyToClipboard}
                className="copy-btn"
                title="Copy to clipboard"
              >
                📋
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="footer">
        <p> {new Date().getFullYear()} URL Shortener</p>
      </footer>
    </div>
  );
}

export default App;
