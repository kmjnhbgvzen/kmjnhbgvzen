import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "SEO Services in Moradabad | Zentrix Infotech",
  description:
    "Get SEO services in Moradabad from Zentrix Infotech: local SEO, on-page and technical SEO, content and reporting to help customers find you on Google today.",
  keywords:
    "SEO services in Moradabad, SEO services Moradabad, SEO company Moradabad, local SEO Moradabad, on-page SEO Moradabad, technical SEO services Moradabad, SEO for small business Moradabad, website optimization Moradabad, Google Maps ranking Moradabad, SEO content writing Moradabad, SEO audit Moradabad, Zentrix Infotech, SEO expert Moradabad, Google Business Profile optimization, organic traffic, SEO reporting",

  alternates: {
    canonical: "https://www.zentrixinfotech.com/moradabad/seo-service-in-moradabad",
  },

  openGraph: {
    title: "SEO Services in Moradabad | Zentrix Infotech",
    description:
      "Get SEO services in Moradabad from Zentrix Infotech: local SEO, on-page and technical SEO, content and reporting to help customers find you on Google today.",
    url: "https://www.zentrixinfotech.com/moradabad/seo-service-in-moradabad",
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
    title: "SEO Services in Moradabad | Zentrix Infotech",
    description:
      "Get SEO services in Moradabad from Zentrix Infotech: local SEO, on-page and technical SEO, content and reporting to help customers find you on Google today.",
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