import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="relative min-h-screen bg-slate-50">
          {children}
        </div>
      </body>
    </html>
  );
}