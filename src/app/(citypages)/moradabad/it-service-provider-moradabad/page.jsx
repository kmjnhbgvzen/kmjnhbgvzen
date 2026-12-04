import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "IT Service Provider Moradabad | Zentrix Infotech",
  description:
    "Zentrix Infotech is an IT service provider in Moradabad for websites, software, apps, cloud and digital marketing. See how we work and call +91 72488 00839.",
  keywords:
    "IT service provider Moradabad, IT services provider in Moradabad, IT service company Moradabad, outsourced IT services Moradabad, IT partner for business Moradabad, website and software provider Moradabad, IT solutions provider Moradabad, IT service provider near me Moradabad, hire IT service provider Moradabad, IT service provider for small business Moradabad, Zentrix Infotech Moradabad, IT company Buddhi Vihar Moradabad",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/it-service-provider-moradabad",
  },

  openGraph: {
    title: "IT Service Provider Moradabad | Zentrix Infotech",
    description:
      "Zentrix Infotech is an IT service provider in Moradabad for websites, software, apps, cloud and digital marketing. See how we work and call +91 72488 00839.",
    url: "https://www.zentrixinfotech.com/moradabad/it-service-provider-moradabad",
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
    title: "IT Service Provider Moradabad | Zentrix Infotech",
    description:
      "Zentrix Infotech is an IT service provider in Moradabad for websites, software, apps, cloud and digital marketing. See how we work and call +91 72488 00839.",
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