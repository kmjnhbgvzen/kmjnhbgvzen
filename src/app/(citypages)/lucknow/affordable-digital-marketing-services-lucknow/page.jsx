import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Affordable Digital Marketing Services in Lucknow | Zentrix",

  description:
    "Affordable digital marketing services in Lucknow for small businesses: focused SEO, local search and paid ads planned around your budget. Enquire now.",

  keywords: [
    "affordable digital marketing services Lucknow",
    "affordable digital marketing company in Lucknow",
    "low cost digital marketing in Lucknow",
    "budget SEO services in Lucknow",
    "digital marketing for small business in Lucknow",
    "affordable digital marketing agency",
    "affordable SEO services for small business in Lucknow",
    "digital marketing packages in Lucknow",
    "how much does digital marketing cost in Lucknow",
    "low budget Google Ads for local business",
    "digital marketing for startups in Lucknow",
  ],

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/lucknow/affordable-digital-marketing-services-lucknow",
  },

  openGraph: {
    title: "Affordable Digital Marketing Services in Lucknow | Zentrix",
    description:
      "Affordable digital marketing services in Lucknow for small businesses: focused SEO, local search and paid ads planned around your budget. Enquire now.",
    url:
      "https://www.zentrixinfotech.com/lucknow/affordable-digital-marketing-services-lucknow",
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
    title: "Affordable Digital Marketing Services in Lucknow | Zentrix",
    description:
      "Affordable digital marketing services in Lucknow for small businesses: focused SEO, local search and paid ads planned around your budget. Enquire now.",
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