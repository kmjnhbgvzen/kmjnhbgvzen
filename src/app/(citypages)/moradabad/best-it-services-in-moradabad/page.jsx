import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Best IT Services in Moradabad | How to Judge & Choose",
  description:
    "Looking for the best IT services in Moradabad? See what to check, which services matter and how Zentrix Infotech supports web, software, apps and marketing.",
  keywords:
    "best IT services in Moradabad, best IT company Moradabad, top IT services Moradabad, best IT solutions provider Moradabad, IT services in Moradabad, best software and web company Moradabad, best website development company Moradabad, best software development company Moradabad, best digital marketing company Moradabad, best mobile app developers Moradabad, how to choose IT services, IT services for small business, affordable IT services Moradabad, IT company reviews Moradabad",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/best-it-services-in-moradabad",
  },

  openGraph: {
    title: "Best IT Services in Moradabad | How to Judge & Choose",
    description:
      "Looking for the best IT services in Moradabad? See what to check, which services matter and how Zentrix Infotech supports web, software, apps and marketing.",
    url: "https://www.zentrixinfotech.com/moradabad/best-it-services-in-moradabad",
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
    title: "Best IT Services in Moradabad | How to Judge & Choose",
    description:
      "Looking for the best IT services in Moradabad? See what to check, which services matter and how Zentrix Infotech supports web, software, apps and marketing.",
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