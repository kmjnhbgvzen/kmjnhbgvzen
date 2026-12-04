import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Best IT Company in Moradabad? How to Choose | Zentrix",
  description:
    "Looking for the best IT company in Moradabad? Learn how to judge providers on proof, process and support, and see what Zentrix Infotech can show you. Call today.",
  keywords:
    "best IT company in Moradabad, top IT company Moradabad, IT company in Moradabad, best IT solutions company Moradabad, IT services company Moradabad, software and web development company Moradabad, how to choose IT company Moradabad, trusted IT company Moradabad, IT company near me Moradabad, Zentrix Infotech Moradabad, IT company Buddhi Vihar Moradabad, affordable IT company Moradabad",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/best-it-company-in-moradabad",
  },

  openGraph: {
    title: "Best IT Company in Moradabad? How to Choose | Zentrix",
    description:
      "Looking for the best IT company in Moradabad? Learn how to judge providers on proof, process and support, and see what Zentrix Infotech can show you. Call today.",
    url: "https://www.zentrixinfotech.com/moradabad/best-it-company-in-moradabad",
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
    title: "Best IT Company in Moradabad? How to Choose | Zentrix",
    description:
      "Looking for the best IT company in Moradabad? Learn how to judge providers on proof, process and support, and see what Zentrix Infotech can show you. Call today.",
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