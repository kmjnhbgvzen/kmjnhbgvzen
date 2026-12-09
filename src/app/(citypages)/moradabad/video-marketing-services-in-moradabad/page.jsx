import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Video Marketing Services in Moradabad | Zentrix Infotech",
  description:
    "Grow your Moradabad business with video marketing from Zentrix Infotech: strategy, scripts, short videos, video ads and reporting. Call +91 72488 00839.",
  keywords:
    "video marketing services in Moradabad, video marketing company Moradabad, video marketing agency Moradabad, short video marketing Moradabad, Reels marketing Moradabad, video ads Moradabad, business video promotion Moradabad, video marketing for small business Moradabad, video marketing strategy, video SEO, video scripts, Instagram Reels and YouTube Shorts, video ads on Facebook, product videos, video on landing pages, video marketing reports",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/video-marketing-services-in-moradabad",
  },

  openGraph: {
    title: "Video Marketing Services in Moradabad | Zentrix Infotech",
    description:
      "Grow your Moradabad business with video marketing from Zentrix Infotech: strategy, scripts, short videos, video ads and reporting. Call +91 72488 00839.",
    url: "https://www.zentrixinfotech.com/moradabad/video-marketing-services-in-moradabad",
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
    title: "Video Marketing Services in Moradabad | Zentrix Infotech",
    description:
      "Grow your Moradabad business with video marketing from Zentrix Infotech: strategy, scripts, short videos, video ads and reporting. Call +91 72488 00839.",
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