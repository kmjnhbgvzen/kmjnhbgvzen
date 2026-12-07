import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Best Web Development Company Moradabad | Zentrix Infotech",
  description:
    "Choosing the best web development company in Moradabad? Use our checklist, see what to verify, and learn how Zentrix Infotech builds fast, SEO-ready websites.",
  keywords:
    "best web development company Moradabad, top web development company in Moradabad, best website development company Moradabad, web development company in Moradabad, best web developers in Moradabad, custom web development Moradabad, how to choose a web development company, professional website development Moradabad, e-commerce website development Moradabad, responsive website design Moradabad, SEO-friendly website development, affordable web development Moradabad, Zentrix Infotech",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/best-web-development-company-moradabad",
  },

  openGraph: {
    title: "Best Web Development Company Moradabad | Zentrix Infotech",
    description:
      "Choosing the best web development company in Moradabad? Use our checklist, see what to verify, and learn how Zentrix Infotech builds fast, SEO-ready websites.",
    url: "https://www.zentrixinfotech.com/moradabad/best-web-development-company-moradabad",
    siteName: "Zentrix Infotech",
    images: [
      {
        url: "https://www.zentrixinfotech.com/zentrix_logo.jpg",
        width: 1200,
        height: 630,
        alt: "Zentrix Infotech Logo",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Best Web Development Company Moradabad | Zentrix Infotech",
    description:
      "Choosing the best web development company in Moradabad? Use our checklist, see what to verify, and learn how Zentrix Infotech builds fast, SEO-ready websites.",
    images: ["https://www.zentrixinfotech.com/zentrix_logo.jpg"],
  },

  icons: {
    icon: "/favicon-v2.ico",
  },
};

export default function Page() {
  return (
    <>
      <Banner />
      <Client />
      <Content />
      <WhyChooseUs />
      <LandingServices />
      <Portfolio />
      <LovedByClients />
    </>
  );
}