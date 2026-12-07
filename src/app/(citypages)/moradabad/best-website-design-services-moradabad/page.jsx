import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Best Website Design Services Moradabad | Zentrix Infotech",
  description:
    "Looking for the best website design services in Moradabad? Learn what great design includes, how to judge it, and see how Zentrix Infotech designs for results.",
  keywords:
    "best website design services Moradabad, website design services in Moradabad, best website designing company Moradabad, professional website design Moradabad, custom website design Moradabad, UI UX design services Moradabad, responsive website design Moradabad, website redesign services Moradabad, e-commerce website design Moradabad, affordable website design Moradabad, how to choose a website designer, website design for small business, Zentrix Infotech",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/best-website-design-services-moradabad",
  },

  openGraph: {
    title: "Best Website Design Services Moradabad | Zentrix Infotech",
    description:
      "Looking for the best website design services in Moradabad? Learn what great design includes, how to judge it, and see how Zentrix Infotech designs for results.",
    url: "https://www.zentrixinfotech.com/moradabad/best-website-design-services-moradabad",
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
    title: "Best Website Design Services Moradabad | Zentrix Infotech",
    description:
      "Looking for the best website design services in Moradabad? Learn what great design includes, how to judge it, and see how Zentrix Infotech designs for results.",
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