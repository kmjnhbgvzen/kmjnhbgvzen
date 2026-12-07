import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Web Development Cost in Moradabad | Zentrix Infotech",
  description:
    "Understand web development cost in Moradabad: what affects price, hidden costs to avoid and how to compare quotes. Get a written quote from Zentrix Infotech.",
  keywords:
    "web development cost in Moradabad, website development cost Moradabad, website making cost in Moradabad, web development price Moradabad, cost of building a website Moradabad, e-commerce website cost Moradabad, custom website cost Moradabad, affordable web development Moradabad, website development pricing, how much does a website cost in India, website maintenance cost, web application development cost, Zentrix Infotech",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/web-development-cost-in-moradabad",
  },

  openGraph: {
    title: "Web Development Cost in Moradabad | Zentrix Infotech",
    description:
      "Understand web development cost in Moradabad: what affects price, hidden costs to avoid and how to compare quotes. Get a written quote from Zentrix Infotech.",
    url: "https://www.zentrixinfotech.com/moradabad/web-development-cost-in-moradabad",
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
    title: "Web Development Cost in Moradabad | Zentrix Infotech",
    description:
      "Understand web development cost in Moradabad: what affects price, hidden costs to avoid and how to compare quotes. Get a written quote from Zentrix Infotech.",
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