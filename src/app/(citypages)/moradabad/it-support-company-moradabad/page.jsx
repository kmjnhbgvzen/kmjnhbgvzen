import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "IT Support Company in Moradabad | Website & Software Help",
  description:
    "Need an IT support company in Moradabad? Zentrix Infotech helps with website, software, app and cloud issues, maintenance and updates. Call for a quick chat.",
  keywords:
    "IT support company Moradabad, IT support services Moradabad, IT support in Moradabad, technical support company Moradabad, IT helpdesk Moradabad, IT maintenance company Moradabad, website support company Moradabad, software support company Moradabad, mobile app support, cloud hosting support, website malware removal, IT support for small business, outsourced IT support, IT support near me Moradabad, IT support company vs freelancer",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/it-support-company-moradabad",
  },

  openGraph: {
    title: "IT Support Company in Moradabad | Website & Software Help",
    description:
      "Need an IT support company in Moradabad? Zentrix Infotech helps with website, software, app and cloud issues, maintenance and updates. Call for a quick chat.",
    url: "https://www.zentrixinfotech.com/moradabad/it-support-company-moradabad",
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
    title: "IT Support Company in Moradabad | Website & Software Help",
    description:
      "Need an IT support company in Moradabad? Zentrix Infotech helps with website, software, app and cloud issues, maintenance and updates. Call for a quick chat.",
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