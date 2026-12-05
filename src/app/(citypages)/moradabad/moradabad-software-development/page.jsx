import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Software Development in Moradabad | Zentrix Infotech",
  description:
    "Moradabad software development by Zentrix Infotech: custom software, web and mobile apps, cloud and support for local businesses. Call +91 72488 00839.",
  keywords:
    "software development in Moradabad, Moradabad software development, custom software development Moradabad, software development services Moradabad, business software Moradabad, web application development Moradabad, mobile app development Moradabad, ERP and CRM software Moradabad, software development company Moradabad, cloud software solutions Moradabad, Zentrix Infotech, IT solutions Moradabad, MVP software development, software for small business, software for exporters",

  alternates: {
    canonical: "https://www.zentrixinfotech.com/moradabad/moradabad-software-development",
  },

  openGraph: {
    title: "Software Development in Moradabad | Zentrix Infotech",
    description:
      "Moradabad software development by Zentrix Infotech: custom software, web and mobile apps, cloud and support for local businesses. Call +91 72488 00839.",
    url: "https://www.zentrixinfotech.com/moradabad/moradabad-software-development",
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
    title: "Software Development in Moradabad | Zentrix Infotech",
    description:
      "Moradabad software development by Zentrix Infotech: custom software, web and mobile apps, cloud and support for local businesses. Call +91 72488 00839.",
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