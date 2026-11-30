import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "How to Choose a Digital Marketing Agency in Lucknow",

  description:
    "How to choose a digital marketing agency in Lucknow: a step-by-step process with a brief template, scorecard, contract checks and first-month plan.",

  keywords: [
    "how to choose digital marketing agency in Lucknow",
    "choosing a digital marketing company in Lucknow",
    "hire digital marketing agency Lucknow",
    "digital marketing agency checklist",
    "digital marketing agency in Lucknow",
    "compare digital marketing proposals",
    "what to check before hiring a digital marketing agency",
    "digital marketing agency brief template",
    "digital marketing contract checklist",
    "freelancer vs digital marketing agency",
    "how to compare digital marketing quotations",
  ],

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/lucknow/how-to-choose-digital-marketing-agency-in-lucknow",
  },

  openGraph: {
    title: "How to Choose a Digital Marketing Agency in Lucknow",
    description:
      "How to choose a digital marketing agency in Lucknow: a step-by-step process with a brief template, scorecard, contract checks and first-month plan.",
    url:
      "https://www.zentrixinfotech.com/lucknow/how-to-choose-digital-marketing-agency-in-lucknow",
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
    title: "How to Choose a Digital Marketing Agency in Lucknow",
    description:
      "How to choose a digital marketing agency in Lucknow: a step-by-step process with a brief template, scorecard, contract checks and first-month plan.",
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