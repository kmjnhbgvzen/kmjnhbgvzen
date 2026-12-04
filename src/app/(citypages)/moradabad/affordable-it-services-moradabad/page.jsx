import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Affordable IT Services Moradabad | Zentrix Infotech",
  description:
    "Affordable IT services in Moradabad for websites, software, apps, cloud and marketing. Start small, avoid hidden costs and grow in steps. Call +91 72488 00839.",
  keywords:
    "affordable IT services Moradabad, affordable IT company Moradabad, low cost IT services Moradabad, budget IT solutions Moradabad, affordable website development Moradabad, affordable software development Moradabad, affordable IT services for small business Moradabad, cost effective IT services Moradabad, IT services within budget Moradabad, affordable digital marketing Moradabad, Zentrix Infotech Moradabad, IT company Buddhi Vihar Moradabad",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/affordable-it-services-moradabad",
  },

  openGraph: {
    title: "Affordable IT Services Moradabad | Zentrix Infotech",
    description:
      "Affordable IT services in Moradabad for websites, software, apps, cloud and marketing. Start small, avoid hidden costs and grow in steps. Call +91 72488 00839.",
    url: "https://www.zentrixinfotech.com/moradabad/affordable-it-services-moradabad",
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
    title: "Affordable IT Services Moradabad | Zentrix Infotech",
    description:
      "Affordable IT services in Moradabad for websites, software, apps, cloud and marketing. Start small, avoid hidden costs and grow in steps. Call +91 72488 00839.",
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