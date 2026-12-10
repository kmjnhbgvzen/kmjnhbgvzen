import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Web Development for Restaurants Moradabad | Zentrix",
  description:
    "Web development for restaurants in Moradabad. Zentrix Infotech builds menu, ordering and reservation websites that bring more diners. Get a free quote.",
  keywords:
    "web development for restaurants Moradabad, restaurant website development Moradabad, restaurant website design, online menu website, restaurant website with online ordering, cafe website design, bakery website development, cloud kitchen website, banquet and catering website, table booking website, food business website, restaurant web developer, Zentrix Infotech",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/web-development-for-restaurants-moradabad",
  },

  openGraph: {
    title: "Web Development for Restaurants Moradabad | Zentrix",
    description:
      "Web development for restaurants in Moradabad. Zentrix Infotech builds menu, ordering and reservation websites that bring more diners. Get a free quote.",
    url: "https://www.zentrixinfotech.com/moradabad/web-development-for-restaurants-moradabad",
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
    title: "Web Development for Restaurants Moradabad | Zentrix",
    description:
      "Web development for restaurants in Moradabad. Zentrix Infotech builds menu, ordering and reservation websites that bring more diners. Get a free quote.",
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