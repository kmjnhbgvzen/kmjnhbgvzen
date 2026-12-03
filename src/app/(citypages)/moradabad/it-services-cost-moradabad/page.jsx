import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "IT Services Cost in Moradabad | What Affects the Price",
  description:
    "Wondering about IT services cost in Moradabad? See what affects the price of websites, software, apps and marketing, and how to get a clear quote. Ask Zentrix.",
  keywords:
    "IT services cost Moradabad, IT services price Moradabad, website development cost Moradabad, software development cost Moradabad, mobile app development cost Moradabad, digital marketing cost Moradabad, IT services pricing, how much does a website cost, factors affecting software cost, IT services quote, affordable IT services Moradabad, IT services budget for small business, website maintenance cost, cloud hosting cost, IT project pricing models",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/it-services-cost-moradabad",
  },

  openGraph: {
    title: "IT Services Cost in Moradabad | What Affects the Price",
    description:
      "Wondering about IT services cost in Moradabad? See what affects the price of websites, software, apps and marketing, and how to get a clear quote. Ask Zentrix.",
    url: "https://www.zentrixinfotech.com/moradabad/it-services-cost-moradabad",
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
    title: "IT Services Cost in Moradabad | What Affects the Price",
    description:
      "Wondering about IT services cost in Moradabad? See what affects the price of websites, software, apps and marketing, and how to get a clear quote. Ask Zentrix.",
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