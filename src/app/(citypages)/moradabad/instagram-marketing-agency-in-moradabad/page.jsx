import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Instagram Marketing Agency in Moradabad | Zentrix Infotech",
  description:
    "Grow your Moradabad business on Instagram with Zentrix Infotech: profile setup, Reels, content, paid ads and clear reporting. Call +91 72488 00839 today.",
  keywords:
    "Instagram marketing agency in Moradabad, Instagram marketing services Moradabad, Instagram marketing company Moradabad, Instagram ads agency Moradabad, social media marketing agency Moradabad, Instagram Reels marketing Moradabad, Instagram management services Moradabad, Instagram marketing for small business Moradabad, Instagram profile optimization, Instagram content calendar, Instagram lead generation, Instagram Stories and Reels, Instagram ads for local business, Instagram analytics and reporting",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/instagram-marketing-agency-in-moradabad",
  },

  openGraph: {
    title: "Instagram Marketing Agency in Moradabad | Zentrix Infotech",
    description:
      "Grow your Moradabad business on Instagram with Zentrix Infotech: profile setup, Reels, content, paid ads and clear reporting. Call +91 72488 00839 today.",
    url: "https://www.zentrixinfotech.com/moradabad/instagram-marketing-agency-in-moradabad",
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
    title: "Instagram Marketing Agency in Moradabad | Zentrix Infotech",
    description:
      "Grow your Moradabad business on Instagram with Zentrix Infotech: profile setup, Reels, content, paid ads and clear reporting. Call +91 72488 00839 today.",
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