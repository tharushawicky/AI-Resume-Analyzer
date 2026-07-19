import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, AlertCircle, RefreshCw } from 'lucide-react';

export default function FileUploader({ onUpload, isLoading }) {
  const [isDragActive, setIsDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  };

  const validateFile = (file) => {
    setError('');
    if (!file) return false;

    const allowedTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/msword'
    ];
    
    // Some browsers have empty file.type for docx, so we check extension too
    const fileExtension = file.name.split('.').pop().toLowerCase();
    const isDocx = fileExtension === 'docx' || fileExtension === 'doc';
    const isPdf = fileExtension === 'pdf';

    if (!allowedTypes.includes(file.type) && !isDocx && !isPdf) {
      setError('Unsupported file type. Please upload a PDF or DOCX file.');
      setSelectedFile(null);
      return false;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('File size too large. Maximum size is 5MB.');
      setSelectedFile(null);
      return false;
    }

    return true;
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (isLoading) return;

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (validateFile(file)) {
        setSelectedFile(file);
      }
    }
  };

  const handleFileChange = (e) => {
    if (isLoading) return;
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (validateFile(file)) {
        setSelectedFile(file);
      }
    }
  };

  const triggerFileSelect = () => {
    if (isLoading) return;
    fileInputRef.current.click();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedFile || isLoading) return;
    onUpload(selectedFile);
  };

  const handleClear = () => {
    if (isLoading) return;
    setSelectedFile(null);
    setError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="card glass-card uploader-container">
      <h2 className="uploader-title">Upload Your Resume</h2>
      <p className="uploader-subtitle">
        Drop your PDF or DOCX file here for an instant AI-powered ATS evaluation
      </p>

      <form onSubmit={handleSubmit} className="uploader-form">
        <div
          className={`dropzone ${isDragActive ? 'drag-active' : ''} ${selectedFile ? 'has-file' : ''} ${error ? 'has-error' : ''}`}
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          onClick={selectedFile ? null : triggerFileSelect}
        >
          <input
            ref={fileInputRef}
            type="file"
            className="file-input-hidden"
            accept=".pdf,.docx,.doc"
            onChange={handleFileChange}
            disabled={isLoading}
          />

          {!selectedFile ? (
            <div className="dropzone-content">
              <div className="icon-wrapper">
                <UploadCloud className="upload-icon" />
              </div>
              <p className="dropzone-text">
                Drag & drop your file here, or <span className="highlight-text">browse files</span>
              </p>
              <p className="file-limits">Supports PDF, DOCX (Max 5MB)</p>
            </div>
          ) : (
            <div className="selected-file-content">
              <div className="file-icon-wrapper">
                <FileText className="file-icon" />
              </div>
              <div className="file-info">
                <p className="file-name">{selectedFile.name}</p>
                <p className="file-size">{(selectedFile.size / (1024 * 1024)).toFixed(2)} MB</p>
              </div>
              {!isLoading && (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={handleClear}
                >
                  Change file
                </button>
              )}
            </div>
          )}
        </div>

        {error && (
          <div className="error-message-box">
            <AlertCircle className="error-icon" />
            <span>{error}</span>
          </div>
        )}

        <button
          type="submit"
          className="btn btn-primary btn-block submit-btn"
          disabled={!selectedFile || isLoading}
        >
          {isLoading ? (
            <>
              <RefreshCw className="animate-spin btn-icon" />
              Analyzing resume...
            </>
          ) : (
            'Analyze Resume'
          )}
        </button>
      </form>
    </div>
  );
}
