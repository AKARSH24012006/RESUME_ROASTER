import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../api/auth/[...newAuth]';
import prisma from '../../lib/db';
import Header from '../../components/Header';
import ScoreCircle from '../../components/ScoreCircle';
import FeedbackCard from '../../components/FeedbackCard';

export default function FeedbackPage({ resume }) {
  const router = useRouter();
  const [retrying, setRetrying] = useState(false);
  const [retryError, setRetryError] = useState(null);

  const handleRetry = async () => {
    setRetrying(true);
    setRetryError(null);
    try {
      const res = await fetch('/api/roast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: resume.id }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Retry failed.');
      router.replace(router.asPath);
    } catch (err) {
      setRetryError(err.message);
      setRetrying(false);
    }
  };

  return (
    <>
      <Head>
        <title>{resume.headline ? `${resume.headline} — Resume Roaster` : 'Your Roast — Resume Roaster'}</title>
      </Head>

      <div className="min-h-screen bg-char font-body">
        <Header />

        <main className="max-w-2xl mx-auto px-6 py-16">
          {resume.status === 'roasted' ? (
            <>
              <div className="flex justify-center mb-8">
                <ScoreCircle score={resume.score ?? 0} />
              </div>

              <h1 className="font-display text-3xl text-white text-center mb-4 tracking-wide">
                {resume.headline}
              </h1>
              <p className="text-gray-300 text-center leading-7 mb-12 max-w-lg mx-auto">
                {resume.roast}
              </p>

              <div className="space-y-5">
                <FeedbackCard title="What's working" tone="good" items={resume.strengths || []} />
                <FeedbackCard title="What's not" tone="bad" items={resume.weaknesses || []} />
                <FeedbackCard title="Fix these" tone="fix" items={resume.fixes || []} />
              </div>

              <div className="text-center mt-12">
                <Link
                  href="/upload"
                  className="inline-flex items-center gap-2 bg-flame-gradient text-white font-semibold px-8 py-3.5 rounded-xl hover:opacity-90 transition-opacity"
                >
                  Roast Another Resume
                </Link>
              </div>
            </>
          ) : (
            <div className="bg-charraise border border-charline rounded-2xl p-10 text-center">
              <p className="text-gray-300 mb-5">
                {resume.status === 'failed'
                  ? 'The last roast attempt failed.'
                  : 'This resume was uploaded but never got roasted.'}
              </p>
              <button
                onClick={handleRetry}
                disabled={retrying}
                className="inline-flex items-center gap-2 bg-flame-gradient text-white font-semibold px-6 py-2.5 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {retrying ? 'Roasting...' : 'Try Again'}
              </button>
              {retryError && <p className="mt-4 text-sm text-crimson">{retryError}</p>}
            </div>
          )}
        </main>
      </div>
    </>
  );
}

export async function getServerSideProps(context) {
  const { req, res, params } = context;
  const session = await getServerSession(req, res, authOptions);

  if (!session?.user?.email) {
    return {
      redirect: {
        destination: '/upload',
        permanent: false,
      },
    };
  }

  const record = await prisma.resume.findUnique({ where: { id: params.id } });

  if (!record || record.userEmail !== session.user.email) {
    return { notFound: true };
  }

  return {
    props: {
      resume: {
        id: record.id,
        status: record.status,
        score: record.score,
        headline: record.headline,
        roast: record.roast,
        strengths: record.strengths || [],
        weaknesses: record.weaknesses || [],
        fixes: record.fixes || [],
      },
    },
  };
}
