import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

let lastCleanupTime = 0;
const ONE_HOUR = 1000 * 60 * 60;

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });
export const auth = betterAuth({
  emailAndPassword: {
    enabled: true
  },
  baseURL: process.env.BETTER_AUTH_URL, 
  trustedOrigins: [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    ...(process.env.VERCEL_URL ? [`https://${process.env.VERCEL_URL}`] : [])
  ],
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  advanced: {
    database: {
      generateId: 'uuid'
    }
  },
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60 
    }
  },
  plugins: [
    {
      id: "local-session-cleaner",
      hooks: {
        before: [{
          matcher: () => true,
          handler: async () => {
            if (process.env.NODE_ENV === "development") {
              const now = Date.now();
              
              if (now - lastCleanupTime > ONE_HOUR) {
                lastCleanupTime = now;
                
                prisma.session.deleteMany({
                  where: { expiresAt: { lt: new Date() } }
                }).then((res) => {
                  if (res.count > 0) console.log(`[Dev Cleanup] Deleted ${res.count} expired sessions.`);
                }).catch(console.error);
              }
            }
          }
        }]
      }
    }
  ]
});