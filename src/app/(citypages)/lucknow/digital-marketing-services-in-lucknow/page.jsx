import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Digital Marketing Services in Lucknow | Zentrix Infotech",

  description:
    "Grow your business with digital marketing services in Lucknow: SEO, Google Ads, Meta Ads, LinkedIn and local search. Talk to Zentrix Infotech today.",

  keywords: [
    "digital marketing services in Lucknow",
    "digital marketing company in Lucknow",
    "digital marketing agency in Lucknow",
    "SEO services in Lucknow",
    "Google Ads services in Lucknow",
    "social media marketing in Lucknow",
    "local SEO services for small business in Lucknow",
    "Facebook and Instagram ads agency in Lucknow",
    "Google Business Profile optimisation Lucknow",
    "B2B lead generation company in Lucknow",
    "digital marketing cost in Lucknow",
  ],

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/lucknow/digital-marketing-services-in-lucknow",
  },

  openGraph: {
    title: "Digital Marketing Services in Lucknow | Zentrix Infotech",
    description:
      "Grow your business with digital marketing services in Lucknow: SEO, Google Ads, Meta Ads, LinkedIn and local search. Talk to Zentrix Infotech today.",
    url:
      "https://www.zentrixinfotech.com/lucknow/digital-marketing-services-in-lucknow",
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
    title: "Digital Marketing Services in Lucknow | Zentrix Infotech",
    description:
      "Grow your business with digital marketing services in Lucknow: SEO, Google Ads, Meta Ads, LinkedIn and local search. Talk to Zentrix Infotech today.",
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