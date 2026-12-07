import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Lead Generation Services in Moradabad | Zentrix Infotech",
  description:
    "Get more qualified enquiries with lead generation services in Moradabad: landing pages, SEO, ads, WhatsApp and follow-up. Talk to Zentrix Infotech for a plan.",
  keywords:
    "lead generation services in Moradabad, lead generation company Moradabad, B2B lead generation Moradabad, online lead generation Moradabad, lead generation for small business, lead generation agency Moradabad, qualified leads Moradabad, landing page design, Google Ads lead generation, Instagram lead generation, WhatsApp lead follow-up, lead generation for clinics and schools, lead generation for exporters, digital marketing Moradabad, Zentrix Infotech",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/lead-generation-services-in-moradabad",
  },

  openGraph: {
    title: "Lead Generation Services in Moradabad | Zentrix Infotech",
    description:
      "Get more qualified enquiries with lead generation services in Moradabad: landing pages, SEO, ads, WhatsApp and follow-up. Talk to Zentrix Infotech for a plan.",
    url: "https://www.zentrixinfotech.com/moradabad/lead-generation-services-in-moradabad",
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
    title: "Lead Generation Services in Moradabad | Zentrix Infotech",
    description:
      "Get more qualified enquiries with lead generation services in Moradabad: landing pages, SEO, ads, WhatsApp and follow-up. Talk to Zentrix Infotech for a plan.",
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