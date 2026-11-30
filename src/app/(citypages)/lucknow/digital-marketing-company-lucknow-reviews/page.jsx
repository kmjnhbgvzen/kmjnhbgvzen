import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Digital Marketing Company Lucknow Reviews: What to Check",

  description:
    "Reading digital marketing company reviews in Lucknow? Learn to spot genuine feedback, compare agencies and ask the right questions before you hire one.",

  keywords: [
    "digital marketing company Lucknow reviews",
    "digital marketing agency reviews Lucknow",
    "best rated digital marketing company in Lucknow",
    "SEO company reviews Lucknow",
    "digital marketing company in Lucknow",
    "Zentrix Infotech reviews",
    "how to check digital marketing agency reviews",
    "how to spot fake reviews of marketing companies",
    "questions to ask a digital marketing agency's clients",
    "is a digital marketing company genuine",
    "choosing a digital marketing company in Lucknow",
  ],

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/lucknow/digital-marketing-company-lucknow-reviews",
  },

  openGraph: {
    title: "Digital Marketing Company Lucknow Reviews: What to Check",
    description:
      "Reading digital marketing company reviews in Lucknow? Learn to spot genuine feedback, compare agencies and ask the right questions before you hire one.",
    url:
      "https://www.zentrixinfotech.com/lucknow/digital-marketing-company-lucknow-reviews",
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
    title: "Digital Marketing Company Lucknow Reviews: What to Check",
    description:
      "Reading digital marketing company reviews in Lucknow? Learn to spot genuine feedback, compare agencies and ask the right questions before you hire one.",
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