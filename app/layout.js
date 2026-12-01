import "./globals.css";

export const metadata = {
  title: "Kronos Forged | Precision Alloys",
  description: "Precision forged wheels. Configure a Kronos build and see the fit on your vehicle.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
