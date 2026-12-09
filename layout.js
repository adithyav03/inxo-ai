
import "../globals.css";

export const metadata = {
  title: "INXO AI",
  description: "Your intelligence. One destination.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
