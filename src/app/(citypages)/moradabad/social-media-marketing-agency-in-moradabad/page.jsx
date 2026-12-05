import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Social Media Marketing Agency Moradabad | Zentrix Infotech",
  description:
    "Zentrix Infotech is a social media marketing agency in Moradabad for content, creatives, Instagram and Facebook ads and community care that bring enquiries.",
  keywords:
    "social media marketing agency in Moradabad, social media marketing agency Moradabad, social media marketing Moradabad, social media management Moradabad, Instagram marketing Moradabad, Facebook ads Moradabad, social media content creation Moradabad, social media company Moradabad, social media for small business Moradabad, social media advertising Moradabad, brand promotion Moradabad, Zentrix Infotech, social media posts and reels, community management, lead generation on social media, digital marketing Moradabad",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/social-media-marketing-agency-in-moradabad",
  },

  openGraph: {
    title: "Social Media Marketing Agency Moradabad | Zentrix Infotech",
    description:
      "Zentrix Infotech is a social media marketing agency in Moradabad for content, creatives, Instagram and Facebook ads and community care that bring enquiries.",
    url: "https://www.zentrixinfotech.com/moradabad/social-media-marketing-agency-in-moradabad",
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
    title: "Social Media Marketing Agency Moradabad | Zentrix Infotech",
    description:
      "Zentrix Infotech is a social media marketing agency in Moradabad for content, creatives, Instagram and Facebook ads and community care that bring enquiries.",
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