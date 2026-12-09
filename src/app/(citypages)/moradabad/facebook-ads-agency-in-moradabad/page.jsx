import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Facebook Ads Agency in Moradabad | Zentrix Infotech",
  description:
    "Reach the right customers in Moradabad with Facebook ads from Zentrix Infotech: targeting, creatives, lead forms and clear reporting. Call +91 72488 00839.",
  keywords:
    "Facebook ads agency in Moradabad, Facebook advertising agency Moradabad, Facebook ads services Moradabad, Facebook ads management Moradabad, Facebook ads company Moradabad, Facebook lead generation ads Moradabad, Facebook and Instagram ads Moradabad, Facebook ads for small business Moradabad, Meta ads, targeted Facebook campaigns, Facebook retargeting, click to WhatsApp ads, Facebook lead forms, local business ads, Facebook ads reporting",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/facebook-ads-agency-in-moradabad",
  },

  openGraph: {
    title: "Facebook Ads Agency in Moradabad | Zentrix Infotech",
    description:
      "Reach the right customers in Moradabad with Facebook ads from Zentrix Infotech: targeting, creatives, lead forms and clear reporting. Call +91 72488 00839.",
    url: "https://www.zentrixinfotech.com/moradabad/facebook-ads-agency-in-moradabad",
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
    title: "Facebook Ads Agency in Moradabad | Zentrix Infotech",
    description:
      "Reach the right customers in Moradabad with Facebook ads from Zentrix Infotech: targeting, creatives, lead forms and clear reporting. Call +91 72488 00839.",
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