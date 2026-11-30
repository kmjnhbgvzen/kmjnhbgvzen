import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Best Digital Marketing Agency in Lucknow? How to Choose",

  description:
    "Looking for the best digital marketing agency in Lucknow? Learn what to check, what to ask and how Zentrix Infotech can help your business grow.",

  keywords: [
    "best digital marketing agency Lucknow",
    "best digital marketing company in Lucknow",
    "top digital marketing agency in Lucknow",
    "digital marketing agency in Lucknow",
    "SEO agency in Lucknow",
    "PPC agency in Lucknow",
    "how to choose a digital marketing agency in Lucknow",
    "digital marketing agency for small business in Lucknow",
    "questions to ask a digital marketing agency",
    "digital marketing agency charges in Lucknow",
    "lead generation agency in Lucknow",
  ],

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/lucknow/best-digital-marketing-agency-lucknow",
  },

  openGraph: {
    title: "Best Digital Marketing Agency in Lucknow? How to Choose",
    description:
      "Looking for the best digital marketing agency in Lucknow? Learn what to check, what to ask and how Zentrix Infotech can help your business grow.",
    url:
      "https://www.zentrixinfotech.com/lucknow/best-digital-marketing-agency-lucknow",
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
    title: "Best Digital Marketing Agency in Lucknow? How to Choose",
    description:
      "Looking for the best digital marketing agency in Lucknow? Learn what to check, what to ask and how Zentrix Infotech can help your business grow.",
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