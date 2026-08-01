import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Building in the AI Era",
  description: "A visual presentation about AI capabilities, bottlenecks, and systems thinking.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
