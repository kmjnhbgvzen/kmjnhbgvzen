import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "PPC Google Ads Agency in Moradabad | Zentrix Infotech",
  description:
    "Zentrix Infotech is a PPC and Google Ads agency in Moradabad running search, display and local campaigns that bring calls, forms and WhatsApp enquiries.",
  keywords:
    "PPC Google Ads agency in Moradabad, Google Ads agency Moradabad, PPC services Moradabad, Google Ads management Moradabad, PPC company Moradabad, pay per click advertising Moradabad, Google Ads for small business Moradabad, search ads Moradabad, lead generation Google Ads Moradabad, local PPC Moradabad, Google Ads expert Moradabad, Zentrix Infotech, PPC campaign management, Google Ads landing pages, call tracking, remarketing ads, performance marketing",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/ppc-google-ads-agency-in-moradabad",
  },

  openGraph: {
    title: "PPC Google Ads Agency in Moradabad | Zentrix Infotech",
    description:
      "Zentrix Infotech is a PPC and Google Ads agency in Moradabad running search, display and local campaigns that bring calls, forms and WhatsApp enquiries.",
    url: "https://www.zentrixinfotech.com/moradabad/ppc-google-ads-agency-in-moradabad",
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
    title: "PPC Google Ads Agency in Moradabad | Zentrix Infotech",
    description:
      "Zentrix Infotech is a PPC and Google Ads agency in Moradabad running search, display and local campaigns that bring calls, forms and WhatsApp enquiries.",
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