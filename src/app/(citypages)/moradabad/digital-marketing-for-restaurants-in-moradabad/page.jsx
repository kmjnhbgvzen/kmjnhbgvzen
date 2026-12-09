import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Digital Marketing for Restaurants in Moradabad | Zentrix",
  description:
    "Digital marketing for restaurants in Moradabad by Zentrix Infotech: Google Maps, social media, ads, online ordering and reviews. Call +91 72488 00839.",
  keywords:
    "digital marketing for restaurants in Moradabad, restaurant digital marketing Moradabad, restaurant marketing services Moradabad, restaurant social media marketing Moradabad, food business marketing Moradabad, cafe and bakery marketing Moradabad, restaurant website design Moradabad, online food ordering website Moradabad, Google Business Profile for restaurants, Instagram Reels for food, restaurant reviews, online menu, table booking, restaurant ads, WhatsApp ordering",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/digital-marketing-for-restaurants-in-moradabad",
  },

  openGraph: {
    title: "Digital Marketing for Restaurants in Moradabad | Zentrix",
    description:
      "Digital marketing for restaurants in Moradabad by Zentrix Infotech: Google Maps, social media, ads, online ordering and reviews. Call +91 72488 00839.",
    url: "https://www.zentrixinfotech.com/moradabad/digital-marketing-for-restaurants-in-moradabad",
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
    title: "Digital Marketing for Restaurants in Moradabad | Zentrix",
    description:
      "Digital marketing for restaurants in Moradabad by Zentrix Infotech: Google Maps, social media, ads, online ordering and reviews. Call +91 72488 00839.",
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