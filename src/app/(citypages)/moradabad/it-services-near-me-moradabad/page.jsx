import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "IT Services Near Me in Moradabad | Zentrix Infotech",
  description:
    "Searching for IT services near you in Moradabad? Zentrix Infotech offers web, software, app, cloud and digital marketing services with a local office. Call now.",
  keywords:
    "IT services near me Moradabad, IT company near me Moradabad, IT services in Moradabad, local IT services Moradabad, IT solutions company near me, software company near me Moradabad, website development near me Moradabad, mobile app development near me, digital marketing near me Moradabad, custom software Moradabad, cloud services Moradabad, IT services for small business, IT company in Buddhi Vihar Moradabad, affordable IT services Moradabad, IT services for exporters",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/it-services-near-me-moradabad",
  },

  openGraph: {
    title: "IT Services Near Me in Moradabad | Zentrix Infotech",
    description:
      "Searching for IT services near you in Moradabad? Zentrix Infotech offers web, software, app, cloud and digital marketing services with a local office. Call now.",
    url: "https://www.zentrixinfotech.com/moradabad/it-services-near-me-moradabad",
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
    title: "IT Services Near Me in Moradabad | Zentrix Infotech",
    description:
      "Searching for IT services near you in Moradabad? Zentrix Infotech offers web, software, app, cloud and digital marketing services with a local office. Call now.",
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