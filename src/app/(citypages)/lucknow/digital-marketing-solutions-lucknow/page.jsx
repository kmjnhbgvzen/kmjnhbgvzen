import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Digital Marketing Solutions in Lucknow for Growth | Zentrix",

  description:
    "Digital marketing solutions in Lucknow matched to your problem: more calls, better leads, online sales and visibility. Talk to Zentrix Infotech today.",

  keywords: [
    "digital marketing solutions Lucknow",
    "online marketing solutions in Lucknow",
    "digital marketing solutions for small business",
    "lead generation solutions in Lucknow",
    "business growth marketing Lucknow",
    "integrated digital marketing Lucknow",
    "how to get more customer enquiries in Lucknow",
    "how to improve website conversions",
    "digital marketing solutions for retailers in Lucknow",
    "B2B lead generation solutions Lucknow",
    "how to market a local business online",
  ],

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/lucknow/digital-marketing-solutions-lucknow",
  },

  openGraph: {
    title: "Digital Marketing Solutions in Lucknow for Growth | Zentrix",
    description:
      "Digital marketing solutions in Lucknow matched to your problem: more calls, better leads, online sales and visibility. Talk to Zentrix Infotech today.",
    url:
      "https://www.zentrixinfotech.com/lucknow/digital-marketing-solutions-lucknow",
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
    title: "Digital Marketing Solutions in Lucknow for Growth | Zentrix",
    description:
      "Digital marketing solutions in Lucknow matched to your problem: more calls, better leads, online sales and visibility. Talk to Zentrix Infotech today.",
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