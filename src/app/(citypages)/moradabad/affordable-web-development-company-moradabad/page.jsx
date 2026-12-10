import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Affordable Web Development Company in Moradabad | Zentrix",
  description:
    "Need an affordable web development company in Moradabad? Zentrix Infotech builds fast, mobile-friendly, SEO-ready websites and web apps. Call for a quote.",
  keywords:
    "affordable web development company Moradabad, web development company in Moradabad, affordable website development Moradabad, low cost website design Moradabad, website development services Moradabad, custom website development Moradabad, small business website Moradabad, ecommerce website development Moradabad, responsive website design Moradabad, web application development Moradabad, SEO friendly website development, web developer in Moradabad, Zentrix Infotech",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/affordable-web-development-company-moradabad",
  },

  openGraph: {
    title: "Affordable Web Development Company in Moradabad | Zentrix",
    description:
      "Need an affordable web development company in Moradabad? Zentrix Infotech builds fast, mobile-friendly, SEO-ready websites and web apps. Call for a quote.",
    url: "https://www.zentrixinfotech.com/moradabad/affordable-web-development-company-moradabad",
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
    title: "Affordable Web Development Company in Moradabad | Zentrix",
    description:
      "Need an affordable web development company in Moradabad? Zentrix Infotech builds fast, mobile-friendly, SEO-ready websites and web apps. Call for a quote.",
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