import Link from 'next/link';
import { useSession, signIn, signOut } from 'next-auth/react';

export default function Header() {
  const { data: session, status } = useSession();

  return (
    <header className="sticky top-0 z-50 bg-char/90 backdrop-blur border-b border-charline">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-display text-2xl tracking-wide text-white">
          <span aria-hidden="true">🔥</span>
          Resume Roaster
        </Link>

        <nav className="flex items-center gap-5 text-sm">
          <Link href="/upload" className="text-gray-300 hover:text-ember transition-colors">
            Get Roasted
          </Link>

          {status === 'loading' ? null : session ? (
            <div className="flex items-center gap-3">
              {session.user?.image ? (
                <img
                  src={session.user.image}
                  alt=""
                  className="w-7 h-7 rounded-full border border-charline"
                />
              ) : null}
              <button
                onClick={() => signOut({ callbackUrl: '/' })}
                className="text-gray-300 hover:text-white transition-colors"
              >
                Sign out
              </button>
            </div>
          ) : (
            <button
              onClick={() => signIn('github')}
              className="inline-flex items-center gap-2 bg-white text-char font-medium px-4 py-1.5 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Sign in
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
