import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        // Industry standard: In a real app, you'd check a database here.
        // For this demo, we'll use predefined accounts.
        if (credentials.email === "admin@quizpro.com" && credentials.password === "admin123") {
          return { id: "1", name: "Admin User", email: "admin@quizpro.com", role: "admin" };
        }

        if (credentials.email === "user@quizpro.com" && credentials.password === "user123") {
          return { id: "2", name: "Student User", email: "user@quizpro.com", role: "user" };
        }

        return null;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).role = token.role;
      }
      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
});
