import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "IT Service Companies in Moradabad | Zentrix Infotech",
  description:
    "Compare IT service companies in Moradabad by type, services and support. Learn how to shortlist the right partner and what Zentrix Infotech offers. Call now.",
  keywords:
    "Moradabad IT service companies, IT service companies in Moradabad, IT companies in Moradabad, IT service providers Moradabad, software and web development companies Moradabad, IT solutions companies Moradabad, how to choose an IT company Moradabad, IT services for small business Moradabad, digital IT company Moradabad, IT outsourcing companies Moradabad, Zentrix Infotech, IT company near me, IT partner for startups, IT vendor comparison, IT services Moradabad",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/moradabad-it-service-companies",
  },

  openGraph: {
    title: "IT Service Companies in Moradabad | Zentrix Infotech",
    description:
      "Compare IT service companies in Moradabad by type, services and support. Learn how to shortlist the right partner and what Zentrix Infotech offers. Call now.",
    url: "https://www.zentrixinfotech.com/moradabad/moradabad-it-service-companies",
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
    title: "IT Service Companies in Moradabad | Zentrix Infotech",
    description:
      "Compare IT service companies in Moradabad by type, services and support. Learn how to shortlist the right partner and what Zentrix Infotech offers. Call now.",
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