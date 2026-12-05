import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Best IT Support Company Moradabad | Zentrix Infotech",
  description:
    "Choosing the best IT support company in Moradabad? See what good support looks like and how Zentrix Infotech supports websites, apps, software and cloud systems.",
  keywords:
    "best IT support company Moradabad, IT support company in Moradabad, IT support services Moradabad, website support and maintenance Moradabad, software support company Moradabad, mobile app maintenance Moradabad, cloud support services Moradabad, annual maintenance contract IT Moradabad, IT support for small business Moradabad, reliable IT support Moradabad, Zentrix Infotech, IT solutions Moradabad, website maintenance, software maintenance, technical support for business",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/best-it-support-company-moradabad",
  },

  openGraph: {
    title: "Best IT Support Company Moradabad | Zentrix Infotech",
    description:
      "Choosing the best IT support company in Moradabad? See what good support looks like and how Zentrix Infotech supports websites, apps, software and cloud systems.",
    url: "https://www.zentrixinfotech.com/moradabad/best-it-support-company-moradabad",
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
    title: "Best IT Support Company Moradabad | Zentrix Infotech",
    description:
      "Choosing the best IT support company in Moradabad? See what good support looks like and how Zentrix Infotech supports websites, apps, software and cloud systems.",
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