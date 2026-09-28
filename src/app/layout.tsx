import type { Metadata } from "next";
import { Inter } from "next/font/google";

import NextTopLoader from 'nextjs-toploader';

import { Tooltip, Toast as RadixToast } from "radix-ui";
import { AlertDialogProvider } from "@/components/ui/alertDialog/AlertDialog";
import { DialogProvider } from "@/components/ui/dialog/Dialog";
import { ToastProvider } from "@/components/ui/toast/Toast";

import AlertDialog from "@/components/ui/alertDialog/AlertDialog";
import Dialog from "@/components/ui/dialog/Dialog";
import Toast from "@/components/ui/toast/Toast";

import "@/styles/global.scss";
import "@/styles/tokens.scss";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Selene",
  description: "An assignment tracking app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body>
        <NextTopLoader 
          color='var(--color-primary)'
          initialPosition={0.08}
          crawlSpeed={200}
          height={3}
          crawl={true}
          showSpinner={false}
          easing="ease"
          speed={200}
          shadow={false}
        />
        <Tooltip.Provider
          delayDuration={400}
        >
          <RadixToast.Provider
            duration={3200}
            swipeDirection='right'
          >
            <AlertDialogProvider>
              <DialogProvider>
                <ToastProvider>
                  <AlertDialog>
                    <Dialog>
                      <Toast>
                        { children }
                      </Toast>
                    </Dialog>
                  </AlertDialog>
                </ToastProvider>
              </DialogProvider>
            </AlertDialogProvider>
          </RadixToast.Provider>
        </Tooltip.Provider>        
        { children }
      </body>
    </html>
  );
}