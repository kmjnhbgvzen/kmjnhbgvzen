import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Online Reputation Management in Moradabad | Zentrix Infotech",
  description:
    "Protect and grow your brand with online reputation management in Moradabad: review handling, Google profile care and monitoring. Talk to Zentrix Infotech today.",
  keywords:
    "online reputation management in Moradabad, ORM services Moradabad, reputation management company Moradabad, online reputation management services, Google review management Moradabad, brand reputation management Moradabad, business reputation management, how to handle negative reviews, Google Business Profile reviews, reputation management for doctors and hospitals, reputation management for small business, social media reputation, brand monitoring, Zentrix Infotech",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/online-reputation-management-in-moradabad",
  },

  openGraph: {
    title: "Online Reputation Management in Moradabad | Zentrix Infotech",
    description:
      "Protect and grow your brand with online reputation management in Moradabad: review handling, Google profile care and monitoring. Talk to Zentrix Infotech today.",
    url: "https://www.zentrixinfotech.com/moradabad/online-reputation-management-in-moradabad",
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
    title: "Online Reputation Management in Moradabad | Zentrix Infotech",
    description:
      "Protect and grow your brand with online reputation management in Moradabad: review handling, Google profile care and monitoring. Talk to Zentrix Infotech today.",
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