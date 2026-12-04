import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "IT Support Moradabad | Zentrix Infotech",
  description:
    "IT support in Moradabad for your website, software, app and cloud setup: fixes, updates, backups and security care. Call Zentrix Infotech at +91 72488 00839.",
  keywords:
    "IT support Moradabad, IT support services Moradabad, website support Moradabad, software support Moradabad, website maintenance Moradabad, cloud support Moradabad, IT support for small business Moradabad, technical support Moradabad, IT support near me Moradabad, app support Moradabad, Zentrix Infotech Moradabad, IT company Buddhi Vihar Moradabad",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/it-support-moradabad",
  },

  openGraph: {
    title: "IT Support Moradabad | Zentrix Infotech",
    description:
      "IT support in Moradabad for your website, software, app and cloud setup: fixes, updates, backups and security care. Call Zentrix Infotech at +91 72488 00839.",
    url: "https://www.zentrixinfotech.com/moradabad/it-support-moradabad",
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
    title: "IT Support Moradabad | Zentrix Infotech",
    description:
      "IT support in Moradabad for your website, software, app and cloud setup: fixes, updates, backups and security care. Call Zentrix Infotech at +91 72488 00839.",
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