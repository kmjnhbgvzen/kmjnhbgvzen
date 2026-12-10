import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Mobile Responsive Website Development Moradabad | Zentrix",
  description:
    "Mobile responsive website development in Moradabad. Zentrix Infotech builds fast websites that look great on phones, tablets and desktops. Get a free quote.",
  keywords:
    "mobile responsive website development Moradabad, responsive website design Moradabad, mobile friendly website development, responsive web design company, mobile first website design, responsive website for small business, responsive ecommerce website, mobile optimized website, website that works on all devices, mobile friendly website redesign, responsive website developer in Moradabad, Zentrix Infotech",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/mobile-responsive-website-development-moradabad",
  },

  openGraph: {
    title: "Mobile Responsive Website Development Moradabad | Zentrix",
    description:
      "Mobile responsive website development in Moradabad. Zentrix Infotech builds fast websites that look great on phones, tablets and desktops. Get a free quote.",
    url: "https://www.zentrixinfotech.com/moradabad/mobile-responsive-website-development-moradabad",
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
    title: "Mobile Responsive Website Development Moradabad | Zentrix",
    description:
      "Mobile responsive website development in Moradabad. Zentrix Infotech builds fast websites that look great on phones, tablets and desktops. Get a free quote.",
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