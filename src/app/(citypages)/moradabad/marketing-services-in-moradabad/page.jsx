import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Marketing Services in Moradabad | Zentrix Infotech",
  description:
    "Grow your Moradabad business with marketing services from Zentrix Infotech: SEO, social media, paid ads, content and web support. Call +91 72488 00839.",
  keywords:
    "marketing services in Moradabad, marketing company Moradabad, digital marketing services Moradabad, online marketing services Moradabad, business marketing services Moradabad, SEO and social media marketing Moradabad, marketing solutions for small business Moradabad, lead generation marketing Moradabad, local SEO, Google Ads and Meta Ads, content marketing, landing page design, marketing strategy for local business, marketing reports and tracking",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/marketing-services-in-moradabad",
  },

  openGraph: {
    title: "Marketing Services in Moradabad | Zentrix Infotech",
    description:
      "Grow your Moradabad business with marketing services from Zentrix Infotech: SEO, social media, paid ads, content and web support. Call +91 72488 00839.",
    url: "https://www.zentrixinfotech.com/moradabad/marketing-services-in-moradabad",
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
    title: "Marketing Services in Moradabad | Zentrix Infotech",
    description:
      "Grow your Moradabad business with marketing services from Zentrix Infotech: SEO, social media, paid ads, content and web support. Call +91 72488 00839.",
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