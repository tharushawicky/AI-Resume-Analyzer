import React, { useEffect, useState } from 'react';
import { 
  CheckCircle2, 
  AlertTriangle, 
  Briefcase, 
  Wrench, 
  Sparkles, 
  ArrowLeft, 
  BookOpen, 
  AlertOctagon, 
  ThumbsUp
} from 'lucide-react';

export default function Dashboard({ data, onReset }) {
  const [animatedScore, setAnimatedScore] = useState(0);
  
  // Animate the ATS score counting up on mount
  useEffect(() => {
    const duration = 1200; // ms
    const targetScore = data.ats_score || 0;
    const steps = 60;
    const stepTime = duration / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      // Ease out quad formula for smooth progress
      const easedProgress = progress * (2 - progress);
      const score = Math.round(easedProgress * targetScore);
      
      setAnimatedScore(score);

      if (currentStep >= steps) {
        setAnimatedScore(targetScore);
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [data.ats_score]);

  // Determine score color theme
  const getScoreColor = (score) => {
    if (score >= 80) return 'score-excellent';
    if (score >= 60) return 'score-good';
    if (score >= 40) return 'score-average';
    return 'score-poor';
  };

  // SVG parameters for circular meter
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  // Group issues by type
  const formatIssues = data.issues?.filter(issue => issue.type === 'format') || [];
  const grammarIssues = data.issues?.filter(issue => issue.type === 'grammar') || [];
  const contentIssues = data.issues?.filter(issue => issue.type === 'content') || [];

  return (
    <div className="dashboard-container fade-in">
      {/* Top Navigation */}
      <div className="dashboard-header">
        <button className="btn btn-secondary back-btn" onClick={onReset}>
          <ArrowLeft className="btn-icon" />
          Upload New Resume
        </button>
        <span className="badge glass-badge">AI Evaluation Report</span>
      </div>

      <div className="dashboard-grid">
        {/* Left Side: Score & Summary */}
        <div className="grid-col-left">
          {/* ATS Score Card */}
          <div className="card glass-card score-card text-center">
            <h3 className="card-title">ATS Compatibility Score</h3>
            
            <div className="score-meter-container">
              <svg className="score-meter-svg" width="160" height="160" viewBox="0 0 160 160">
                <defs>
                  <linearGradient id="excellentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00f2fe" />
                    <stop offset="100%" stopColor="#4facfe" />
                  </linearGradient>
                  <linearGradient id="goodGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#059669" />
                  </linearGradient>
                  <linearGradient id="averageGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#d97706" />
                  </linearGradient>
                  <linearGradient id="poorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ef4444" />
                    <stop offset="100%" stopColor="#dc2626" />
                  </linearGradient>
                </defs>
                
                {/* Background Ring */}
                <circle 
                  className="meter-bg"
                  cx="80" 
                  cy="80" 
                  r={radius} 
                  strokeWidth="12"
                />
                
                {/* Progress Ring */}
                <circle 
                  className={`meter-progress ${getScoreColor(data.ats_score)}`}
                  cx="80" 
                  cy="80" 
                  r={radius} 
                  strokeWidth="12"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  transform="rotate(-90 80 80)"
                  style={{
                    stroke: data.ats_score >= 80 ? 'url(#excellentGrad)' :
                            data.ats_score >= 60 ? 'url(#goodGrad)' :
                            data.ats_score >= 40 ? 'url(#averageGrad)' : 'url(#poorGrad)'
                  }}
                />
              </svg>
              
              <div className="score-text-overlay">
                <span className="score-number">{animatedScore}</span>
                <span className="score-percent">%</span>
              </div>
            </div>

            <div className={`score-label-badge ${getScoreColor(data.ats_score)}`}>
              {data.ats_score >= 80 ? 'Excellent Match' :
               data.ats_score >= 60 ? 'Good Fit' :
               data.ats_score >= 40 ? 'Needs Work' : 'Weak Alignment'}
            </div>
          </div>

          {/* Evaluation Summary */}
          <div className="card glass-card summary-card">
            <h3 className="card-title flex-align">
              <Sparkles className="title-icon text-cyan" />
              Executive Summary
            </h3>
            <p className="summary-text">{data.summary}</p>
          </div>

          {/* Job Suggestions */}
          <div className="card glass-card jobs-card">
            <h3 className="card-title flex-align">
              <Briefcase className="title-icon text-purple" />
              Target Job Roles
            </h3>
            <ul className="jobs-list">
              {data.job_suggestions?.map((job, idx) => (
                <li key={idx} className="job-item">
                  <span className="job-marker">{idx + 1}</span>
                  <span className="job-name">{job}</span>
                </li>
              ))}
              {(!data.job_suggestions || data.job_suggestions.length === 0) && (
                <li className="no-data">No job recommendations generated.</li>
              )}
            </ul>
          </div>
        </div>

        {/* Right Side: Skills, Issues & Improvements */}
        <div className="grid-col-right-wide">
          {/* Skills Breakdown */}
          <div className="card glass-card skills-card">
            <h3 className="card-title flex-align">
              <Wrench className="title-icon text-emerald" />
              Skills Assessment
            </h3>
            
            <div className="skills-section">
              <h4 className="skills-subtitle text-emerald flex-align">
                <CheckCircle2 size={16} className="sub-icon" /> Identified Skills
              </h4>
              <div className="tags-container">
                {data.skills_found?.map((skill, idx) => (
                  <span key={idx} className="tag tag-found">{skill}</span>
                ))}
                {(!data.skills_found || data.skills_found.length === 0) && (
                  <span className="no-data">No skills identified.</span>
                )}
              </div>
            </div>

            <div className="skills-section">
              <h4 className="skills-subtitle text-crimson flex-align">
                <AlertTriangle size={16} className="sub-icon" /> Recommended Additions
              </h4>
              <div className="tags-container">
                {data.missing_skills?.map((skill, idx) => (
                  <span key={idx} className="tag tag-missing">{skill}</span>
                ))}
                {(!data.missing_skills || data.missing_skills.length === 0) && (
                  <span className="no-tags-missing flex-align">
                    <ThumbsUp size={14} className="margin-right-xs" /> Great! No critical skills missing.
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Actionable Improvements */}
          <div className="card glass-card improvements-card">
            <h3 className="card-title flex-align">
              <BookOpen className="title-icon text-blue" />
              Step-by-Step Improvements
            </h3>
            <ul className="improvements-list">
              {data.improvements?.map((improvement, idx) => (
                <li key={idx} className="improvement-item">
                  <div className="improvement-bullet"></div>
                  <p className="improvement-desc">{improvement}</p>
                </li>
              ))}
              {(!data.improvements || data.improvements.length === 0) && (
                <li className="no-data">No specific improvements suggested.</li>
              )}
            </ul>
          </div>

          {/* Issues Section */}
          <div className="card glass-card issues-card-container">
            <h3 className="card-title flex-align">
              <AlertOctagon className="title-icon text-crimson" />
              Critical Issues Identified
            </h3>

            {(!data.issues || data.issues.length === 0) ? (
              <div className="no-issues-found flex-align">
                <CheckCircle2 className="text-emerald margin-right-sm" />
                <span>Excellent! No formatting, grammatical, or content issues found.</span>
              </div>
            ) : (
              <div className="issues-grid">
                {/* Format Issues */}
                {formatIssues.length > 0 && (
                  <div className="issue-subcard border-format">
                    <div className="issue-type-header format-header">Format Issues</div>
                    <ul className="issue-sublist">
                      {formatIssues.map((issue, idx) => (
                        <li key={idx}>{issue.description}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Content Issues */}
                {contentIssues.length > 0 && (
                  <div className="issue-subcard border-content">
                    <div className="issue-type-header content-header">Content Issues</div>
                    <ul className="issue-sublist">
                      {contentIssues.map((issue, idx) => (
                        <li key={idx}>{issue.description}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Grammar Issues */}
                {grammarIssues.length > 0 && (
                  <div className="issue-subcard border-grammar">
                    <div className="issue-type-header grammar-header">Grammar Issues</div>
                    <ul className="issue-sublist">
                      {grammarIssues.map((issue, idx) => (
                        <li key={idx}>{issue.description}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
