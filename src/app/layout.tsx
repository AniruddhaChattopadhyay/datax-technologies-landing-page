import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DataX Technologies | MVP Development for Startups",
  description: "DataX Technologies is an IT services and consulting firm specializing in helping startups bring their MVPs to life. From idea to launch, we build your vision.",
  keywords: ["MVP development", "startup consulting", "IT services", "software development", "DataX Technologies"],
  openGraph: {
    title: "DataX Technologies | MVP Development for Startups",
    description: "We help startups transform ideas into reality. Expert MVP development and IT consulting services.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
