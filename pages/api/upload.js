import { getServerSession } from 'next-auth/next';
import { authOptions } from './auth/[...newAuth]';
import prisma from '../../lib/db';
import { parsePDF } from '../../lib/pdfParser';

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '6mb',
    },
  },
};

const MAX_SIZE_BYTES = 4 * 1024 * 1024;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const session = await getServerSession(req, res, authOptions);
  if (!session?.user?.email) {
    return res.status(401).json({ error: 'Sign in to upload a resume.' });
  }

  const { fileName, fileBase64 } = req.body || {};

  if (!fileName || !fileBase64) {
    return res.status(400).json({ error: 'Missing fileName or fileBase64.' });
  }

  let buffer;
  try {
    buffer = Buffer.from(fileBase64, 'base64');
  } catch (err) {
    return res.status(400).json({ error: 'Could not decode the uploaded file.' });
  }

  if (buffer.length > MAX_SIZE_BYTES) {
    return res.status(400).json({ error: 'File is too large. Keep it under 4MB.' });
  }

  let resumeText;
  try {
    resumeText = await parsePDF(buffer);
  } catch (err) {
    return res.status(422).json({ error: err.message || 'Could not parse this PDF.' });
  }

  try {
    const resume = await prisma.resume.create({
      data: {
        userEmail: session.user.email,
        fileName,
        resumeText,
        status: 'uploaded',
      },
    });

    return res.status(200).json({ id: resume.id });
  } catch (err) {
    console.error('Failed to save resume:', err);
    return res.status(500).json({ error: 'Could not save the resume. Try again.' });
  }
}
