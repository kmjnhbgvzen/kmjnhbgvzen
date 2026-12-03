import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "IT Outsourcing in Moradabad | Web, Software & App Teams",
  description:
    "Considering IT outsourcing in Moradabad? Learn what to outsource, how it works and how Zentrix Infotech supports web, software, app and cloud projects.",
  keywords:
    "IT outsourcing Moradabad, IT outsourcing company Moradabad, IT outsourcing services Moradabad, outsource IT services Moradabad, software outsourcing Moradabad, web development outsourcing, outsource website development, outsource software development India, IT outsourcing for small business, IT outsourcing vs in-house team, outsourced IT support, IT outsourcing models, outsourcing digital marketing, mobile app outsourcing, benefits of IT outsourcing",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/it-outsourcing-moradabad",
  },

  openGraph: {
    title: "IT Outsourcing in Moradabad | Web, Software & App Teams",
    description:
      "Considering IT outsourcing in Moradabad? Learn what to outsource, how it works and how Zentrix Infotech supports web, software, app and cloud projects.",
    url: "https://www.zentrixinfotech.com/moradabad/it-outsourcing-moradabad",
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
    title: "IT Outsourcing in Moradabad | Web, Software & App Teams",
    description:
      "Considering IT outsourcing in Moradabad? Learn what to outsource, how it works and how Zentrix Infotech supports web, software, app and cloud projects.",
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