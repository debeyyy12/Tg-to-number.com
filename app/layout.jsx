
import "./globals.css";

export const metadata = {
  title: "TG To Number Scanner",
  description: "Telegram Number Lookup Tool",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
