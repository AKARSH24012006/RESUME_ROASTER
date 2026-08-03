import { getServerSession } from 'next-auth/next';
import { authOptions } from './auth/[...newAuth]';
import prisma from '../../lib/db';
import { roastResume } from '../../lib/claude';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const session = await getServerSession(req, res, authOptions);
  if (!session?.user?.email) {
    return res.status(401).json({ error: 'Sign in to get roasted.' });
  }

  const { id } = req.body || {};
  if (!id) {
    return res.status(400).json({ error: 'Missing resume id.' });
  }

  const resume = await prisma.resume.findUnique({ where: { id } });

  if (!resume) {
    return res.status(404).json({ error: 'Resume not found.' });
  }
  if (resume.userEmail !== session.user.email) {
    return res.status(403).json({ error: 'This resume does not belong to you.' });
  }

  try {
    const result = await roastResume(resume.resumeText);

    const updated = await prisma.resume.update({
      where: { id },
      data: {
        status: 'roasted',
        score: result.score,
        headline: result.headline,
        roast: result.roast,
        strengths: result.strengths,
        weaknesses: result.weaknesses,
        fixes: result.fixes,
      },
    });

    return res.status(200).json({ id: updated.id });
  } catch (err) {
    console.error('Roast failed:', err);
    await prisma.resume.update({ where: { id }, data: { status: 'failed' } });
    return res.status(502).json({ error: 'The roast failed. Try again in a moment.' });
  }
}
