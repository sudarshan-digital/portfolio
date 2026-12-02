import "./globals.css";

export const metadata = {
  title: "Sudarshan B S | Digital Marketing Specialist",
  description:
    "Portfolio of Sudarshan B S — Digital Marketing Specialist focused on SEO, Google Ads, Meta Ads, Social Media, AI SEO and WordPress.",
  keywords:
    "Sudarshan B S, Digital Marketing Specialist, SEO, Google Ads, Meta Ads, Social Media Marketing, AI SEO, WordPress",
  openGraph: {
    title: "Sudarshan B S | Digital Marketing Specialist",
    description:
      "Digital Marketing Specialist portfolio — SEO, paid media, social media, AI SEO and WordPress.",
    type: "website"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}