import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "IT Services Package Moradabad | Zentrix Infotech",
  description:
    "IT services package in Moradabad by Zentrix Infotech: website, software, app, cloud, SEO and digital marketing in one plan. Call +91 72488 00839.",
  keywords:
    "IT services package Moradabad, IT company in Moradabad, IT services in Moradabad, website development company in Moradabad, website design packages Moradabad, software development company in Moradabad, mobile app development Moradabad, digital marketing company in Moradabad, SEO services in Moradabad, local SEO Moradabad, e-commerce website development Moradabad, export website development Moradabad, cloud solutions Moradabad, UI UX design Moradabad, Zentrix Infotech",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/it-services-package-moradabad",
  },

  openGraph: {
    title: "IT Services Package Moradabad | Zentrix Infotech",
    description:
      "IT services package in Moradabad by Zentrix Infotech: website, software, app, cloud, SEO and digital marketing in one plan. Call +91 72488 00839.",
    url: "https://www.zentrixinfotech.com/moradabad/it-services-package-moradabad",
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
    title: "IT Services Package Moradabad | Zentrix Infotech",
    description:
      "IT services package in Moradabad by Zentrix Infotech: website, software, app, cloud, SEO and digital marketing in one plan. Call +91 72488 00839.",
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