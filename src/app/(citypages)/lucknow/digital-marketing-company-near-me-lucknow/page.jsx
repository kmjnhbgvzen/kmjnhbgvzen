import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Digital Marketing Company Near Me in Lucknow | Zentrix",

  description:
    "Searching for a digital marketing company near me in Lucknow? Zentrix Infotech offers SEO, Google Ads, Meta Ads and local search support. Enquire today.",

  keywords: [
    "digital marketing company near me Lucknow",
    "digital marketing company near me",
    "digital marketing agency near me in Lucknow",
    "local digital marketing services Lucknow",
    "local SEO company in Lucknow",
    "online marketing company in Lucknow",
    "digital marketing company near Gomti Nagar",
    "digital marketing for shops in Hazratganj",
    "how to get my business on Google Maps in Lucknow",
    "local SEO for clinics in Lucknow",
    "digital marketing company for small business near me",
  ],

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/lucknow/digital-marketing-company-near-me-lucknow",
  },

  openGraph: {
    title: "Digital Marketing Company Near Me in Lucknow | Zentrix",
    description:
      "Searching for a digital marketing company near me in Lucknow? Zentrix Infotech offers SEO, Google Ads, Meta Ads and local search support. Enquire today.",
    url:
      "https://www.zentrixinfotech.com/lucknow/digital-marketing-company-near-me-lucknow",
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
    title: "Digital Marketing Company Near Me in Lucknow | Zentrix",
    description:
      "Searching for a digital marketing company near me in Lucknow? Zentrix Infotech offers SEO, Google Ads, Meta Ads and local search support. Enquire today.",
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