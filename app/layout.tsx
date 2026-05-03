import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sheets Validator – Database constraints for Google Sheets",
  description: "Add required fields, data types, foreign keys, and unique constraints to Google Sheets. Real-time validation for small teams."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d9813644-083d-461a-9327-2ac1dac7ac4a"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
