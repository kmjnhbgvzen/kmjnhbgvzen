import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Mobile App Development in Moradabad | Zentrix Infotech",
  description:
    "Plan, design and launch Android and iOS apps for your Moradabad business with Zentrix Infotech. Idea-to-launch guidance, clear process. Call +91 72488 00839.",
  keywords:
    "mobile app development in Moradabad, mobile app development company Moradabad, Android app development Moradabad, iOS app development Moradabad, cross-platform app development Moradabad, custom mobile app development Moradabad, app development services Moradabad, mobile app developers in Moradabad, business app for Moradabad exporters, hospital appointment app, school parent app, retail ordering app, startup MVP app development, UI/UX design for mobile apps",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/mobile-app-development-in-moradabad",
  },

  openGraph: {
    title: "Mobile App Development in Moradabad | Zentrix Infotech",
    description:
      "Plan, design and launch Android and iOS apps for your Moradabad business with Zentrix Infotech. Idea-to-launch guidance, clear process. Call +91 72488 00839.",
    url: "https://www.zentrixinfotech.com/moradabad/mobile-app-development-in-moradabad",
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
    title: "Mobile App Development in Moradabad | Zentrix Infotech",
    description:
      "Plan, design and launch Android and iOS apps for your Moradabad business with Zentrix Infotech. Idea-to-launch guidance, clear process. Call +91 72488 00839.",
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