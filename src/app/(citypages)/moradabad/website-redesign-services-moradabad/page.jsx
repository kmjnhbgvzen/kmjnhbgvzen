import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Website Redesign Services Moradabad | Zentrix",
  description:
    "Need website redesign services in Moradabad? Zentrix Infotech gives old sites a modern look, faster speed and better mobile experience. Get a free quote today.",
  keywords:
    "website redesign services Moradabad, website redesign company Moradabad, website revamp Moradabad, redesign old website, website makeover, website redesign for small business, responsive website redesign, website redesign and SEO, website migration services, website UI UX redesign, ecommerce website redesign, website refresh Moradabad, Zentrix Infotech",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/website-redesign-services-moradabad",
  },

  openGraph: {
    title: "Website Redesign Services Moradabad | Zentrix",
    description:
      "Need website redesign services in Moradabad? Zentrix Infotech gives old sites a modern look, faster speed and better mobile experience. Get a free quote today.",
    url: "https://www.zentrixinfotech.com/moradabad/website-redesign-services-moradabad",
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
    title: "Website Redesign Services Moradabad | Zentrix",
    description:
      "Need website redesign services in Moradabad? Zentrix Infotech gives old sites a modern look, faster speed and better mobile experience. Get a free quote today.",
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