'use server';

import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { ROUTES } from "@/constants/app";
import { redirect } from "next/navigation";

export async function getCurrentUser() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  return session?.user ?? null;
}

export async function requireUser() {
  const user = await getCurrentUser();

  if (!user) redirect(ROUTES.auth.signin);
  return user;
}