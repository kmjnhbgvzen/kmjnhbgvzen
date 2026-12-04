import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Top IT Services Moradabad | Zentrix Infotech",
  description:
    "Looking for top IT services in Moradabad? See what top-quality web, software, app, cloud and marketing work looks like, and how to verify it. Call Zentrix today.",
  keywords:
    "top IT services Moradabad, top IT services in Moradabad, leading IT services Moradabad, quality IT services Moradabad, professional IT services Moradabad, IT services company Moradabad, web and software services Moradabad, IT solutions for business Moradabad, trusted IT services Moradabad, IT services near me Moradabad, Zentrix Infotech Moradabad, IT company Buddhi Vihar Moradabad",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/top-it-services-moradabad",
  },

  openGraph: {
    title: "Top IT Services Moradabad | Zentrix Infotech",
    description:
      "Looking for top IT services in Moradabad? See what top-quality web, software, app, cloud and marketing work looks like, and how to verify it. Call Zentrix today.",
    url: "https://www.zentrixinfotech.com/moradabad/top-it-services-moradabad",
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
    title: "Top IT Services Moradabad | Zentrix Infotech",
    description:
      "Looking for top IT services in Moradabad? See what top-quality web, software, app, cloud and marketing work looks like, and how to verify it. Call Zentrix today.",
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