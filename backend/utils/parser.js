import pdfParse from 'pdf-parse';
import mammoth from 'mammoth';

/**
 * Extracts text from a resume buffer based on the file type.
 * Supports PDF and DOCX files.
 * 
 * @param {Buffer} fileBuffer 
 * @param {string} mimeType 
 * @returns {Promise<string>} Cleaned extracted text
 */
export async function parseResume(fileBuffer, mimeType) {
  let extractedText = '';

  if (mimeType === 'application/pdf') {
    // pdf-parse is a CommonJS package. We can call it directly.
    // By default, pdf-parse takes the buffer and returns an object with 'text'
    const data = await pdfParse(fileBuffer);
    extractedText = data.text;
  } else if (
    mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || 
    mimeType === 'application/msword'
  ) {
    // mammoth takes a buffer configuration to extract raw text
    const result = await mammoth.extractRawText({ buffer: fileBuffer });
    extractedText = result.value;
  } else {
    throw new Error('Unsupported file type. Only PDF and DOCX files are allowed.');
  }

  // Basic cleanup: trim whitespace, clean line breaks
  const cleanedText = extractedText
    .replace(/\r\n/g, '\n')
    .replace(/\n\s*\n/g, '\n\n') // Merge multiple empty lines
    .trim();

  if (!cleanedText) {
    throw new Error('Extracted text is empty. The file might be scanned, empty, or password-protected.');
  }

  return cleanedText;
}
