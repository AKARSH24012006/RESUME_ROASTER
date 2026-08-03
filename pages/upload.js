import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { useSession, signIn } from 'next-auth/react';
import Header from '../components/Header';
import UploadDropzone from '../components/UploadDropzone';

const ROASTING_LINES = [
  'Reading your bullet points...',
  'Counting how many times you wrote "synergy"...',
  'Judging your font choices...',
  'Checking if "detail-oriented" has a typo near it...',
  'Writing the roast...',
];

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      const base64 = typeof result === 'string' ? result.split(',')[1] : '';
      resolve(base64);
    };
    reader.onerror = () => reject(new Error('Could not read the file.'));
    reader.readAsDataURL(file);
  });
}

export default function UploadPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [stage, setStage] = useState('idle'); // idle | uploading | roasting | error
  const [error, setError] = useState(null);
  const [lineIndex, setLineIndex] = useState(0);

  const handleFileSelected = async (file) => {
    setError(null);
    setStage('uploading');

    try {
      const fileBase64 = await fileToBase64(file);

      const uploadRes = await fetch('/api/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fileName: file.name, fileBase64 }),
      });
      const uploadData = await uploadRes.json();

      if (!uploadRes.ok) {
        throw new Error(uploadData.error || 'Upload failed.');
      }

      setStage('roasting');
      const cycle = setInterval(() => {
        setLineIndex((i) => (i + 1) % ROASTING_LINES.length);
      }, 1400);

      const roastRes = await fetch('/api/roast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: uploadData.id }),
      });
      const roastData = await roastRes.json();
      clearInterval(cycle);

      if (!roastRes.ok) {
        throw new Error(roastData.error || 'Roast failed.');
      }

      router.push(`/feedback/${roastData.id}`);
    } catch (err) {
      setError(err.message || 'Something went wrong.');
      setStage('error');
    }
  };

  return (
    <>
      <Head>
        <title>Get Roasted — Resume Roaster</title>
      </Head>

      <div className="min-h-screen bg-char font-body">
        <Header />

        <main className="max-w-xl mx-auto px-6 py-20">
          <h1 className="font-display text-4xl text-white text-center mb-2 tracking-wide">
            Upload your resume
          </h1>
          <p className="text-muted text-center mb-10">PDF only, under 4MB. Text-based, not scanned.</p>

          {status === 'loading' ? null : !session ? (
            <div className="bg-charraise border border-charline rounded-2xl p-10 text-center">
              <p className="text-gray-300 mb-5">Sign in to upload a resume and get roasted.</p>
              <button
                onClick={() => signIn('github')}
                className="inline-flex items-center gap-2 bg-white text-char font-medium px-6 py-2.5 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Sign in with GitHub
              </button>
            </div>
          ) : stage === 'roasting' ? (
            <div className="bg-charraise border border-charline rounded-2xl p-10 text-center">
              <span className="text-5xl animate-flicker inline-block" aria-hidden="true">
                🔥
              </span>
              <p className="text-white font-medium mt-4">{ROASTING_LINES[lineIndex]}</p>
            </div>
          ) : stage === 'uploading' ? (
            <div className="bg-charraise border border-charline rounded-2xl p-10 text-center">
              <span className="text-5xl inline-block animate-spin-slow" aria-hidden="true">
                📄
              </span>
              <p className="text-white font-medium mt-4">Uploading &amp; reading your PDF...</p>
            </div>
          ) : (
            <>
              <UploadDropzone onFileSelected={handleFileSelected} disabled={false} />
              {stage === 'error' && error && (
                <p className="mt-4 text-sm text-crimson text-center">{error}</p>
              )}
            </>
          )}
        </main>
      </div>
    </>
  );
}
