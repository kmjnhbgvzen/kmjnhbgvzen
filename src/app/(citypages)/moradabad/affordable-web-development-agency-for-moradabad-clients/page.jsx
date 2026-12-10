import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Affordable Web Development Agency Moradabad | Zentrix",
  description:
    "Affordable web development agency for Moradabad clients. Zentrix Infotech offers clear scope, fair value and ongoing support. Call for a free quote.",
  keywords:
    "affordable web development agency Moradabad, web development agency for Moradabad clients, affordable website agency, web design agency Moradabad, budget website development agency, website development agency near me, local web development agency, agency vs freelancer web development, fair price web development, web development agency for small business, website agency with support, Zentrix Infotech",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/affordable-web-development-agency-for-moradabad-clients",
  },

  openGraph: {
    title: "Affordable Web Development Agency Moradabad | Zentrix",
    description:
      "Affordable web development agency for Moradabad clients. Zentrix Infotech offers clear scope, fair value and ongoing support. Call for a free quote.",
    url: "https://www.zentrixinfotech.com/moradabad/affordable-web-development-agency-for-moradabad-clients",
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
    title: "Affordable Web Development Agency Moradabad | Zentrix",
    description:
      "Affordable web development agency for Moradabad clients. Zentrix Infotech offers clear scope, fair value and ongoing support. Call for a free quote.",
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