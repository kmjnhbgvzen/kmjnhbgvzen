import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Marketing Agency in Moradabad | Zentrix Infotech",
  description:
    "Looking for a marketing agency in Moradabad? Zentrix Infotech offers digital marketing, SEO, social media, ads and websites that bring enquiries. Call now.",
  keywords:
    "marketing agency Moradabad, marketing agency in Moradabad, digital marketing agency Moradabad, marketing company in Moradabad, SEO and social media marketing Moradabad, performance marketing Moradabad, branding and marketing agency Moradabad, full service marketing agency Moradabad, marketing services for small business Moradabad, Google Ads and Meta Ads Moradabad, Zentrix Infotech, lead generation Moradabad, local marketing Moradabad, website and marketing company Moradabad, marketing for exporters",

  alternates: {
    canonical: "https://www.zentrixinfotech.com/moradabad/marketing-agency-moradabad",
  },

  openGraph: {
    title: "Marketing Agency in Moradabad | Zentrix Infotech",
    description:
      "Looking for a marketing agency in Moradabad? Zentrix Infotech offers digital marketing, SEO, social media, ads and websites that bring enquiries. Call now.",
    url: "https://www.zentrixinfotech.com/moradabad/marketing-agency-moradabad",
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
    title: "Marketing Agency in Moradabad | Zentrix Infotech",
    description:
      "Looking for a marketing agency in Moradabad? Zentrix Infotech offers digital marketing, SEO, social media, ads and websites that bring enquiries. Call now.",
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