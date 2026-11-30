import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Lucknow E-Commerce Website Development Company | Zentrix",

  description:
    "Need an e-commerce website in Lucknow? Zentrix Info Tech builds fast, mobile-friendly, SEO-ready online stores. Request your free consultation today.",

  keywords: [
    "Lucknow website development company for e-commerce",
    "e-commerce website development in Lucknow",
    "e-commerce website development company in Lucknow",
    "online store development Lucknow",
    "e-commerce website design Lucknow",
    "website development company in Lucknow",
    "e-commerce website cost in Lucknow",
    "online store for chikankari business",
    "custom e-commerce website for small business",
    "mobile-friendly shopping website development",
    "multi-vendor marketplace development in Lucknow",
  ],

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/lucknow/lucknow-website-development-company-for-e-commerce",
  },

  openGraph: {
    title: "Lucknow E-Commerce Website Development Company | Zentrix",
    description:
      "Need an e-commerce website in Lucknow? Zentrix Info Tech builds fast, mobile-friendly, SEO-ready online stores. Request your free consultation today.",
    url:
      "https://www.zentrixinfotech.com/lucknow/lucknow-website-development-company-for-e-commerce",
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
    title: "Lucknow E-Commerce Website Development Company | Zentrix",
    description:
      "Need an e-commerce website in Lucknow? Zentrix Info Tech builds fast, mobile-friendly, SEO-ready online stores. Request your free consultation today.",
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