import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Digital Marketing for Schools in Moradabad | Zentrix",
  description:
    "Digital marketing for schools in Moradabad by Zentrix Infotech: website, SEO, social media, admission ads and enquiry tracking. Call +91 72488 00839.",
  keywords:
    "digital marketing for schools in Moradabad, school digital marketing Moradabad, school marketing services Moradabad, school admission marketing Moradabad, school website design Moradabad, school SEO Moradabad, social media marketing for schools Moradabad, digital marketing agency for schools Moradabad, admission enquiry campaigns, Google Business Profile for schools, school website and parent portal, school Facebook and Instagram marketing, school reputation management, admission lead tracking, education marketing",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/digital-marketing-for-schools-in-moradabad",
  },

  openGraph: {
    title: "Digital Marketing for Schools in Moradabad | Zentrix",
    description:
      "Digital marketing for schools in Moradabad by Zentrix Infotech: website, SEO, social media, admission ads and enquiry tracking. Call +91 72488 00839.",
    url: "https://www.zentrixinfotech.com/moradabad/digital-marketing-for-schools-in-moradabad",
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
    title: "Digital Marketing for Schools in Moradabad | Zentrix",
    description:
      "Digital marketing for schools in Moradabad by Zentrix Infotech: website, SEO, social media, admission ads and enquiry tracking. Call +91 72488 00839.",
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