import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Ecommerce Website Development Moradabad | Zentrix",
  description:
    "Need ecommerce website development in Moradabad? Zentrix Infotech builds fast, secure, mobile-ready online stores that help you sell across India. Get a quote.",
  keywords:
    "ecommerce website development Moradabad, ecommerce website development company Moradabad, online store development Moradabad, ecommerce web design Moradabad, custom ecommerce website, ecommerce website for small business, online shopping website development, ecommerce store setup, ecommerce development services India, mobile friendly ecommerce website, ecommerce website with payment gateway, ecommerce developer Moradabad, Zentrix Infotech",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/ecommerce-website-development-moradabad",
  },

  openGraph: {
    title: "Ecommerce Website Development Moradabad | Zentrix",
    description:
      "Need ecommerce website development in Moradabad? Zentrix Infotech builds fast, secure, mobile-ready online stores that help you sell across India. Get a quote.",
    url: "https://www.zentrixinfotech.com/moradabad/ecommerce-website-development-moradabad",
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
    title: "Ecommerce Website Development Moradabad | Zentrix",
    description:
      "Need ecommerce website development in Moradabad? Zentrix Infotech builds fast, secure, mobile-ready online stores that help you sell across India. Get a quote.",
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