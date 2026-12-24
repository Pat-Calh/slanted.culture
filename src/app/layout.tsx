import "@fontsource/anton/latin-400.css";
import "@fontsource/space-grotesk/latin-500.css";
import "./globals.css";
import Shell from "./NavBar";
export const metadata = {
  title: "Slanted Culture — Print Club",
  description: "Automotive art, print editions and stories from the track.",
  robots: { index: false, follow: false },
  icons: { icon: "/SlantedLogo.png" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
