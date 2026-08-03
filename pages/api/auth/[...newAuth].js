import NextAuth from 'next-auth';
import GitHubProvider from 'next-auth/providers/github';

// File is named [...newAuth].js to match the starter kit's layout.
// The bracket name is just a route param — Next.js still matches every
// request under /api/auth/*, which is all NextAuth's client needs.
export const authOptions = {
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
  ],
  session: {
    strategy: 'jwt',
  },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {},
};

export default NextAuth(authOptions);
