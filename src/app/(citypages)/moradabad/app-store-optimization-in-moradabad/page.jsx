import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "App Store Optimization in Moradabad | Zentrix Infotech",
  description:
    "App Store Optimization in Moradabad by Zentrix Infotech: keyword research, store listing, screenshots, ratings and tracking. Call +91 72488 00839.",
  keywords:
    "app store optimization in Moradabad, ASO services Moradabad, app store optimization company Moradabad, Google Play optimization Moradabad, App Store ranking help Moradabad, app marketing Moradabad, mobile app promotion Moradabad, app listing optimization Moradabad, app keyword research, app screenshots design, app title and description, app ratings and reviews, Hindi and Hinglish app keywords, app install conversion, mobile app marketing",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/app-store-optimization-in-moradabad",
  },

  openGraph: {
    title: "App Store Optimization in Moradabad | Zentrix Infotech",
    description:
      "App Store Optimization in Moradabad by Zentrix Infotech: keyword research, store listing, screenshots, ratings and tracking. Call +91 72488 00839.",
    url: "https://www.zentrixinfotech.com/moradabad/app-store-optimization-in-moradabad",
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
    title: "App Store Optimization in Moradabad | Zentrix Infotech",
    description:
      "App Store Optimization in Moradabad by Zentrix Infotech: keyword research, store listing, screenshots, ratings and tracking. Call +91 72488 00839.",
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