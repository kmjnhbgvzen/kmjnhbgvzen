import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Custom Website Development Moradabad | Zentrix",
  description:
    "Looking for custom website development in Moradabad? Zentrix Infotech builds tailor-made, fast, secure and SEO-ready websites for your business. Get a quote.",
  keywords:
    "custom website development Moradabad, custom web development company Moradabad, custom website design Moradabad, tailor-made website development, bespoke website development Moradabad, custom web application development, custom website vs template, custom business website, custom ecommerce website Moradabad, professional website development services, SEO friendly custom website, website developer in Moradabad, Zentrix Infotech",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/custom-website-development-moradabad",
  },

  openGraph: {
    title: "Custom Website Development Moradabad | Zentrix",
    description:
      "Looking for custom website development in Moradabad? Zentrix Infotech builds tailor-made, fast, secure and SEO-ready websites for your business. Get a quote.",
    url: "https://www.zentrixinfotech.com/moradabad/custom-website-development-moradabad",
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
    title: "Custom Website Development Moradabad | Zentrix",
    description:
      "Looking for custom website development in Moradabad? Zentrix Infotech builds tailor-made, fast, secure and SEO-ready websites for your business. Get a quote.",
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