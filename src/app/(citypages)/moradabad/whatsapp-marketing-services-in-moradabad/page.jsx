import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "WhatsApp Marketing Services in Moradabad | Zentrix Infotech",
  description:
    "Grow with WhatsApp marketing services in Moradabad: business profile setup, opt-in lists, broadcasts, click-to-chat and follow-ups. Talk to Zentrix Infotech.",
  keywords:
    "WhatsApp marketing services in Moradabad, WhatsApp marketing company Moradabad, WhatsApp business marketing Moradabad, WhatsApp broadcast marketing, WhatsApp marketing for small business, click to WhatsApp ads, WhatsApp catalogue for business, WhatsApp Business app setup, WhatsApp customer follow-up, WhatsApp lead generation, WhatsApp marketing for clinics, WhatsApp for e-commerce, digital marketing Moradabad, Zentrix Infotech",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/whatsapp-marketing-services-in-moradabad",
  },

  openGraph: {
    title: "WhatsApp Marketing Services in Moradabad | Zentrix Infotech",
    description:
      "Grow with WhatsApp marketing services in Moradabad: business profile setup, opt-in lists, broadcasts, click-to-chat and follow-ups. Talk to Zentrix Infotech.",
    url: "https://www.zentrixinfotech.com/moradabad/whatsapp-marketing-services-in-moradabad",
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
    title: "WhatsApp Marketing Services in Moradabad | Zentrix Infotech",
    description:
      "Grow with WhatsApp marketing services in Moradabad: business profile setup, opt-in lists, broadcasts, click-to-chat and follow-ups. Talk to Zentrix Infotech.",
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