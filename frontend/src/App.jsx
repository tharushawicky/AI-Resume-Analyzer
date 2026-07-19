import React, { useState } from 'react';
import FileUploader from './components/FileUploader';
import Dashboard from './components/Dashboard';
import { analyzeResume } from './services/api';
import { Sparkles, Terminal } from 'lucide-react';

export default function App() {
  const [analysisData, setAnalysisData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleUpload = async (file) => {
    setIsLoading(true);
    setError('');
    setAnalysisData(null);

    try {
      const data = await analyzeResume(file);
      setAnalysisData(data);
    } catch (err) {
      console.error('Error during analysis:', err);
      setError(err.message || 'An error occurred while analyzing the resume. Please check the backend connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setAnalysisData(null);
    setError('');
  };

  return (
    <div className="app-container">
      {/* Premium Navbar */}
      <header className="app-navbar">
        <a href="/" className="brand" onClick={(e) => { e.preventDefault(); handleReset(); }}>
          <div className="logo-glow">
            <Sparkles size={20} />
          </div>
          <span className="brand-name">AI Resume Analyzer</span>
        </a>
        <div className="flex-align text-muted">
          <Terminal size={14} />
          <span style={{ fontSize: '0.8rem', fontWeight: 500 }}>v1.0.0</span>
        </div>
      </header>

      {/* Main View Container */}
      <main className="main-content">
        {error && !analysisData && (
          <div className="error-message-box" style={{ marginBottom: '2rem', maxWidth: '600px', width: '100%' }}>
            <span>{error}</span>
          </div>
        )}

        {analysisData ? (
          <Dashboard data={analysisData} onReset={handleReset} />
        ) : (
          <FileUploader onUpload={handleUpload} isLoading={isLoading} />
        )}
      </main>

      {/* Premium Footer */}
      <footer className="footer">
        <p>
          Powered by <strong>OpenRouter AI</strong> &bull; Developed in collaboration with <a href="https://deepmind.google" target="_blank" rel="noopener noreferrer">Google DeepMind Antigravity</a>
        </p>
      </footer>
    </div>
  );
}
