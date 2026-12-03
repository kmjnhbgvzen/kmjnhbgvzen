import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "IT Services for Small Business in Moradabad | Zentrix",
  description:
    "Practical IT services for small business in Moradabad: websites, software, apps, cloud and marketing. Start small and grow with Zentrix Infotech. Call today.",
  keywords:
    "IT services for small business Moradabad, IT solutions for small business Moradabad, small business website Moradabad, IT company for small business, affordable IT services Moradabad, IT services in Moradabad, website for small business Moradabad, software for small business, digital marketing for small business Moradabad, local SEO for small business, Google Business Profile setup, cloud solutions for small business, IT support for small business, IT services for startups, IT services for shops and clinics",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/it-services-for-small-business-moradabad",
  },

  openGraph: {
    title: "IT Services for Small Business in Moradabad | Zentrix",
    description:
      "Practical IT services for small business in Moradabad: websites, software, apps, cloud and marketing. Start small and grow with Zentrix Infotech. Call today.",
    url: "https://www.zentrixinfotech.com/moradabad/it-services-for-small-business-moradabad",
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
    title: "IT Services for Small Business in Moradabad | Zentrix",
    description:
      "Practical IT services for small business in Moradabad: websites, software, apps, cloud and marketing. Start small and grow with Zentrix Infotech. Call today.",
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