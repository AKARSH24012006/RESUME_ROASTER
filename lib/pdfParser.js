// Import the internal module directly rather than the package root.
// pdf-parse's package root runs a debug-mode file read on import when
// `module.parent` is undefined (common in serverless bundling), which
// crashes cold starts. Importing the lib file skips that footgun.
import pdfParse from 'pdf-parse/lib/pdf-parse.js';

const MIN_TEXT_LENGTH = 50;

export async function parsePDF(buffer) {
  const data = await pdfParse(buffer);
  const text = (data.text || '').replace(/\s+\n/g, '\n').trim();

  if (text.length < MIN_TEXT_LENGTH) {
    throw new Error(
      'Could not read enough text from this PDF. If it\'s a scanned image or a design-heavy export, try uploading a text-based PDF instead.'
    );
  }

  return text;
}
