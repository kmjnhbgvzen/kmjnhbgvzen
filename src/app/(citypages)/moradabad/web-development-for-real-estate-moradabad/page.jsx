import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Web Development for Real Estate Moradabad | Zentrix",
  description:
    "Web development for real estate in Moradabad. Zentrix Infotech builds project websites, listings and enquiry pages that bring serious buyers. Get a quote.",
  keywords:
    "web development for real estate Moradabad, real estate website development Moradabad, builder website design, property website development, real estate project website, real estate landing page, property listing website, real estate website with enquiry form, real estate web developer, website for builders and developers, plot and colony website, real estate website design India, Zentrix Infotech",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/web-development-for-real-estate-moradabad",
  },

  openGraph: {
    title: "Web Development for Real Estate Moradabad | Zentrix",
    description:
      "Web development for real estate in Moradabad. Zentrix Infotech builds project websites, listings and enquiry pages that bring serious buyers. Get a quote.",
    url: "https://www.zentrixinfotech.com/moradabad/web-development-for-real-estate-moradabad",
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
    title: "Web Development for Real Estate Moradabad | Zentrix",
    description:
      "Web development for real estate in Moradabad. Zentrix Infotech builds project websites, listings and enquiry pages that bring serious buyers. Get a quote.",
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