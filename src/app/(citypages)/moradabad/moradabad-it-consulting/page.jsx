import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Moradabad IT Consulting | Zentrix Infotech",
  description:
    "IT consulting in Moradabad to audit your technology, fix what is slow, and plan websites, software, cloud and marketing step by step. Call +91 72488 00839.",
  keywords:
    "Moradabad IT consulting, IT consulting Moradabad, IT consultant Moradabad, IT audit Moradabad, technology consulting Moradabad, digital transformation consulting Moradabad, IT strategy for small business Moradabad, website and software consulting Moradabad, IT roadmap Moradabad, IT advisory services Moradabad, Zentrix Infotech Moradabad, IT consulting company Buddhi Vihar Moradabad",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/moradabad-it-consulting",
  },

  openGraph: {
    title: "Moradabad IT Consulting | Zentrix Infotech",
    description:
      "IT consulting in Moradabad to audit your technology, fix what is slow, and plan websites, software, cloud and marketing step by step. Call +91 72488 00839.",
    url: "https://www.zentrixinfotech.com/moradabad/moradabad-it-consulting",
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
    title: "Moradabad IT Consulting | Zentrix Infotech",
    description:
      "IT consulting in Moradabad to audit your technology, fix what is slow, and plan websites, software, cloud and marketing step by step. Call +91 72488 00839.",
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