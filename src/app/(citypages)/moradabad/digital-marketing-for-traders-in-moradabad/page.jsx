import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Digital Marketing for Traders in Moradabad | Zentrix",
  description:
    "Digital marketing for traders in Moradabad by Zentrix Infotech: online catalogue, Google Maps, social media, ads and enquiry tracking. Call +91 72488 00839.",
  keywords:
    "digital marketing for traders in Moradabad, digital marketing for wholesalers Moradabad, trader marketing services Moradabad, distributor marketing Moradabad, dealer marketing Moradabad, business marketing for traders Moradabad, online catalogue for traders Moradabad, wholesale business website Moradabad, Google Business Profile for shops, WhatsApp catalogue, dealer enquiry page, product catalogue website, local SEO for traders, Facebook and Instagram ads for dealers, trade enquiry tracking",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/digital-marketing-for-traders-in-moradabad",
  },

  openGraph: {
    title: "Digital Marketing for Traders in Moradabad | Zentrix",
    description:
      "Digital marketing for traders in Moradabad by Zentrix Infotech: online catalogue, Google Maps, social media, ads and enquiry tracking. Call +91 72488 00839.",
    url: "https://www.zentrixinfotech.com/moradabad/digital-marketing-for-traders-in-moradabad",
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
    title: "Digital Marketing for Traders in Moradabad | Zentrix",
    description:
      "Digital marketing for traders in Moradabad by Zentrix Infotech: online catalogue, Google Maps, social media, ads and enquiry tracking. Call +91 72488 00839.",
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