import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "IT Services Cost in Moradabad | Zentrix Infotech",
  description:
    "Understand IT services cost in Moradabad: what affects pricing, one-time vs monthly costs and how to compare quotes. Get a written quote from Zentrix Infotech.",
  keywords:
    "Moradabad IT services cost, IT services cost in Moradabad, IT services pricing Moradabad, website development cost Moradabad, software development cost Moradabad, mobile app development cost Moradabad, IT maintenance cost Moradabad, cloud services cost Moradabad, IT budget for small business Moradabad, how much do IT services cost, Zentrix Infotech, IT quote Moradabad, IT services for small business, one-time vs monthly IT cost, IT outsourcing cost",

  alternates: {
    canonical: "https://www.zentrixinfotech.com/moradabad/moradabad-it-services-cost",
  },

  openGraph: {
    title: "IT Services Cost in Moradabad | Zentrix Infotech",
    description:
      "Understand IT services cost in Moradabad: what affects pricing, one-time vs monthly costs and how to compare quotes. Get a written quote from Zentrix Infotech.",
    url: "https://www.zentrixinfotech.com/moradabad/moradabad-it-services-cost",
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
    title: "IT Services Cost in Moradabad | Zentrix Infotech",
    description:
      "Understand IT services cost in Moradabad: what affects pricing, one-time vs monthly costs and how to compare quotes. Get a written quote from Zentrix Infotech.",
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