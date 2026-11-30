import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Social Media Marketing in Lucknow | Zentrix Infotech",

  description:
    "Social media marketing in Lucknow for local brands: Facebook, Instagram and LinkedIn campaigns that aim for real enquiries and sales. Contact us today.",

  keywords: [
    "social media marketing in Lucknow",
    "social media marketing company in Lucknow",
    "social media agency in Lucknow",
    "Facebook marketing in Lucknow",
    "Instagram marketing in Lucknow",
    "LinkedIn marketing services Lucknow",
    "social media marketing for small business in Lucknow",
    "Instagram ads for boutique in Lucknow",
    "Facebook lead ads for coaching institute",
    "social media marketing cost in Lucknow",
    "social media marketing for real estate in Lucknow",
  ],

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/lucknow/social-media-marketing-in-lucknow",
  },

  openGraph: {
    title: "Social Media Marketing in Lucknow | Zentrix Infotech",
    description:
      "Social media marketing in Lucknow for local brands: Facebook, Instagram and LinkedIn campaigns that aim for real enquiries and sales. Contact us today.",
    url:
      "https://www.zentrixinfotech.com/lucknow/social-media-marketing-in-lucknow",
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
    title: "Social Media Marketing in Lucknow | Zentrix Infotech",
    description:
      "Social media marketing in Lucknow for local brands: Facebook, Instagram and LinkedIn campaigns that aim for real enquiries and sales. Contact us today.",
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