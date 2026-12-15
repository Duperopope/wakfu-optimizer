import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wakfu Optimizer | Build Planner",
  description:
    "Optimiseur de builds pour WAKFU — equipement, sorts, aptitudes, enchantements.",
  openGraph: {
    title: "Wakfu Optimizer | Build Planner",
    description:
      "Optimiseur de builds pour WAKFU — equipement, sorts, aptitudes, enchantements.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning className="min-h-screen flex flex-col">
      <body
        className={"font-sans bg-bg-darker text-primary antialiased flex-1 flex flex-col overflow-hidden"}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
