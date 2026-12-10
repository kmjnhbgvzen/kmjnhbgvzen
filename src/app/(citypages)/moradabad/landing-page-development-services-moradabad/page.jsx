import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Landing Page Development Services Moradabad | Zentrix",
  description:
    "Landing page development services in Moradabad. Zentrix Infotech builds fast, mobile-ready pages that turn ad clicks into calls, leads and orders. Get a quote.",
  keywords:
    "landing page development services Moradabad, landing page design Moradabad, landing page development company, high converting landing page, landing page for ads, lead generation landing page, landing page for Google Ads, landing page for Facebook ads, mobile friendly landing page, landing page with WhatsApp button, one page website Moradabad, product launch landing page, Zentrix Infotech",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/landing-page-development-services-moradabad",
  },

  openGraph: {
    title: "Landing Page Development Services Moradabad | Zentrix",
    description:
      "Landing page development services in Moradabad. Zentrix Infotech builds fast, mobile-ready pages that turn ad clicks into calls, leads and orders. Get a quote.",
    url: "https://www.zentrixinfotech.com/moradabad/landing-page-development-services-moradabad",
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
    title: "Landing Page Development Services Moradabad | Zentrix",
    description:
      "Landing page development services in Moradabad. Zentrix Infotech builds fast, mobile-ready pages that turn ad clicks into calls, leads and orders. Get a quote.",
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