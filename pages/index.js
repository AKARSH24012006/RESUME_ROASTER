import Head from 'next/head';
import Link from 'next/link';
import Header from '../components/Header';

const STEPS = [
  {
    emoji: '📤',
    title: 'Upload',
    body: 'Drop in your resume as a PDF. We read the text server-side — nothing leaves our roast kitchen.',
  },
  {
    emoji: '🔥',
    title: 'Get Roasted',
    body: 'An AI career coach with zero chill tears into your formatting, buzzwords, and vague bullet points.',
  },
  {
    emoji: '📈',
    title: 'Get Better',
    body: 'Every roast comes with a real score and specific, actionable fixes — not just jokes.',
  },
];

export default function Home() {
  return (
    <>
      <Head>
        <title>Resume Roaster — Get Roasted. Get Hired.</title>
        <meta
          name="description"
          content="Upload your resume and let an AI career coach roast it — then actually fix it."
        />
      </Head>

      <div className="min-h-screen bg-char font-body">
        <Header />

        <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
          <p className="font-mono text-sm text-gold mb-4 tracking-wide">AI Resume Roaster</p>
          <h1 className="font-display text-6xl md:text-7xl text-white leading-[1.05] mb-6">
            Your resume is about
            <br />
            <span className="bg-flame-gradient bg-clip-text text-transparent">to get roasted</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto mb-10">
            Upload a PDF. Get brutally honest, genuinely useful feedback in under a minute —
            scored, specific, and screenshot-worthy.
          </p>
          <Link
            href="/upload"
            className="inline-flex items-center gap-2 bg-flame-gradient text-white font-semibold px-8 py-3.5 rounded-xl hover:opacity-90 transition-opacity"
          >
            Get Roasted →
          </Link>
        </section>

        <section className="max-w-5xl mx-auto px-6 pb-28 grid sm:grid-cols-3 gap-6">
          {STEPS.map((step) => (
            <div key={step.title} className="bg-charraise border border-charline rounded-2xl p-6">
              <span className="text-3xl" aria-hidden="true">
                {step.emoji}
              </span>
              <h2 className="font-display text-2xl text-white mt-3 mb-2 tracking-wide">
                {step.title}
              </h2>
              <p className="text-gray-400 text-sm leading-6">{step.body}</p>
            </div>
          ))}
        </section>

        <footer className="border-t border-charline px-6 py-8 text-center text-muted text-sm">
          Built for the Finlatics ANDP program.
        </footer>
      </div>
    </>
  );
}
