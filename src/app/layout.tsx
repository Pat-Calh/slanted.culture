import "@fontsource/anton/latin-400.css";
import "@fontsource/space-grotesk/latin-500.css";
import "./globals.css";
import Shell from "./NavBar";
export const metadata = {
  title: "Slanted Culture | Drift, skate & streetwear",
  description:
    "A community for drift, skate, street builds and bikes. Explore the scene, shop the first collection and share your build.",
  openGraph: {
    title: "Slanted Culture",
    description: "Drift, skate and the people behind the builds.",
    images: ["https://slantedculture.netlify.app/meet.jpg"],
  },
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
