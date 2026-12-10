import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Shopify Development Services Moradabad | Zentrix",
  description:
    "Need Shopify development services in Moradabad? Zentrix Infotech builds, customises and supports fast, mobile-ready online stores. Call for a quote today.",
  keywords:
    "Shopify development services Moradabad, Shopify development company Moradabad, Shopify developer Moradabad, Shopify store development Moradabad, Shopify website design Moradabad, custom Shopify development, Shopify store setup, Shopify theme customization, Shopify store migration, Shopify ecommerce development India, ecommerce website development Moradabad, online store development Moradabad, Zentrix Infotech",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/shopify-development-services-moradabad",
  },

  openGraph: {
    title: "Shopify Development Services Moradabad | Zentrix",
    description:
      "Need Shopify development services in Moradabad? Zentrix Infotech builds, customises and supports fast, mobile-ready online stores. Call for a quote today.",
    url: "https://www.zentrixinfotech.com/moradabad/shopify-development-services-moradabad",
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
    title: "Shopify Development Services Moradabad | Zentrix",
    description:
      "Need Shopify development services in Moradabad? Zentrix Infotech builds, customises and supports fast, mobile-ready online stores. Call for a quote today.",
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