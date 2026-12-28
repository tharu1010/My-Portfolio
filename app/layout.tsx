import "@fontsource-variable/manrope";
import "@fontsource-variable/space-grotesk";
import "./style.css";
import { site, github, linkedin } from "../data/profile";
export const metadata = {
  metadataBase: new URL(site),
  title: "Mihiri Tharushika | Full Stack, DevOps & AI/ML",
  description:
    "Full-stack software projects, Weda.lk research and publications by Mihiri Tharushika in Matara, Sri Lanka.",
  openGraph: {
    title: "Mihiri Tharushika · Software engineering, DevOps & AI",
    images: [site + "mihiri-suit.webp"],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Mihiri Tharushika",
              url: site,
              sameAs: [github, linkedin],
              image: site + "mihiri-suit.webp",
            }),
          }}
        />
      </body>
    </html>
  );
}
