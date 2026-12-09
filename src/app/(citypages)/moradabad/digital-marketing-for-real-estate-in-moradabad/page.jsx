import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Digital Marketing for Real Estate in Moradabad | Zentrix",
  description:
    "Digital marketing for real estate in Moradabad by Zentrix Infotech: project websites, SEO, ads, social media and lead tracking. Call +91 72488 00839.",
  keywords:
    "digital marketing for real estate in Moradabad, real estate digital marketing Moradabad, real estate marketing services Moradabad, builder marketing Moradabad, property marketing agency Moradabad, real estate lead generation Moradabad, real estate website design Moradabad, real estate social media marketing Moradabad, project website, property listing SEO, Google Business Profile for builders, Facebook and Instagram ads for real estate, site visit bookings, real estate lead tracking, plot and apartment marketing",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/digital-marketing-for-real-estate-in-moradabad",
  },

  openGraph: {
    title: "Digital Marketing for Real Estate in Moradabad | Zentrix",
    description:
      "Digital marketing for real estate in Moradabad by Zentrix Infotech: project websites, SEO, ads, social media and lead tracking. Call +91 72488 00839.",
    url: "https://www.zentrixinfotech.com/moradabad/digital-marketing-for-real-estate-in-moradabad",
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
    title: "Digital Marketing for Real Estate in Moradabad | Zentrix",
    description:
      "Digital marketing for real estate in Moradabad by Zentrix Infotech: project websites, SEO, ads, social media and lead tracking. Call +91 72488 00839.",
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