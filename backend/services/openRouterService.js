import dotenv from 'dotenv';
dotenv.config();

const OPENROUTER_ENDPOINT = 'https://openrouter.ai/api/v1/chat/completions';

/**
 * Sends resume text to OpenRouter to analyze it against ATS guidelines and retrieve standard details.
 * 
 * @param {string} resumeText 
 * @returns {Promise<Object>} Analyzed resume details in strict JSON format
 */
export async function analyzeResumeWithAI(resumeText) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  const model = process.env.OPENROUTER_MODEL || 'meta-llama/llama-3.1-70b-instruct';

  if (!apiKey || apiKey === 'your_openrouter_api_key_here') {
    throw new Error('OpenRouter API key is missing. Please configure OPENROUTER_API_KEY in the backend .env file.');
  }

  const systemPrompt = `You are an expert ATS (Applicant Tracking System) resume evaluator and career coach.
Analyze the provided resume text thoroughly and rate it against standard hiring and ATS practices.
You MUST respond with a single, valid JSON object matching the exact structure below. 
Do not include any markdown styling like \`\`\`json or trailing commas. Do not write introductory or explanatory text.

JSON Schema:
{
  "ats_score": number (0 to 100 representing the ATS score),
  "summary": "string (a detailed overview evaluation of the resume, its strengths, and target alignment)",
  "skills_found": ["string", "string", ... (relevant technical or soft skills extracted from the resume)],
  "missing_skills": ["string", "string", ... (important skills usually expected for target job suggestions that are missing)],
  "job_suggestions": ["string", "string", ... (suitable job titles or roles based on their background)],
  "issues": [
    {
      "type": "format | grammar | content",
      "description": "string (explanation of the format, grammar, or content issue found)"
    }
  ],
  "improvements": [
    "string (actionable improvement suggestions to boost ATS score and clarity)"
  ]
}`;

  const userPrompt = `Analyze this resume and return the structured JSON evaluation. Ensure all details are realistic and constructive.

Resume Text:
${resumeText}`;

  try {
    const response = await fetch(OPENROUTER_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'HTTP-Referer': 'https://github.com/google-deepmind/antigravity', // Optional site metadata
        'X-Title': 'AI Resume Analyzer'
      },
      body: JSON.stringify({
        model: model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        response_format: { type: 'json_object' }, // Instruct the model to return JSON
        temperature: 0.3
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`OpenRouter API responded with status ${response.status}: ${errorText}`);
    }

    const responseData = await response.json();
    const aiMessage = responseData.choices?.[0]?.message?.content;

    if (!aiMessage) {
      throw new Error('Empty response from OpenRouter AI model.');
    }

    // Try parsing the JSON. Sometimes models return markdown-wrapped JSON despite instructions
    let parsedResult;
    try {
      let cleanedMessage = aiMessage.trim();
      // Remove any markdown fence blocks if present
      if (cleanedMessage.startsWith('```')) {
        cleanedMessage = cleanedMessage.replace(/^```json\s*/i, '').replace(/```$/, '').trim();
      }
      parsedResult = JSON.parse(cleanedMessage);
    } catch (parseError) {
      console.error('Failed to parse AI response as JSON:', aiMessage);
      throw new Error('AI response was not in a valid JSON format. Raw output: ' + aiMessage.substring(0, 200));
    }

    // Validate structure of parsed JSON
    validateAIResponse(parsedResult);

    return parsedResult;
  } catch (error) {
    console.error('Error in OpenRouter Service:', error);
    throw error;
  }
}

/**
 * Validates that the AI response matches the expected schema.
 * If properties are missing, adds empty defaults.
 */
function validateAIResponse(json) {
  if (typeof json.ats_score !== 'number') {
    json.ats_score = parseInt(json.ats_score) || 0;
  }
  if (!json.summary) json.summary = 'No summary provided.';
  if (!Array.isArray(json.skills_found)) json.skills_found = [];
  if (!Array.isArray(json.missing_skills)) json.missing_skills = [];
  if (!Array.isArray(json.job_suggestions)) json.job_suggestions = [];
  if (!Array.isArray(json.issues)) json.issues = [];
  if (!Array.isArray(json.improvements)) json.improvements = [];

  // Validate issue items
  json.issues = json.issues.map(issue => {
    return {
      type: ['format', 'grammar', 'content'].includes(issue.type) ? issue.type : 'content',
      description: issue.description || 'Issue found.'
    };
  });
}
