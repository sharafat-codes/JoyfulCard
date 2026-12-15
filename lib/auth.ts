import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";

import { prisma } from "@/lib/prisma";
import { sendEmail, renderActionEmail } from "@/lib/email";
import { sendMarketingEmail } from "@/lib/email-prefs";
import { SITE_URL } from "@/lib/site";

const origin = SITE_URL.replace(/\/$/, "");

// BETTER_AUTH_SECRET is read from the environment automatically.
//
// baseURL is passed explicitly: when BETTER_AUTH_URL is missing or wrong,
// Better Auth infers an origin from the request, and behind a reverse proxy
// that comes out as http://localhost — every sign-in then fails with
// INVALID_ORIGIN. Development overrides it via BETTER_AUTH_URL=http://localhost:3000.
const baseURL = process.env.BETTER_AUTH_URL?.trim() || origin;

// Origins allowed to post to the auth endpoints (CSRF check). Covers apex and
// www of the canonical domain; AUTH_TRUSTED_ORIGINS adds a staging or
// temporary host as a comma-separated list.
const trustedOrigins = [
  ...new Set(
    [
      baseURL,
      origin,
      ...[baseURL, origin].flatMap((u) => {
        try {
          const { protocol, host } = new URL(u);
          const bare = host.replace(/^www\./, "");
          return [`${protocol}//${bare}`, `${protocol}//www.${bare}`];
        } catch {
          return [];
        }
      }),
      ...(process.env.AUTH_TRUSTED_ORIGINS ?? "")
        .split(",")
        .map((s) => s.trim().replace(/\/$/, ""))
        .filter(Boolean),
    ].filter(Boolean),
  ),
];

const googleClientId = process.env.GOOGLE_CLIENT_ID || process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
const googleConfigured = !!googleClientId && !!process.env.GOOGLE_CLIENT_SECRET;

/** Whether Google social login is available — gates the UI button. */
export const isGoogleAuthEnabled = googleConfigured;

export const auth = betterAuth({
  baseURL,
  trustedOrigins,

  database: prismaAdapter(prisma, {
    provider: "mysql",
  }),

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
    minPasswordLength: 8,
    sendResetPassword: async ({ user, url }) => {
      await sendEmail({
        to: user.email,
        subject: "Reset your InvitifyCard password",
        html: renderActionEmail({
          heading: "Reset your password",
          body: "We received a request to reset your InvitifyCard password. Click the button below to choose a new one. This link expires in 1 hour.",
          buttonLabel: "Reset password",
          buttonUrl: url,
          footnote: "If you didn't request a password reset, you can safely ignore this email.",
        }),
      });
    },
  },

  emailVerification: {
    sendOnSignUp: true,
    autoSignInAfterVerification: true,
    sendVerificationEmail: async ({ user, url }) => {
      await sendEmail({
        to: user.email,
        subject: "Verify your email for InvitifyCard",
        html: renderActionEmail({
          heading: "Confirm your email",
          body: "Welcome to InvitifyCard! Please confirm your email address to secure your account.",
          buttonLabel: "Verify email",
          buttonUrl: url,
          footnote: "If you didn't create an InvitifyCard account, you can ignore this email.",
        }),
      });
    },
  },

  socialProviders: googleConfigured
    ? {
        google: {
          clientId: googleClientId as string,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
        },
      }
    : undefined,

  account: {
    accountLinking: {
      enabled: true,
      trustedProviders: ["google"],
    },
  },

  user: {
    additionalFields: {
      role: { type: "string", required: false, input: false },
      plan: { type: "string", required: false, input: false },
    },
  },

  // Welcome email after any sign-up. Best-effort — never blocks the account.
  databaseHooks: {
    user: {
      create: {
        after: async (user) => {
          try {
            const firstName = (user.name || "").trim().split(/\s+/)[0] || "there";
            await sendMarketingEmail({
              userId: user.id,
              to: user.email,
              subject: "Welcome to InvitifyCard 🎉",
              heading: `Welcome, ${firstName}!`,
              intro: "Your invitations now have a home. A few things you can do right away:",
              bullets: [
                "<strong>Design an invitation</strong> for a wedding, engagement, birthday or any occasion",
                "<strong>Share one link</strong> on WhatsApp — guests tap to open an animated card",
                "<strong>Collect RSVPs</strong> and see who is coming from your dashboard",
              ],
              buttonLabel: "Create an invitation",
              buttonUrl: `${origin}/create`,
              outro: "Almost every design is free to share. Premium adds the photo designs, the invitation website, video download and no watermark.",
            });
          } catch {
            /* welcome email is best-effort */
          }
        },
      },
    },
  },

  session: {
    expiresIn: 60 * 60 * 24 * 30, // 30 days — hosts come back for weeks
    updateAge: 60 * 60 * 24,
  },

  // nextCookies must be last: it forwards Set-Cookie for Server Actions.
  plugins: [nextCookies()],
});

export type Session = typeof auth.$Infer.Session;
