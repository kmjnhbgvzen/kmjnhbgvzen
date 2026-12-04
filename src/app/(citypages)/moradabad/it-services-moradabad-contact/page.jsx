import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "IT Services Moradabad Contact | Zentrix Infotech",
  description:
    "Contact Zentrix Infotech for IT services in Moradabad. Call +91 72488 00839 or WhatsApp us for websites, software, apps, cloud and digital marketing support.",
  keywords:
    "IT services Moradabad contact, IT company Moradabad contact number, contact IT services Moradabad, IT services in Moradabad, IT solutions company Moradabad, software company Moradabad contact, web development company Moradabad contact, IT support Moradabad, IT consulting Moradabad, IT services near me Moradabad, Zentrix Infotech Moradabad, IT company Buddhi Vihar Moradabad",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/it-services-moradabad-contact",
  },

  openGraph: {
    title: "IT Services Moradabad Contact | Zentrix Infotech",
    description:
      "Contact Zentrix Infotech for IT services in Moradabad. Call +91 72488 00839 or WhatsApp us for websites, software, apps, cloud and digital marketing support.",
    url: "https://www.zentrixinfotech.com/moradabad/it-services-moradabad-contact",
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
    title: "IT Services Moradabad Contact | Zentrix Infotech",
    description:
      "Contact Zentrix Infotech for IT services in Moradabad. Call +91 72488 00839 or WhatsApp us for websites, software, apps, cloud and digital marketing support.",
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