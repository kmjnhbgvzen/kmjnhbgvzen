import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Influencer Marketing Agency in Moradabad | Zentrix Infotech",
  description:
    "Plan honest, trackable influencer campaigns in Moradabad with Zentrix Infotech: creator selection, briefs, content and reports. Call +91 72488 00839.",
  keywords:
    "influencer marketing agency in Moradabad, influencer marketing services Moradabad, influencer marketing company Moradabad, local influencer marketing Moradabad, Instagram influencer marketing Moradabad, micro influencer marketing Moradabad, influencer campaign management Moradabad, influencer marketing for small business Moradabad, creator collaboration, local creators, influencer brief, influencer contracts, paid partnership disclosure, influencer campaign reporting, user generated content",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/influencer-marketing-agency-in-moradabad",
  },

  openGraph: {
    title: "Influencer Marketing Agency in Moradabad | Zentrix Infotech",
    description:
      "Plan honest, trackable influencer campaigns in Moradabad with Zentrix Infotech: creator selection, briefs, content and reports. Call +91 72488 00839.",
    url: "https://www.zentrixinfotech.com/moradabad/influencer-marketing-agency-in-moradabad",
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
    title: "Influencer Marketing Agency in Moradabad | Zentrix Infotech",
    description:
      "Plan honest, trackable influencer campaigns in Moradabad with Zentrix Infotech: creator selection, briefs, content and reports. Call +91 72488 00839.",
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