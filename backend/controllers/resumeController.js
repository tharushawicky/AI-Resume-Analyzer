import { parseResume } from '../utils/parser.js';
import { analyzeResumeWithAI } from '../services/openRouterService.js';

/**
 * Handles the resume analysis requests.
 * Extracts text from file, sends it to OpenRouter, and returns structured data.
 */
export async function analyzeResume(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded. Please upload a PDF or DOCX resume.' });
    }

    const { buffer, mimetype } = req.file;

    // 1. Extract text from the file buffer
    let resumeText;
    try {
      resumeText = await parseResume(buffer, mimetype);
    } catch (parseError) {
      console.error('File parsing error:', parseError);
      return res.status(422).json({ error: `Failed to extract text from file: ${parseError.message}` });
    }

    // 2. Perform AI analysis on the extracted text
    let analysisResult;
    try {
      analysisResult = await analyzeResumeWithAI(resumeText);
    } catch (aiError) {
      console.error('AI analysis error:', aiError);
      return res.status(502).json({ 
        error: `AI Processing failed: ${aiError.message}`, 
        detail: 'Make sure your OpenRouter API key is configured correctly and your model is accessible.' 
      });
    }

    // 3. Return the result to the client
    return res.status(200).json(analysisResult);

  } catch (error) {
    console.error('Unhandled server error:', error);
    return res.status(500).json({ error: 'An unexpected internal server error occurred.' });
  }
}
