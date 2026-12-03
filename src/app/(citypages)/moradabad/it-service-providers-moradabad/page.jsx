import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "IT Service Providers in Moradabad | How to Choose the Best Fit",
  description:
    "Comparing IT service providers in Moradabad? Learn the types, what to check and how Zentrix Infotech helps with web, software, apps, cloud and marketing.",
  keywords:
    "IT service providers Moradabad, IT service provider in Moradabad, IT services company Moradabad, IT solutions provider Moradabad, IT companies in Moradabad, IT service company near me, web development company Moradabad, software development company Moradabad, mobile app development company Moradabad, digital marketing company Moradabad, cloud solutions provider Moradabad, how to choose IT service provider, freelancer vs IT company, IT services for small business, full service IT company Moradabad",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/it-service-providers-moradabad",
  },

  openGraph: {
    title: "IT Service Providers in Moradabad | How to Choose the Best Fit",
    description:
      "Comparing IT service providers in Moradabad? Learn the types, what to check and how Zentrix Infotech helps with web, software, apps, cloud and marketing.",
    url: "https://www.zentrixinfotech.com/moradabad/it-service-providers-moradabad",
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
    title: "IT Service Providers in Moradabad | How to Choose the Best Fit",
    description:
      "Comparing IT service providers in Moradabad? Learn the types, what to check and how Zentrix Infotech helps with web, software, apps, cloud and marketing.",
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