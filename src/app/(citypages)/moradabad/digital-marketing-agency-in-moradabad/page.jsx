import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Digital Marketing Agency in Moradabad | Zentrix Infotech",
  description:
    "Zentrix Infotech is a digital marketing agency in Moradabad for SEO, social media, Google and Meta ads, content and websites that turn visitors into leads.",
  keywords:
    "digital marketing agency in Moradabad, digital marketing agency Moradabad, digital marketing company Moradabad, SEO services Moradabad, social media marketing Moradabad, Google Ads agency Moradabad, Meta Ads Moradabad, local SEO Moradabad, lead generation Moradabad, digital marketing for small business Moradabad, content marketing Moradabad, Zentrix Infotech, online marketing Moradabad, performance marketing, website and marketing company, WhatsApp marketing",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/digital-marketing-agency-in-moradabad",
  },

  openGraph: {
    title: "Digital Marketing Agency in Moradabad | Zentrix Infotech",
    description:
      "Zentrix Infotech is a digital marketing agency in Moradabad for SEO, social media, Google and Meta ads, content and websites that turn visitors into leads.",
    url: "https://www.zentrixinfotech.com/moradabad/digital-marketing-agency-in-moradabad",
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
    title: "Digital Marketing Agency in Moradabad | Zentrix Infotech",
    description:
      "Zentrix Infotech is a digital marketing agency in Moradabad for SEO, social media, Google and Meta ads, content and websites that turn visitors into leads.",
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