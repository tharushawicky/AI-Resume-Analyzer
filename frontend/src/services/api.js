const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

/**
 * Uploads a resume file to the backend for ATS analysis.
 * 
 * @param {File} file The PDF or DOCX file to analyze
 * @returns {Promise<Object>} The parsed JSON analysis response
 */
export async function analyzeResume(file) {
  const formData = new FormData();
  formData.append('resume', file);

  const response = await fetch(`${API_BASE_URL}/analyze-resume`, {
    method: 'POST',
    body: formData
  });

  if (!response.ok) {
    let errorMessage = 'An error occurred during resume analysis.';
    try {
      const errorData = await response.json();
      errorMessage = errorData.error || errorMessage;
    } catch (e) {
      // Fallback if response is not JSON
      errorMessage = await response.text() || errorMessage;
    }
    throw new Error(errorMessage);
  }

  return await response.json();
}
