import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Tooltip } from "radix-ui";

import "@/styles/global.scss";
import "@/styles/tokens/index.scss";

import React from "react";
import Toast, { ToastProvider } from "@/components/ui/toast/Toast";
import AlertDialog, { AlertDialogProvider } from "@/components/ui/alertDialog/AlertDialog";
import Dialog, { DialogProvider } from "@/components/ui/dialog/Dialog";
import Snackbar, { SnackbarProvider } from "@/components/ui/snackbar/snackbar";
import { QueryClientProvider } from "@tanstack/react-query";
import { QueryProvider } from "@/contexts/Query";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"]
});

export const metadata: Metadata = {
  title: "Selene",
  description: "An assignment tracker web application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body>
        <QueryProvider>
          <Tooltip.Provider
            delayDuration={400}
          >
            <AlertDialogProvider>
              <DialogProvider>
                <ToastProvider>
                  <SnackbarProvider>
                    <AlertDialog>
                      <Dialog>
                        <Toast>
                          <Snackbar>
                            { children }
                          </Snackbar>
                        </Toast>
                      </Dialog>
                    </AlertDialog>
                  </SnackbarProvider>
                </ToastProvider>
              </DialogProvider>
            </AlertDialogProvider>
          </Tooltip.Provider>
        </QueryProvider>
      </body>
    </html>
  );
}
