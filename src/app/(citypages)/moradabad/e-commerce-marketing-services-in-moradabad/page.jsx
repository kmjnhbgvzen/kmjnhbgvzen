import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "E-commerce Marketing Services Moradabad | Zentrix Infotech",
  description:
    "Grow online sales with e-commerce marketing services in Moradabad from Zentrix Infotech: SEO, ads, social media and retargeting that turn visitors into buyers.",
  keywords:
    "e-commerce marketing services in Moradabad, ecommerce marketing Moradabad, online store marketing Moradabad, e-commerce SEO Moradabad, product listing optimization Moradabad, Google Shopping ads Moradabad, Facebook and Instagram ads for online store Moradabad, e-commerce website development Moradabad, grow online sales Moradabad, retargeting ads Moradabad, marketing for handicraft sellers Moradabad, Zentrix Infotech, online selling, conversion rate optimization, cart abandonment, e-commerce growth",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/e-commerce-marketing-services-in-moradabad",
  },

  openGraph: {
    title: "E-commerce Marketing Services Moradabad | Zentrix Infotech",
    description:
      "Grow online sales with e-commerce marketing services in Moradabad from Zentrix Infotech: SEO, ads, social media and retargeting that turn visitors into buyers.",
    url: "https://www.zentrixinfotech.com/moradabad/e-commerce-marketing-services-in-moradabad",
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
    title: "E-commerce Marketing Services Moradabad | Zentrix Infotech",
    description:
      "Grow online sales with e-commerce marketing services in Moradabad from Zentrix Infotech: SEO, ads, social media and retargeting that turn visitors into buyers.",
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