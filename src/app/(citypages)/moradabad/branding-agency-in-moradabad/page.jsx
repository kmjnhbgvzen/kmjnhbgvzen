import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Branding Agency in Moradabad | Brand Identity – Zentrix",
  description:
    "Build a brand people remember with a branding agency in Moradabad: logo, brand identity, website and digital presence. Talk to Zentrix Infotech for a plan.",
  keywords:
    "branding agency in Moradabad, branding company Moradabad, brand identity design Moradabad, logo design Moradabad, brand strategy Moradabad, branding services Moradabad, creative branding solutions for business, rebranding services, brand guidelines, branding for small business, branding for exporters, branding for clinics and hospitals, brand consistency, website and branding, Zentrix Infotech",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/branding-agency-in-moradabad",
  },

  openGraph: {
    title: "Branding Agency in Moradabad | Brand Identity – Zentrix",
    description:
      "Build a brand people remember with a branding agency in Moradabad: logo, brand identity, website and digital presence. Talk to Zentrix Infotech for a plan.",
    url: "https://www.zentrixinfotech.com/moradabad/branding-agency-in-moradabad",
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
    title: "Branding Agency in Moradabad | Brand Identity – Zentrix",
    description:
      "Build a brand people remember with a branding agency in Moradabad: logo, brand identity, website and digital presence. Talk to Zentrix Infotech for a plan.",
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