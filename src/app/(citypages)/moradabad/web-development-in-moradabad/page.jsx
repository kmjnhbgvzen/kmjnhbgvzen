import Content from "./Content";
import Banner from "./Banner";
import Client from "@/components/Client";
import LovedByClients from "@/components/LovedByClients";
import WhyChooseUs from "@/components/WhyChooseUs";
import Portfolio from "@/components/Portfolio";
import LandingServices from "@/components/LandingServices";

export const metadata = {
  title: "Web Development in Moradabad: 2026 Guide | Zentrix Infotech",
  description:
    "Web development in Moradabad for 2026: what local businesses need, from mobile-first sites to multilingual stores. Plan your project with Zentrix Infotech.",
  keywords:
    "web development in Moradabad, web development Moradabad 2026, website development in Moradabad, mobile-friendly website Moradabad, multilingual website development, export website development Moradabad, e-commerce website development in Moradabad, voice search ready website, Hindi and English website, WhatsApp integration for business website, local SEO website Moradabad, fast website development, Zentrix Infotech",

  alternates: {
    canonical:
      "https://www.zentrixinfotech.com/moradabad/web-development-in-moradabad",
  },

  openGraph: {
    title: "Web Development in Moradabad: 2026 Guide | Zentrix Infotech",
    description:
      "Web development in Moradabad for 2026: what local businesses need, from mobile-first sites to multilingual stores. Plan your project with Zentrix Infotech.",
    url: "https://www.zentrixinfotech.com/moradabad/web-development-in-moradabad",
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
    title: "Web Development in Moradabad: 2026 Guide | Zentrix Infotech",
    description:
      "Web development in Moradabad for 2026: what local businesses need, from mobile-first sites to multilingual stores. Plan your project with Zentrix Infotech.",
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