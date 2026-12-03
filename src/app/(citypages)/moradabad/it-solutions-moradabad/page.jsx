import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "IT Solutions in Moradabad | Web, Software & Cloud Solutions",
  description:
    "Looking for IT solutions in Moradabad? Zentrix Infotech builds web, software, mobile and cloud solutions and marketing that solve real business problems.",
  keywords:
    "IT solutions Moradabad, IT solutions company Moradabad, IT solutions provider Moradabad, business IT solutions Moradabad, software solutions Moradabad, IT solutions in Moradabad, web solutions Moradabad, e-commerce solutions Moradabad, custom software solutions, mobile app solutions Moradabad, cloud solutions Moradabad, digital marketing solutions Moradabad, IT solutions for small business, IT solutions for exporters, IT solutions for hospitals, process automation solutions",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/it-solutions-moradabad",
  },

  openGraph: {
    title: "IT Solutions in Moradabad | Web, Software & Cloud Solutions",
    description:
      "Looking for IT solutions in Moradabad? Zentrix Infotech builds web, software, mobile and cloud solutions and marketing that solve real business problems.",
    url: "https://www.zentrixinfotech.com/moradabad/it-solutions-moradabad",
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
    title: "IT Solutions in Moradabad | Web, Software & Cloud Solutions",
    description:
      "Looking for IT solutions in Moradabad? Zentrix Infotech builds web, software, mobile and cloud solutions and marketing that solve real business problems.",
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